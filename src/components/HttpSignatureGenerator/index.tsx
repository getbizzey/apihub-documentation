import CodeBlock from "@theme/CodeBlock";
import React, { useState } from "react";

import { SAMPLE_PRIVATE_KEY } from "./sampleKey";
import { buildSignature, type SignatureResult } from "./signature";
import styles from "./styles.module.css";

type Header = { key: string; value: string };

export default function HttpSignatureGenerator(): React.JSX.Element {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [keyId, setKeyId] = useState("");
  const [created, setCreated] = useState("");
  const [payload, setPayload] = useState("");
  const [headers, setHeaders] = useState<Header[]>([]);
  const [privateKey, setPrivateKey] = useState(SAMPLE_PRIVATE_KEY);
  const [result, setResult] = useState<SignatureResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const updateHeader = (i: number, patch: Partial<Header>) =>
    setHeaders((hs) => hs.map((h, j) => (j === i ? { ...h, ...patch } : h)));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    try {
      new URL(url);
    } catch {
      setError("Please enter a valid endpoint URL, e.g. https://api.ibanity.com/xs2a/customer-access-tokens");
      return;
    }
    if (headers.some((h) => h.key.trim() && !h.value.trim())) {
      setError("Header value is a required field.");
      return;
    }
    try {
      const createdValue = created ? Number(created) : Math.floor(Date.now() / 1000);
      setResult(
        await buildSignature({
          method,
          url,
          keyId,
          created: createdValue,
          payload,
          additionalHeaders: headers,
          privateKeyPem: privateKey,
        }),
      );
    } catch (err) {
      setError(`Could not generate the signature: ${(err as Error).message}`);
    }
  }

  return (
    <div className={styles.generator}>
      <form onSubmit={onSubmit}>
        <div className={styles.row}>
          <label className={styles.field}>
            <span>HTTP method</span>
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              {["GET", "POST", "PATCH", "DELETE"].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          <label className={`${styles.field} ${styles.grow}`}>
            <span>Endpoint URL</span>
            <input
              type="url"
              required
              placeholder="https://api.ibanity.com/"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </label>
        </div>

        <label className={styles.field}>
          <span>Key id</span>
          <input
            type="text"
            required
            placeholder="ca93419f-e90d-4fc2-96d1-3406eb0d5878"
            value={keyId}
            onChange={(e) => setKeyId(e.target.value)}
          />
          <small>The identifier for the application's signature certificate, obtained from the Developer Portal.</small>
        </label>

        <label className={styles.field}>
          <span>Created</span>
          <input
            type="number"
            placeholder={String(Math.floor(Date.now() / 1000))}
            value={created}
            onChange={(e) => setCreated(e.target.value)}
          />
          <small>Seconds since epoch. Leave empty to use the time of calculation.</small>
        </label>

        <label className={styles.field}>
          <span>Payload</span>
          <textarea rows={4} value={payload} onChange={(e) => setPayload(e.target.value)} />
          <small>
            Payload in JSON or XML format (can be empty). If no payload is provided, an empty string is used to
            calculate the digest.
          </small>
        </label>

        <fieldset className={styles.field}>
          <span>Additional headers</span>
          <small>
            Sign the <code>authorization</code> header and any <code>ibanity-*</code> headers you send.
          </small>
          {headers.map((h, i) => (
            <div className={styles.row} key={i}>
              <input
                className={styles.grow}
                placeholder={`Header key #${i}`}
                value={h.key}
                onChange={(e) => updateHeader(i, { key: e.target.value })}
              />
              <input
                className={styles.grow}
                placeholder={`Header value #${i}`}
                value={h.value}
                onChange={(e) => updateHeader(i, { value: e.target.value })}
              />
              <button
                type="button"
                className="button button--sm button--secondary"
                onClick={() => setHeaders((hs) => hs.filter((_, j) => j !== i))}>
                Remove
              </button>
            </div>
          ))}
          <div>
            <button
              type="button"
              className="button button--sm button--outline button--primary"
              onClick={() => setHeaders((hs) => [...hs, { key: "", value: "" }])}>
              + Add header
            </button>
          </div>
        </fieldset>

        <label className={styles.field}>
          <span>Private key</span>
          <textarea
            rows={8}
            className={styles.mono}
            value={privateKey}
            onChange={(e) => setPrivateKey(e.target.value)}
          />
          <small>
            Pre-filled with a <strong>sample</strong> key. To verify your own signature, paste the private key
            associated with your signature certificate (PKCS#1 or PKCS#8 PEM). It never leaves your browser.
          </small>
        </label>

        <button type="submit" className="button button--primary">
          Generate signature
        </button>
      </form>

      {error && <div className="alert alert--danger margin-top--md">{error}</div>}

      {result && (
        <div className="margin-top--lg">
          <h3>Digest header</h3>
          <CodeBlock>{result.digest}</CodeBlock>
          <h3>Signing string</h3>
          <CodeBlock>{result.signingString}</CodeBlock>
          <h3>Signed headers</h3>
          <CodeBlock>{result.headers}</CodeBlock>
          <h3>Signature header</h3>
          <CodeBlock>{result.signature}</CodeBlock>
        </div>
      )}
    </div>
  );
}
