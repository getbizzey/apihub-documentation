---
title: Webhook signing keys
description: Retrieve and cache the public keys used to verify signed webhook notifications.
---

## List keys

`GET https://api.ibanity.com/webhooks/keys`

Authenticate with your application's TLS certificate. The certificate selects the matching sandbox or live key set. No customer access token is needed.

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/webhooks/keys"
```

The response has a top-level `keys` array containing JSON Web Key records:

| Field | Meaning |
| --- | --- |
| `kid` | Signing-key ID matched against the JWT header |
| `kty` | Key type (`RSA`) |
| `alg` | Expected signing algorithm (`RS512`) |
| `use` | Intended use (`sig`) |
| `n`, `e` | RSA public-key modulus and exponent in JWK encoding |
| `status` | Published status of the signing key |

Load these records with a JWK-capable JWT library. Pin the verification algorithm to `RS512`, select the record matching `kid`, verify the signature, then validate the claims and raw-body digest as described in [webhook security](/fundamentals/webhooks#security).

## Rotation and caching

Cache key responses for up to one hour. New keys are published at least two hours before use. On an unknown `kid`, refresh the key set once and attempt verification again; reject a notification that still cannot be verified. Keep sandbox and live key caches separate.

If retrieval fails, preserve the error status and request ID for [troubleshooting](/fundamentals/errors). Do not process an unverified notification because a key fetch failed.
