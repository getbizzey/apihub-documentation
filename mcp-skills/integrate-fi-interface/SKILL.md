---
name: integrate-fi-interface
description: Integrate Isabel API Hub FI Interface, the payment service provider (PSP) interface for exchanging banking files, such as instant payments, with Isabel 6. Covers the OAuth client-credentials token with onboarding scopes over mTLS, retrieving banking files, signatures and VoP results, returning payment status reports, request signing for Beta and Production, and certificate approval.
---

# Integrate FI Interface

Read the
[security guide](https://documentation.isabel.eu/fundamentals/security) first. FI Interface needs mTLS on every
request, and a **signature on every request in Beta and Production**.

## Before you start

The PSP exchange is configured with Isabel during onboarding. Get these from the
onboarding contact or the Developer Portal:

- The sandbox OAuth client ID and secret.
- The scope granted to the client (for example `psp.instant_payment_api`).
- A test banking-file ID, which originates in the Isabel 6 exchange.

## Steps

1. **Request a token.** POST to `/fi-interface/oauth2/token` with
   `grant_type=client_credentials` and the granted `scope`, using HTTP Basic client
   authentication.
2. **Retrieve the banking file.** Call `GET /fi-interface/bankingfiles/{id}/content`
   with `Accept: application/xml`. For instant payments, the file is a
   `pain.001.001.09` document.
3. **Get signatures and VoP results** when they were not included in the initiation
   request. See [signatures](https://documentation.isabel.eu/fi-interface/api/get-signatures)
   and [VoP](https://documentation.isabel.eu/fi-interface/api/get-vop).
4. **Return the payment status report.** See
   [return payment status](https://documentation.isabel.eu/fi-interface/workflow#return-payment-status).

Quickstart: [FI Interface getting started](https://documentation.isabel.eu/fi-interface/getting-started).
Exchange overview: [workflow](https://documentation.isabel.eu/fi-interface/workflow).

## Going live

1. **Beta.** Validate the configured PSP exchange in Beta, with a live application and
   its own TLS and signature certificates.
2. **Production.** Request Production with new certificates. Signature certificate
   approval takes up to five Belgian business days, so start early.

See [FI Interface go live](https://documentation.isabel.eu/fi-interface/go-live).
