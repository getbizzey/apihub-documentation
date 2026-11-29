---
title: Test your integration
description: Sandbox capabilities, fixtures and failure scenarios to validate before production.
---

Use a separate sandbox application and its matching certificate and OAuth credentials. Start with your product quickstart, then test recovery paths before requesting production access.

## Sandbox capabilities

| Product | Test data | Important differences |
| --- | --- | --- |
| XS2A | Create fake banks and users, then seed accounts in the Developer Portal or configuration API | Bank authorization is simulated. Use the fake user's credentials and `123456` for the challenge. Real bank capabilities and authorization journeys vary. |
| Isabel Connect | Static OAuth credentials and fake account data | Full user linking requires Beta. Sandbox success does not validate the production linking journey. |
| Ponto Connect | Ponto sandbox organizations, accounts and customizable transactions | Challenge response is `123456`. Payments are enabled by default; signed payments are not automatically added to sandbox transaction history. |
| Checkr | Peppol invoice documents and beneficiary inputs | Observe [sandbox quotas](/checkr/limits). Verification results depend on submitted data and available sources. |
| Kube KYC Consumer | Obtain a fixture enterprise number from onboarding or support | A random enterprise number may return `404`; obtain a known fixture before starting the walkthrough. |
| FI Interface | Obtain a test banking-file ID and exchange configuration during onboarding | Complete the PSP callback and report exchange in Beta before Production. |

## Scenarios to cover

| Scenario | Expected application behavior |
| --- | --- |
| Successful first request | Display the result and persist identifiers needed for subsequent calls |
| Customer cancels or refuses authorization | Explain the outcome and offer a new authorization attempt |
| Expired or revoked access | Stop using the invalid credentials and guide the customer through the appropriate recovery flow |
| Concurrent token refresh | Serialize refreshes and persist each replacement Ponto refresh token safely |
| Empty list, absent field or unavailable verification | Distinguish no data, missing data and an unknown result |
| Multiple pages and interrupted imports | Resume from the last committed page/cursor and deduplicate repeated results |
| Bank maintenance or delayed synchronization | Keep the last successful data with its freshness timestamp and show a pending/retry state |
| Duplicate or out-of-order webhook | Process idempotently and retrieve current state when needed |
| Payment rejection or additional signature required | Show the relevant status and customer action; do not report settlement prematurely |
| Timeout after submitting a write | Reconcile before creating another payment or upload |
| Certificate rotation | Switch credentials while the previous certificate is still valid, verify calls, then revoke the old certificate |
| Customer disconnects | Revoke the integration/access and verify billing cleanup where applicable |

Use supported sandbox controls or local application-level simulations for failures that the product cannot trigger. Do not assume that every scenario has a special fixture value. Request product-specific fixtures from the [Service Desk](/support/service-desk).

## Before going live

Record which scenarios you validated, the application/environment used and outstanding limitations. Complete the [go-live checklist](/fundamentals/go-live) and your product's activation procedure.
