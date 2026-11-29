// Run with Node.js 22+. Credentials and application ID come from your sandbox application.
import http from 'node:http';
import https from 'node:https';
import { createHash, createPublicKey, randomUUID, timingSafeEqual, verify } from 'node:crypto';
import { readFile, mkdir, open, link, unlink } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const MAX_BODY = 1024 * 1024;

export function verifyNotification(rawBody, signature, keys, applicationId, now = Date.now() / 1000) {
  const parts = signature.split('.');
  if (parts.length !== 3) throw new Error('Malformed signature');
  const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
  if (header.alg !== 'RS512' || typeof header.kid !== 'string') throw new Error('Unexpected signing algorithm or key ID');
  const jwk = keys.find((key) => key.kid === header.kid && key.kty === 'RSA' && key.use === 'sig' && key.alg === 'RS512');
  if (!jwk) throw new Error('Unknown signing key');
  const valid = verify('RSA-SHA512', Buffer.from(`${parts[0]}.${parts[1]}`), createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(parts[2], 'base64url'));
  if (!valid) throw new Error('Invalid signature');
  const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!audiences.includes(applicationId) || claims.iss !== 'https://api.ibanity.com') throw new Error('Invalid audience or issuer');
  if (!Number.isFinite(claims.exp) || !Number.isFinite(claims.iat) || claims.exp < now - 30 || claims.iat > now + 30 || claims.exp <= claims.iat) throw new Error('Invalid signature timestamps');
  if (typeof claims.jti !== 'string' || !claims.jti) throw new Error('Missing delivery ID');
  const expected = createHash('sha512').update(rawBody).digest('base64');
  const supplied = Buffer.from(typeof claims.digest === 'string' ? claims.digest : '');
  const digest = Buffer.from(expected);
  if (supplied.length !== digest.length || !timingSafeEqual(supplied, digest)) throw new Error('Invalid body digest');
  const event = JSON.parse(rawBody.toString('utf8'));
  if (typeof event.data?.id !== 'string' || !event.data.id || typeof event.data?.type !== 'string') throw new Error('Missing event identity');
  return event;
}

// Write the complete event before publishing it under a stable inbox filename.
// A worker consumes these files; retain a processed-event ledger when removing them.
export async function storeEvent(inboxDir, applicationId, event) {
  await mkdir(inboxDir, { recursive: true });
  const id = createHash('sha256').update(JSON.stringify([applicationId, event.data.type, event.data.id])).digest('hex');
  const temporary = path.join(inboxDir, `.${randomUUID()}.tmp`);
  const destination = path.join(inboxDir, `${id}.json`);
  try {
    const file = await open(temporary, 'wx', 0o600);
    try { await file.writeFile(JSON.stringify(event)); await file.sync(); }
    finally { await file.close(); }
    try { await link(temporary, destination); }
    catch (error) { if (error.code !== 'EEXIST') throw error; }
    const directory = await open(inboxDir, 'r');
    try { await directory.sync(); } finally { await directory.close(); }
  } finally {
    await unlink(temporary).catch((error) => { if (error.code !== 'ENOENT') throw error; });
  }
}

export function createHandler({ applicationId, inboxDir, getKeys }) {
  return async (request, response) => {
    if (request.method !== 'POST' || request.url !== '/webhook') { response.writeHead(404).end(); return; }
    const chunks = [];
    let length = 0;
    try {
      for await (const chunk of request) {
        length += chunk.length;
        if (length > MAX_BODY) { response.writeHead(413).end(); return; }
        chunks.push(chunk);
      }
      const signature = request.headers.signature;
      if (typeof signature !== 'string') { response.writeHead(401).end(); return; }
      let keys;
      try { keys = await getKeys(signature); }
      catch { response.writeHead(503).end(); return; }
      let event;
      try { event = verifyNotification(Buffer.concat(chunks), signature, keys, applicationId); }
      catch { response.writeHead(401).end(); return; }
      // Acknowledge only after verification and durable receipt. Process business work separately.
      await storeEvent(inboxDir, applicationId, event);
      response.writeHead(200).end();
    } catch {
      if (!response.headersSent) response.writeHead(503).end();
    }
  };
}

export function keyLoader(tlsOptions) {
  let cached = [], expiresAt = 0, lastFetchAt = 0, pending;
  const fetchKeys = () => new Promise((resolve, reject) => {
    const request = https.get('https://api.ibanity.com/webhooks/keys', { ...tlsOptions, headers: { Accept: 'application/vnd.api+json' } }, (response) => {
      let body = '';
      response.on('data', (chunk) => { body += chunk; if (body.length > MAX_BODY) response.destroy(new Error('Key response too large')); });
      response.on('error', reject);
      response.on('end', () => {
        try {
          if (response.statusCode !== 200) throw new Error('Key retrieval failed');
          const result = JSON.parse(body);
          if (!Array.isArray(result.keys)) throw new Error('Invalid key response');
          resolve(result.keys);
        } catch (error) { reject(error); }
      });
    });
    request.setTimeout(2000, () => request.destroy(new Error('Key request timed out')));
    request.on('error', reject);
  });
  return async (signature) => {
    let kid;
    try {
      const header = JSON.parse(Buffer.from(signature.split('.')[0], 'base64url').toString('utf8'));
      if (header.alg !== 'RS512' || typeof header.kid !== 'string') return [];
      kid = header.kid;
    } catch { return []; }
    if (Date.now() >= expiresAt || !cached.some((key) => key.kid === kid)) {
      // Bound unknown-key refreshes so arbitrary JWT headers cannot flood the keys API.
      if (Date.now() < expiresAt && Date.now() - lastFetchAt < 30000) return cached;
      if (!pending) lastFetchAt = Date.now();
      pending ??= fetchKeys().then((keys) => { cached = keys; expiresAt = Date.now() + 3600000; }).finally(() => { pending = undefined; });
      await pending;
    }
    return cached;
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const applicationId = process.env.IBANITY_APPLICATION_ID;
  if (!applicationId) throw new Error('Set IBANITY_APPLICATION_ID');
  const getKeys = keyLoader({
    cert: await readFile(process.env.IBANITY_CERTIFICATE_PATH),
    key: await readFile(process.env.IBANITY_KEY_PATH),
    passphrase: process.env.IBANITY_PASSPHRASE,
  });
  const server = http.createServer(createHandler({ applicationId, inboxDir: process.env.WEBHOOK_INBOX_DIR || './webhook-inbox', getKeys }));
  server.listen(Number(process.env.PORT || 4242), '127.0.0.1', () => console.log('Listening on http://127.0.0.1:4242/webhook'));
}
