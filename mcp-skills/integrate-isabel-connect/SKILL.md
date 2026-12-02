---
name: integrate-isabel-connect
description: Integrate Isabel API Hub Isabel Connect, which lets Isabel 6 users share account information, account reports and payment-file uploads with an application. Covers the OAuth authorization-code and refresh-token flows, sandbox static credentials, user linking in Beta, request signing on every live request, signature certificate approval and third-party CA requirements for production.
---

# Integrate Isabel Connect

Read the
[security guide](https://documentation.isabel.eu/fundamentals/security) first. Isabel Connect needs mTLS on every
request, and a **signature on every request in Beta and Production**. Signing is
optional in the sandbox.

## Environments

The product moves through **Sandbox → Beta → Production**, and each stage is a
separate application with its own certificates and OAuth credentials.

- **Sandbox.** Uses static OAuth credentials and does not simulate full user linking.
- **Beta.** Tests the real linking journey with an Isabel 6 Beta subscription.

## Steps

1. **Store the sandbox credentials.** In the product's **Security** tab, copy the client
   ID, client secret and static authorization code into server-side secrets.
2. **Exchange the code.** POST to `/isabel-connect/oauth2/token` with
   `grant_type=authorization_code`. Use HTTP Basic client authentication and send a
   form-encoded body.
   - The `Authorization: Basic` header is signed too.
   - Store `access_token` and `refresh_token`. Read `expires_in` from the response
     instead of hardcoding it.
3. **List accounts.** Call `/isabel-connect/accounts` with the Bearer token. Use
   `offset` and `size` pagination.
4. **Renew access.** Use `grant_type=refresh_token`, and persist the replacement
   refresh token that comes back.
5. **Build the workflows:**
   - [Account information](https://documentation.isabel.eu/isabel-connect/workflows/account-information)
   - [Account reports](https://documentation.isabel.eu/isabel-connect/workflows/account-reports)
   - [Payment-file upload](https://documentation.isabel.eu/isabel-connect/workflows/payment-initiation):
     send the raw PAIN XML with `Content-Disposition: inline; filename=...`.
6. **Prepare Beta.** Implement [user linking](https://documentation.isabel.eu/isabel-connect/workflows/user-linking)
   with the Beta authorization portal and a registered redirect URI, plus
   [unlinking](https://documentation.isabel.eu/isabel-connect/workflows/user-unlinking).

Quickstart: [Isabel Connect getting started](https://documentation.isabel.eu/isabel-connect/getting-started).

## Going live

1. **Beta.** Request Beta access for a live application, then generate its TLS and
   signature certificates.
2. **Production.** Request Production on a new live application, with new certificates.
3. **Signature certificate approval.** This takes up to five Belgian business days, so
   start early.
4. **Third-party CA.** Applications that create high payment volumes may need a
   signature certificate from a third-party CA, possibly a qualified ESeal certificate.
   See [signature certificates](https://documentation.isabel.eu/isabel-connect/go-live#signature-certificates).

Full guide: [Isabel Connect go live](https://documentation.isabel.eu/isabel-connect/go-live).

## Pitfalls

- **Credential mismatch.** The certificate and the OAuth credentials must belong to the
  same application and environment.
- **Refresh tokens.** An invalid refresh token can invalidate the user session.
  Persist each new refresh token before continuing.
