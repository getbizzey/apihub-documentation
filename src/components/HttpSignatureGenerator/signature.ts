/**
 * Isabel API Hub HTTP signature (draft-cavage-http-signatures-12, hs2019 / RSASSA-PSS SHA-256).
 * See /fundamentals/security#http-signature. Everything runs client side via WebCrypto.
 */

export type SignatureInput = {
  method: string;
  url: string;
  keyId: string;
  created: number;
  payload: string;
  additionalHeaders: { key: string; value: string }[];
  privateKeyPem: string;
};

export type SignatureResult = {
  digest: string;
  signingString: string;
  headers: string;
  signature: string;
};

const toBase64 = (buf: ArrayBuffer) => {
  let s = "";
  new Uint8Array(buf).forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s);
};

const fromBase64 = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

/** DER length encoding. */
const derLength = (n: number) => {
  if (n < 0x80) return [n];
  const bytes: number[] = [];
  while (n > 0) {
    bytes.unshift(n & 0xff);
    n >>= 8;
  }
  return [0x80 | bytes.length, ...bytes];
};

/** Wrap a PKCS#1 RSAPrivateKey into a PKCS#8 PrivateKeyInfo, which WebCrypto requires. */
const pkcs1ToPkcs8 = (pkcs1: Uint8Array) => {
  const version = [0x02, 0x01, 0x00];
  // SEQUENCE { OID 1.2.840.113549.1.1.1 (rsaEncryption), NULL }
  const algorithm = [0x30, 0x0d, 0x06, 0x09, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x01, 0x05, 0x00];
  const octet = [0x04, ...derLength(pkcs1.length), ...pkcs1];
  const body = [...version, ...algorithm, ...octet];
  return new Uint8Array([0x30, ...derLength(body.length), ...body]);
};

export async function importPrivateKey(pem: string): Promise<CryptoKey> {
  const isPkcs1 = pem.includes("BEGIN RSA PRIVATE KEY");
  const b64 = pem.replace(/-----(BEGIN|END)[^-]+-----/g, "").replace(/\s+/g, "");
  const der = fromBase64(b64);
  return crypto.subtle.importKey(
    "pkcs8",
    isPkcs1 ? pkcs1ToPkcs8(der) : der,
    { name: "RSA-PSS", hash: "SHA-256" },
    false,
    ["sign"],
  );
}

export async function buildSignature(input: SignatureInput): Promise<SignatureResult> {
  const url = new URL(input.url);
  const enc = new TextEncoder();

  // Step 2: Digest of the raw payload (empty string when there is none)
  const digest = "SHA-512=" + toBase64(await crypto.subtle.digest("SHA-512", enc.encode(input.payload ?? "")));

  // Steps 3-5: signing string and signed header list
  const signed: [string, string][] = [
    ["(request-target)", `${input.method.toLowerCase()} ${url.pathname}${url.search}`],
    ["host", url.host],
    ["digest", digest],
    ["(created)", String(input.created)],
    ...input.additionalHeaders
      .filter((h) => h.key.trim())
      .map((h) => [h.key.trim().toLowerCase(), h.value.trim()] as [string, string]),
  ];
  const signingString = signed.map(([k, v]) => `${k}: ${v}`).join("\n");
  const headers = signed.map(([k]) => k).join(" ");

  // Step 6: RSASSA-PSS, SHA-256, MGF1-SHA-256, salt length 32
  const key = await importPrivateKey(input.privateKeyPem);
  const sig = toBase64(await crypto.subtle.sign({ name: "RSA-PSS", saltLength: 32 }, key, enc.encode(signingString)));

  const signature =
    `keyId="${input.keyId}",created=${input.created},algorithm="hs2019",` +
    `headers="${headers}",signature="${sig}"`;

  return { digest, signingString, headers, signature };
}
