---
name: integrate-xs2a
description: Integrate Isabel API Hub XS2A, which gives access to account data and payment initiation at banks using the integrator's own PSD2 license. Covers sandbox test data, Customer Access Tokens, account-information and payment authorization redirects, synchronization, request signing, and going live with QWAC/QSealC certificates and bank registration.
---

# Integrate XS2A

XS2A is for licensed AISPs and PISPs: the integrator connects their own customers to
banks. Read the
[security guide](https://documentation.isabel.eu/fundamentals/security) first. XS2A needs mTLS on every
request, and a **signature on every live request**.

## Authorization model

There is no OAuth client. The application certificate authenticates application-level
and sandbox operations. Customer operations (`/xs2a/customer/...`) use a **Customer
Access Token**, created once per customer of the application and then reused.

- **Persist it.** Store the token against the customer record and reuse it, for
  example when the customer adds another bank.
- **Don't recreate it.** Creating another token with the same
  `applicationCustomerReference` invalidates the previous one. See
  [Customer Access Tokens](https://documentation.isabel.eu/xs2a/security/customer-access-tokens).

## Steps

1. **Create sandbox data.** In the Developer Portal, create a fake bank and a fake user,
   then seed accounts for that user. See
   [create test data](https://documentation.isabel.eu/xs2a/getting-started#create-test-data).
   The sandbox authorization portal uses that user's login and the challenge `123456`.
2. **List financial institutions.** Save the selected bank's `id`. Read its
   authorization requirements first, such as required account references or the
   customer IP address. See
   [authorization models](https://documentation.isabel.eu/xs2a/workflows/access-to-accounts#financial-institution-authorization-models).
3. **Create the Customer Access Token.** Call `POST /xs2a/customer-access-tokens` with
   an `Ibanity-Idempotency-Key`.
4. **Request account access.** Record the customer's consent reference and a random
   `state` bound to the session. Create an account-information access request with a
   `redirectUri`, then redirect the customer to `data.links.redirect`.
5. **Handle the callback.**
   - Validate `state` and handle error parameters. The callback alone does not prove
     success.
   - Fetch the access request: `succeeded` or `partially-succeeded` grants access.
   - List its accounts.
6. **Synchronize.** Transactions sync in the background, so account access can succeed
   before all transactions are available. Follow the
   [synchronization model](https://documentation.isabel.eu/xs2a/workflows/access-to-accounts#synchronization-model)
   and [webhooks](https://documentation.isabel.eu/fundamentals/webhooks).
7. **Payments** (if needed). See [payment initiation](https://documentation.isabel.eu/xs2a/workflows/payments).

Quickstart with all requests:
[XS2A getting started](https://documentation.isabel.eu/xs2a/getting-started).

## Going live

Live access requires:

- PSD2 authorization as an AISP or PISP.
- A signed subscription form.
- eIDAS **QWAC and QSealC** certificates from a QTSP. Isabel generates the keys and
  CSRs; these certificates are used toward the banks.
- Bank registration.

Separately, the live application needs its own TLS certificate and signature
certificate, generated as described in the
[security guide](https://documentation.isabel.eu/fundamentals/security). See
[XS2A go live](https://documentation.isabel.eu/xs2a/go-live).

## Pitfalls

- **Signing.** Sign every live request, including `authorization` and
  `ibanity-idempotency-key` when present.
- **Idempotency.** Reuse the same idempotency key when retrying a write, but compute a
  fresh signature for each attempt.
- **Partial success.** Treat `partially-succeeded` as partial access: some requested
  accounts were not authorized.
