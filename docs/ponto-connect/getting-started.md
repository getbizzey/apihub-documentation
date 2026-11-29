---
title: Ponto Connect quickstart
sidebar_label: Getting Started
---

Authorize a Ponto sandbox organization, exchange the authorization code and retrieve its bank accounts. This walkthrough uses the `ai` and `name` scopes plus `offline_access` for renewal.

## Before you begin

Complete [sandbox setup](/fundamentals/getting-started) and activate Ponto Connect. Copy its OAuth client ID and secret into `IBANITY_CLIENT_ID` and `IBANITY_CLIENT_SECRET` in your server environment.

### Register a redirect URI {#redirect}

In the product's **Security** tab, register the callback handled by your application, for example `http://localhost:3001/ponto/callback`. Set the identical value in `IBANITY_REDIRECT_URI`. Your callback must validate `state`, handle provider errors and exchange a successful authorization code on your server.

### Prepare a sandbox organization {#oauth}

Use a Ponto sandbox organization with sandbox bank accounts. No billing information or live bank account is required for this test. See [sandbox behavior](/ponto-connect/overview#development-resources). The simulated challenge response is `123456`.

## 1. Generate state and PKCE values

Generate fresh values for each pending authorization. Store the state, verifier and redirect URI in the user's server-side session until the callback completes:

```python
import base64
import hashlib
import secrets
import urllib.parse

state = secrets.token_urlsafe(32)
verifier = secrets.token_urlsafe(64)
challenge = base64.urlsafe_b64encode(
    hashlib.sha256(verifier.encode('ascii')).digest()
).rstrip(b'=').decode('ascii')

# Persist state and verifier in the initiating user's server-side session.
def authorization_url(client_id, redirect_uri):
    query = urllib.parse.urlencode({
        'client_id': client_id,
        'redirect_uri': redirect_uri,
        'response_type': 'code',
        'scope': 'ai name offline_access',
        'state': state,
        'code_challenge': challenge,
        'code_challenge_method': 'S256',
    })
    return 'https://sandbox-authorization.myponto.com/oauth2/auth?' + query
```

Redirect the user to that URL. After consent, require the returned state to match the session's saved state before exchanging the code. On a provider error, show the cancellation/failure and allow a fresh attempt. See the full [authorization workflow](/ponto-connect/workflows/access-authorization).

## 2. Exchange the authorization code

Set `IBANITY_AUTHORIZATION_CODE` to the callback's `code` and `IBANITY_CODE_VERIFIER` to the verifier saved for that same flow:

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --user "$IBANITY_CLIENT_ID:$IBANITY_CLIENT_SECRET" \
  --header 'Content-Type: application/x-www-form-urlencoded' \
  --header 'Accept: application/json' \
  --data-urlencode 'grant_type=authorization_code' \
  --data-urlencode "client_id=$IBANITY_CLIENT_ID" \
  --data-urlencode "code=$IBANITY_AUTHORIZATION_CODE" \
  --data-urlencode "redirect_uri=$IBANITY_REDIRECT_URI" \
  --data-urlencode "code_verifier=$IBANITY_CODE_VERIFIER" \
  "$IBANITY_API_BASE/ponto-connect/oauth2/token" \
  --output ponto-token.json
```

Store `access_token`, `refresh_token` and the expiry based on `expires_in` securely. Keep the local token file out of version control and remove it after testing.

```bash
export IBANITY_ACCESS_TOKEN="$(python3 -c 'import json; print(json.load(open("ponto-token.json"))["access_token"])')"
```

## 3. Identify the organization and list accounts

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/json' \
  "$IBANITY_API_BASE/ponto-connect/userinfo"

curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/ponto-connect/accounts"
```

Save user info's `sub` as the organization ID. Save the account IDs from `data` for [transaction retrieval](/ponto-connect/api/list-transactions). An empty account list can mean the customer has not shared any bank accounts with this integration.

## 4. Renew access safely

POST to the token URL with `grant_type=refresh_token`, `client_id` and the saved `refresh_token`, with the same Basic authentication and mTLS options. Each refresh token is single-use. Serialize refreshes per organization and persist the replacement token before continuing other work.

For application-level operations such as [deleting an expired integration](/ponto-connect/api/delete-organization-integration), request a **client access token** using `grant_type=client_credentials`. It represents your application and does not replace the customer's token for account access. See [token request schemas](/ponto-connect/api/request-tokens).

## Next steps

- [Collect account information](/ponto-connect/workflows/account-information) and use webhooks to process background updates.
- Review [integration lifecycle](/ponto-connect/integrations/lifecycle) and [billing](/ponto-connect/integrations/billing) before implementing disconnect.
- Add payment scopes and [payment activation](/ponto-connect/workflows/payment-activation) if needed.
- Complete [go-live onboarding](/ponto-connect/go-live).
