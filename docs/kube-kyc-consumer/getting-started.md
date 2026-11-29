---
title: "Kube KYC Consumer Getting Started"
sidebar_label: "Getting Started"
---

## Introduction

Before we start integrating Kube KYC, make sure that you have created a sandbox application in the [developer portal](https://developer.isabel.eu) and set up Ibanity within your own application, as described in our [Fundamentals Getting Started](/fundamentals/getting-started) guide.

## In the Developer Portal

### OAuth2 Credentials {#oauth}

The security tab also contains the OAuth credentials (`client_id` and `client_secret`) for your application. You will have to pass them in your OAuth API calls to Kube KYC.

![Screenshot of Kube KYC e-invoicing security tab](/img/docs/kube-screenshot-i-p0xu6k.png)

## In Your Application

### Request an access token {#request-access-token}

Kube KYC Consumer uses the OAuth 2 [client credentials grant](https://oauth.net/2/grant-types/client-credentials/). Using the `client_id` and `client_secret` from your sandbox application’s security tab, request an access token:

```bash
curl -s -X POST https://api.ibanity.com/kube-kyc-consumer/oauth2/token \
  --cert certificate.pem:yourpassphrase \
  --key private_key.pem \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -H "Accept: application/vnd.api+json" \
  -H "Authorization: Basic base64(client_id:client_secret)" \
  -d grant_type=client_credentials
```

This returns an `access_token` you will pass as a `Bearer` token on every subsequent call. See the full [Access Token reference](/kube-kyc-consumer/api/kube-kyc-consumer) for the response shape.

![Kube KYC OAuth2 Access Token Flow Diagram](/img/docs/inline-d8d0ce5233.svg)

### End-to-end sandbox walkthrough

Once you have an access token, a full integration exercises the [Check & Grant](/kube-kyc-consumer/workflows/check-grant) and [Domain Preview & Retrieval](/kube-kyc-consumer/workflows/domain-preview-retrieval) workflows in sequence:

1.  **Check if the enterprise is on KUBE** — [`GET /enterprises/{enterpriseNumber}`](/kube-kyc-consumer/api/enterprise). A `404` means the enterprise is not yet known to KUBE and the process stops here.
2.  **Request a grant** — [`POST /enterprises/{enterpriseNumber}/grant`](/kube-kyc-consumer/api/grant). This returns the `kycDatasetId` you will use for every following call.
3.  **Preview the domains** — [`GET /datasets/{kycDatasetId}/domains`](/kube-kyc-consumer/api/domain). Check the `verifiedAt` timestamp of the sections you care about.
4.  **Retrieve the domain(s) you need** — one of [`core`](/kube-kyc-consumer/api/core-domain), [`extended`](/kube-kyc-consumer/api/extended-domain), [`tax`](/kube-kyc-consumer/api/tax-domain) or [`stock`](/kube-kyc-consumer/api/stock-domain), depending on your use case (see the [Domain Preview & Retrieval workflow](/kube-kyc-consumer/workflows/domain-preview-retrieval) for what each domain contains).

> **Sandbox test data:** at the time of writing, there is no publicly documented, stable enterprise number guaranteed to exist in the sandbox environment for you to test steps 1-4 against. If you don’t have one from onboarding, contact our [Service Desk](/support/service-desk) to request a sandbox fixture enterprise number before you start integrating — this page will be updated once a self-service sandbox fixture is available.

### Explore our API {#explore-api}

You can now explore the full [API documentation](/kube-kyc-consumer/api/kube-kyc-consumer) and [functional documentation](/kube-kyc-consumer/overview) and start building the future of financial services! Should you have any problems, do not hesitate to contact our [Service Desk](/support/service-desk).
