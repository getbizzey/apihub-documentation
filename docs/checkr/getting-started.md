---
title: Checkr quickstart
sidebar_label: Getting Started
---

Obtain a sandbox access token, then verify beneficiary details. You can use the same token to screen an invoice or request withholding payment details within its granted scopes.

## Before you begin

Complete [sandbox setup](/fundamentals/getting-started) and activate Checkr. In the product's **Security** tab, obtain the OAuth client ID and secret. Set `IBANITY_CLIENT_ID` and `IBANITY_CLIENT_SECRET` in your server environment. Check the [sandbox quotas](/checkr/limits) before running repeated tests.

## 1. Request an access token {#oauth}

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --user "$IBANITY_CLIENT_ID:$IBANITY_CLIENT_SECRET" \
  --header 'Content-Type: application/x-www-form-urlencoded' \
  --header 'Accept: application/json' \
  --data-urlencode 'grant_type=client_credentials' \
  --data-urlencode 'scope=checkr/invoice-check checkr/beneficiary-check' \
  "$IBANITY_API_BASE/checkr/oauth2/token" \
  --output checkr-token.json
```

`--user` constructs the Basic authentication header. Scopes are space-separated and form-encoded. Request only the scopes you use; omitting `scope` requests all scopes granted to your client. Withholding payment details has no separate scope and is covered by these Checkr scopes.

The response contains `access_token`, `token_type` and `expires_in`. Extract the token:

```bash
export IBANITY_ACCESS_TOKEN="$(python3 -c 'import json; print(json.load(open("checkr-token.json"))["access_token"])')"
```

Keep this local credential file out of version control and remove it after testing. Request a new client-credentials token when needed; this flow does not use refresh tokens.

## 2. Verify a beneficiary

Set `CHECKR_IBAN` and `CHECKR_BENEFICIARY_NAME` to the beneficiary details you are testing:

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/json' \
  --get --data-urlencode "iban=$CHECKR_IBAN" \
  --data-urlencode "name=$CHECKR_BENEFICIARY_NAME" \
  "$IBANITY_API_BASE/checkr/beneficiary-check"
```

A successful response contains `data.attributes.party_name_match`. `MTCH` means a match, `CMTC` a close match, `NMTC` no match, and `NOAP` that matching was not possible. A successful HTTP response does not itself mean the beneficiary matched. See [Beneficiary Check](/checkr/api/check-beneficiary) for enterprise-ID checks and conditional result fields.

## 3. Screen an invoice

Save a valid Peppol BIS 3.0 or conformant UBL.be invoice as `invoice.xml`, then send the raw file:

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Content-Type: application/xml' \
  --header 'Accept: application/json' \
  --data-binary @invoice.xml \
  "$IBANITY_API_BASE/checkr/invoice-check"
```

The invoice must pass Peppol BIS 3.0 structural validation before it can be scored. A malformed or nonconformant document returns `400`. A scored result contains `data.attributes.code` and `failing_checks`:

| Code | Application action |
| --- | --- |
| `GREEN` | No issue identified by the performed checks; continue your normal approval process |
| `AMBER` | Show the findings for review |
| `RED` | Flag the critical findings before payment approval |
| `UNKNOWN` | Show that evaluation was unavailable; do not present it as a successful verification |

Use the machine-readable check `name` and `code` for logic, and the `reason` for explanation. See the [invoice result schema](/checkr/api/schemas/invoicecheck).

## Next steps

- [Retrieve withholding payment details](/checkr/api/post-withholding-payments-details). Amounts are in eurocents; fiscal entries requiring an attestation omit the amount and communication.
- Implement [rate-limit handling](/checkr/limits) and [error recovery](/fundamentals/errors).
- Complete the [Checkr go-live checklist](/checkr/go-live).
