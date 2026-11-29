---
title: Isabel Connect quickstart
sidebar_label: Getting Started
---

List your first sandbox accounts by exchanging the static sandbox credentials for an access token. Full customer linking is tested later in Beta.

## Before you begin

Complete [sandbox setup](/fundamentals/getting-started), activate Isabel Connect and open its **Security** tab. Copy the sandbox client ID, secret and static authorization code into server-side environment variables named `IBANITY_CLIENT_ID`, `IBANITY_CLIENT_SECRET` and `IBANITY_AUTHORIZATION_CODE`.

The sandbox does not require redirect URI registration. The command below uses an example callback; your Beta and Production callback must match your registered URI.

## 1. Exchange the sandbox authorization code

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --user "$IBANITY_CLIENT_ID:$IBANITY_CLIENT_SECRET" \
  --header 'Content-Type: application/x-www-form-urlencoded' \
  --header 'Accept: application/json' \
  --data-urlencode 'grant_type=authorization_code' \
  --data-urlencode "code=$IBANITY_AUTHORIZATION_CODE" \
  --data-urlencode 'redirect_uri=http://localhost:3001/isabel/callback' \
  "$IBANITY_API_BASE/isabel-connect/oauth2/token" \
  --output isabel-token.json
```

A successful response contains `access_token`, `token_type`, `expires_in` and a `refresh_token`. Store the tokens securely. Read `expires_in` from the response; example lifetimes are not a fixed contract.

```bash
export IBANITY_ACCESS_TOKEN="$(python3 -c 'import json; print(json.load(open("isabel-token.json"))["access_token"])')"
```

The local token file contains credentials. Keep it out of version control and remove it after testing.

## 2. List sandbox accounts

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/isabel-connect/accounts"
```

A successful response has a `data` array of accounts. Save an account's `id` to [retrieve balances and transactions](/isabel-connect/workflows/account-information). Follow `offset` and `size` pagination when importing all accounts.

## 3. Renew access

POST to the same token URL with `grant_type=refresh_token` and `refresh_token` set to the saved refresh token, using the same Basic authentication and TLS options. Persist any replacement refresh token returned. See the [token endpoint](/isabel-connect/api/request-tokens) for both request bodies.

## Verify and continue

If the token request fails, check that the OAuth credentials and certificate belong to the same sandbox application. If listing accounts fails, verify the Bearer token and expiry using [troubleshooting](/fundamentals/errors).

Next, implement [user linking](/isabel-connect/workflows/user-linking) for Beta, [account report imports](/isabel-connect/workflows/account-reports), or [payment-file upload](/isabel-connect/workflows/payment-initiation). Before Beta, configure the required request signatures and complete [go-live onboarding](/isabel-connect/go-live).
