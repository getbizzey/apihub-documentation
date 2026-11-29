import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, createHash, sign } from 'node:crypto';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { verifyNotification, storeEvent } from '../static/examples/webhook-server.mjs';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'test-key', use: 'sig', alg: 'RS512' };
const raw = Buffer.from(JSON.stringify({ data: { id: 'event-1', type: 'xs2a.account.detailsUpdated' } }));
const now = 1800000000;
const claims = { aud: 'app-1', iss: 'https://api.ibanity.com', exp: now + 60, iat: now, jti: 'delivery-1', digest: createHash('sha512').update(raw).digest('base64') };
function token(overrides = {}, header = { alg: 'RS512', kid: 'test-key' }) {
  const input = [header, { ...claims, ...overrides }].map((value) => Buffer.from(JSON.stringify(value)).toString('base64url')).join('.');
  return `${input}.${sign('RSA-SHA512', Buffer.from(input), privateKey).toString('base64url')}`;
}

test('accepts a signed notification and rejects altered bytes and untrusted claims', () => {
  assert.equal(verifyNotification(raw, token(), [jwk], 'app-1', now).data.id, 'event-1');
  assert.throws(() => verifyNotification(Buffer.concat([raw, Buffer.from(' ')]), token(), [jwk], 'app-1', now), /digest/);
  for (const overrides of [{ aud: 'other' }, { iss: 'other' }, { exp: now - 100 }, { iat: now + 100 }, { digest: 'invalid' }]) {
    assert.throws(() => verifyNotification(raw, token(overrides), [jwk], 'app-1', now));
  }
  assert.throws(() => verifyNotification(raw, token({}, { alg: 'HS512', kid: 'test-key' }), [jwk], 'app-1', now));
  assert.throws(() => verifyNotification(raw, token(), [], 'app-1', now));
});

test('concurrent duplicate deliveries publish one complete inbox record', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'isabel-webhook-'));
  try {
    const event = JSON.parse(raw);
    await Promise.all(Array.from({ length: 8 }, () => storeEvent(directory, 'app-1', event)));
    const files = await readdir(directory);
    assert.equal(files.length, 1);
    assert.deepEqual(JSON.parse(await readFile(path.join(directory, files[0]), 'utf8')), event);
    await storeEvent(directory, 'app-2', event);
    assert.equal((await readdir(directory)).length, 2);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
