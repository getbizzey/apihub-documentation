---
title: Errors and troubleshooting
description: Diagnose TLS, authorization, validation and upstream-bank failures, and decide when to retry.
---

Start by identifying whether the failure happened during the TLS handshake, during API authentication, or after the API accepted the request. Preserve the response status, headers and body in diagnostic logs with credentials and personal data redacted.

## Diagnose a failed request

| Symptom | Check | Next action |
| --- | --- | --- |
| TLS handshake or private-key error; no HTTP response | Certificate path, key path, passphrase, expiry and whether the certificate belongs to the intended application | Correct the certificate configuration; see [security](/fundamentals/security#tls-with-mutual-authentication) |
| Authentication fails | Matching client credentials and certificate, Bearer header, token expiry, correct OAuth grant | Follow the product's [authentication guide](/fundamentals/authentication); do not repeatedly refresh an invalid Ponto token |
| Signature rejected | Signature certificate ID, raw body digest, method/path/query, signed headers and clock | Compare intermediate values with the [signature generator](/support/http-signature-generator) |
| Request validation fails | Required fields, encoding, resource type, identifier, account permissions and bank capability | Correct the request using the endpoint definition |
| Resource cannot be found | ID, product, environment, customer/organization context and access grant | Verify the context before treating the resource as deleted |
| Rate or sandbox quota exceeded | `Retry-After`, rate-limit headers and product-specific quotas | Follow [Checkr limits](/checkr/limits) where applicable; a total sandbox quota is different from a short-term rate limit |
| Timeout or upstream error | Financial-institution availability, resource status and whether a write already succeeded | Apply [safe retry and reconciliation guidance](/fundamentals/api-conventions#idempotency-and-retries) |

Not every product exposes the same error body. Read the body returned by your endpoint and preserve its machine-readable code when present. Application-level failures can also appear on a synchronization or payment resource after the initial HTTP request succeeded.

## Common signature errors

- `invalidDigestHeader`: hash the exact bytes sent over HTTP, then Base64-encode the binary SHA-512 digest. JSON reformatting changes those bytes.
- `invalidSignature`: use the signature certificate's ID, lowercase HTTP method, full path and query, matching header order, and no trailing newline in the signing string.
- Time-related rejection: synchronize the server clock and create a fresh signature for each retry.

## Authorization callbacks

Handle both a returned authorization code and provider error parameters. Validate the callback's `state` against the value stored for that user's pending flow. Confirm the resulting account access or payment status before displaying success.

If the user cancels, allow them to restart the flow. Keep an existing working connection until the replacement authorization succeeds, subject to the product's consent-replacement rules.

## Contact support

Send the [Service Desk](/support/service-desk) the product, environment, UTC timestamp, HTTP method and path, status/error code, and request ID (for example `Ibanity-Request-Id` when returned). Include a redacted request and response. Never send private keys, client secrets, access tokens or refresh tokens.
