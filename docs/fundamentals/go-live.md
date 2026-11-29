---
title: Go live checklist
description: Prepare production credentials, complete product activation and verify your first live request.
---

Complete your product's onboarding process after validating the sandbox integration. Some products require Beta or Integration testing before Production.

## 1. Create a team and live application

- [ ] Create a team in the [Developer Portal](https://developer.isabel.eu) with your company details.
- [ ] Add a second team administrator and ensure team members retain their two-factor recovery codes.
- [ ] Create a live application in the team space and request the product/environment you need.
- [ ] Complete the commercial and product-specific activation requirements below.

![Developer Portal team creation](/img/docs/team-form-screenshot.png)

## 2. Complete product activation

| Product | Required stages and next actions |
| --- | --- |
| [XS2A](/xs2a/go-live) | Confirm eligibility, obtain qualified certificates, complete bank registration and generate application/signature credentials |
| [Isabel Connect](/isabel-connect/go-live) | Complete Beta testing, then request Production; arrange signature certificate approval and any applicable third-party certificate |
| [Ponto Connect](/ponto-connect/go-live) | Request Live access; register live redirect URIs and arrange payment signing where applicable |
| [Checkr](/checkr/go-live) | Request Live access and configure the live application's TLS certificate and OAuth credentials |
| [Kube KYC Consumer](/kube-kyc-consumer/go-live) | Validate in Integration before requesting Production and access to the required datasets |
| [FI Interface](/fi-interface/go-live) | Validate the configured PSP exchange in Beta, then request Production and certificate approval |

Contact the [Service Desk](/support/service-desk) for activation status or product-specific timing. Isabel Connect and FI Interface document up to five Belgian business days for signature-certificate approval; begin that step before your planned launch.

## 3. Prepare production credentials

- [ ] Generate the live private key on your own infrastructure, submit its CSR in the Developer Portal and install the returned TLS certificate.
- [ ] Create and install a separate signature certificate where required. Confirm its approval before use.
- [ ] Configure the live OAuth client ID/secret and the correct authorization portal URL.
- [ ] Register production redirect URIs and verify state/PKCE callback handling where applicable.
- [ ] Use the correct webhook key set and configure a production webhook URL where supported.
- [ ] Store credentials in your production secret store and monitor certificate expiry.

The API host remains `https://api.ibanity.com`; certificates and product credentials select the environment. Customer authorization and tokens must be established for the production environment. See [authentication and environments](/fundamentals/authentication) and [certificate rotation](/fundamentals/security#certificates-expiration-revocation).

## 4. Verify launch readiness

- [ ] Validate the relevant [failure and recovery scenarios](/fundamentals/testing#scenarios-to-cover).
- [ ] Confirm pagination, import recovery, idempotency and token-renewal behavior.
- [ ] Make an authorized production read and confirm it belongs to the intended application and customer context.
- [ ] Check monitoring for failed requests, delayed synchronizations, webhook deliveries and expiring certificates.
- [ ] Confirm customer disconnect/revocation and any associated billing cleanup.

Follow your product's go-live guide for any additional acceptance steps. Keep sandbox and production configurations separate so that ongoing development remains reproducible.
