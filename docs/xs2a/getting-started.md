---
title: XS2A quickstart
sidebar_label: Getting Started
---

Create sandbox data, authorize a customer's account and retrieve the account details. This guide uses cURL; no application framework is required. The customer redirect steps require a callback handled by your application.

## Before you begin

Complete [sandbox setup](/fundamentals/getting-started) and activate XS2A. Your production eligibility requirements are explained in [Go Live](/xs2a/go-live); a regulatory license is not needed for sandbox testing.

## 1. Create test data {#create-test-data}

In the Developer Portal, open your sandbox application's XS2A product:

1. Create a fake financial institution.
2. Create a fake financial-institution user with a login and password.
3. Use **Seed** to create accounts and transactions for that user.

![Sandbox financial institutions](/img/docs/sandbox-financial-institutions-EBp-dw9l.png)

You can also provision fixtures through the [sandbox configuration endpoints](/xs2a/api/create-financial-institution).

## 2. List financial institutions

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/xs2a/financial-institutions"
```

The response's `data` array contains your sandbox banks. Save the selected bank's `id` as `XS2A_FINANCIAL_INSTITUTION_ID`. Read its authorization requirements, including required account references and customer IP address, before constructing the access request. See [authorization models](/xs2a/workflows/access-to-accounts#financial-institution-authorization-models).

## 3. Create the customer's access token {#access-request}

Create a Customer Access Token once for a customer in your application:

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/vnd.api+json' \
  --data-binary '{"data":{"type":"customerAccessToken","attributes":{"applicationCustomerReference":"sandbox-customer-1"}}}' \
  "$IBANITY_API_BASE/xs2a/customer-access-tokens" \
  --output xs2a-customer.json

export XS2A_CUSTOMER_ACCESS_TOKEN="$(python3 -c 'import json; print(json.load(open("xs2a-customer.json"))["data"]["attributes"]["token"])')"
```

Store the token securely against your customer record. Reuse it when the customer adds another bank. Creating another token with the same customer reference invalidates the previous token. Keep the local token file out of version control and remove it after testing.

## 4. Request account access

Obtain your customer's consent and record a durable consent reference in your application. Create `access-request.json`, replacing the example callback and consent reference with your values:

```json
{
  "data": {
    "type": "accountInformationAccessRequest",
    "attributes": {
      "redirectUri": "http://localhost:3001/xs2a/callback",
      "consentReference": "your-recorded-consent-reference",
      "state": "your-random-session-bound-state"
    }
  }
}
```

This minimal example assumes a sandbox institution that lets the customer choose accounts at the bank. Add `requestedAccountReferences` and `customerIpAddress` when required by the selected institution. Save a fresh random `state` for this pending flow and validate it on callback.

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $XS2A_CUSTOMER_ACCESS_TOKEN" \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/vnd.api+json' \
  --data-binary @access-request.json \
  "$IBANITY_API_BASE/xs2a/customer/financial-institutions/$XS2A_FINANCIAL_INSTITUTION_ID/account-information-access-requests"
```

Save `data.id` as `XS2A_ACCESS_REQUEST_ID`. Redirect the customer to `data.links.redirect`. In the sandbox authorization portal, use the fake user's login and password and enter `123456` for the challenge. Handle error query parameters on return; the callback alone does not establish success.

## 5. Verify access and retrieve accounts {#fetch-accounts}

```bash
curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $XS2A_CUSTOMER_ACCESS_TOKEN" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/xs2a/customer/financial-institutions/$XS2A_FINANCIAL_INSTITUTION_ID/account-information-access-requests/$XS2A_ACCESS_REQUEST_ID"

curl --silent --show-error --fail-with-body \
  --cert "$IBANITY_CERTIFICATE_PATH:$IBANITY_PASSPHRASE" \
  --key "$IBANITY_KEY_PATH" \
  --header "Authorization: Bearer $XS2A_CUSTOMER_ACCESS_TOKEN" \
  --header 'Accept: application/vnd.api+json' \
  "$IBANITY_API_BASE/xs2a/customer/financial-institutions/$XS2A_FINANCIAL_INSTITUTION_ID/account-information-access-requests/$XS2A_ACCESS_REQUEST_ID/accounts"
```

Check `data.attributes.status` on the access request: `succeeded` grants the requested access, while `partially-succeeded` means some requested accounts were not authorized. Save the returned account IDs. Initial transaction synchronization runs in the background, so account access can succeed before all transactions are available.

## Next steps

Follow [synchronization and transaction retrieval](/xs2a/workflows/access-to-accounts#synchronization-model), configure [webhooks](/fundamentals/webhooks), or implement [payment initiation](/xs2a/workflows/payments). Review [safe pagination and retries](/fundamentals/api-conventions) before building a scheduled import.
