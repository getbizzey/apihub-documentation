---
title: Kube KYC Consumer quickstart
sidebar_label: Getting Started
---

Obtain an access token, request a grant and read the domains of a KYC dataset.

## Before you begin

Complete [sandbox setup](/fundamentals/getting-started), activate Kube KYC Consumer, and obtain the product's OAuth client ID and secret from its **Security** tab. Set `IBANITY_CLIENT_ID` and `IBANITY_CLIENT_SECRET` in your server environment.

**Obtain a sandbox fixture first.** There is no publicly documented stable enterprise number guaranteed to exist in the sandbox. Use the enterprise number provided during onboarding, or ask the [Service Desk](/support/service-desk) for a fixture before implementing the following steps. Set it as `KUBE_ENTERPRISE_NUMBER`.

## 1. Request an access token {#request-access-token}

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --user "$IBANITY_CLIENT_ID:$IBANITY_CLIENT_SECRET" \
  --header 'Content-Type: application/x-www-form-urlencoded' \
  --header 'Accept: application/json' \
  --data-urlencode 'grant_type=client_credentials' \
  "$IBANITY_API_BASE/kube-kyc-consumer/oauth2/token" \
  --output kube-token.json

export IBANITY_ACCESS_TOKEN="$(python3 -c 'import json; print(json.load(open("kube-token.json"))["access_token"])')"
```

The token response contains `access_token`, `token_type` and `expires_in`. Request another client-credentials token when needed. Keep the local token file out of version control and remove it after testing.

## 2. Check the enterprise and request a grant

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/kube-kyc-consumer/enterprises/$KUBE_ENTERPRISE_NUMBER"
```

A successful response confirms the enterprise is known. A `404` means it is not available in that environment; check your fixture before continuing.

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Content-Type: application/vnd.api+json' \
  --header 'Accept: application/vnd.api+json' \
  --data-binary '{"data":{"type":"grant"}}' \
  "$IBANITY_API_BASE/kube-kyc-consumer/enterprises/$KUBE_ENTERPRISE_NUMBER/grant" \
  --output kube-grant.json

export KUBE_DATASET_ID="$(python3 -c 'import json; print(json.load(open("kube-grant.json"))["data"]["id"])')"
```

The grant's `data.id` is the KYC dataset ID. It is different from the enterprise number and is used in subsequent dataset URLs. See [Check & Grant](/kube-kyc-consumer/workflows/check-grant) for access requirements and revocation.

## 3. Preview and retrieve domain data

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/kube-kyc-consumer/datasets/$KUBE_DATASET_ID/domains"

curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $IBANITY_ACCESS_TOKEN" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/kube-kyc-consumer/datasets/$KUBE_DATASET_ID/domains/core"
```

The preview exposes sections and their `verifiedAt` values. Retrieve the domains relevant to your use case: core, extended, tax or stock. Data availability varies by dataset; an absent verification timestamp does not establish that the underlying information is current.

## Next steps

[Retrieve evidence PDFs](/kube-kyc-consumer/workflows/domain-preview-retrieval#retrieve-an-evidence-document), [list your portfolio](/kube-kyc-consumer/workflows/portfolio), then complete [Integration and Production onboarding](/kube-kyc-consumer/go-live).
