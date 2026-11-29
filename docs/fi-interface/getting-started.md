---
title: FI Interface quickstart
sidebar_label: Getting Started
---

Configure your PSP sandbox connection and retrieve the content of a test banking file.

## Before you begin

Complete [sandbox setup](/fundamentals/getting-started) and activate FI Interface. Obtain these items from the Developer Portal or your onboarding contact:

- The sandbox OAuth client ID and secret.
- The scope granted to your client (the instant-payment example uses `psp.instant_payment_api`).
- A test banking-file ID and the inbound exchange configuration for your PSP.

Set `IBANITY_CLIENT_ID`, `IBANITY_CLIENT_SECRET`, `FI_SCOPE` and `FI_BANKING_FILE_ID` in your server environment. A banking-file ID originates in the exchange with Isabel 6; it is not an ID you generate for a GET request. See the [exchange workflow](/fi-interface/workflow).

## 1. Request an access token

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --user "$IBANITY_CLIENT_ID:$IBANITY_CLIENT_SECRET" \
  --header 'Content-Type: application/x-www-form-urlencoded' \
  --header 'Accept: application/json' \
  --data-urlencode 'grant_type=client_credentials' \
  --data-urlencode "scope=$FI_SCOPE" \
  "$IBANITY_API_BASE/fi-interface/oauth2/token" \
  --output fi-token.json

export IBANITY_ACCESS_TOKEN="$(python3 -c 'import json; print(json.load(open("fi-token.json"))["access_token"])')"
```

Read `expires_in` from the response. Request another client-credentials token when needed. Keep this local credential file out of version control and remove it after testing.

## 2. Retrieve the test file

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/xml' \
  "$IBANITY_API_BASE/fi-interface/bankingfiles/$FI_BANKING_FILE_ID/content" \
  --output banking-file.xml
```

A successful result is the banking file itself. For instant payments, it is a `pain.001.001.09` XML document. Check that the ID and contents match the test exchange you were given.

## Next steps

Retrieve [signatures](/fi-interface/api/get-signatures) and [VoP results](/fi-interface/api/get-vop) when they were not included in the initiation request. Then implement the [payment status report exchange](/fi-interface/workflow#return-payment-status) and validate the complete flow in [Beta](/fi-interface/go-live#beta).
