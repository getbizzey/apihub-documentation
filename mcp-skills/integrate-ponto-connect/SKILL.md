---
name: integrate-ponto-connect
description: Integrate Isabel API Hub Ponto Connect, which lets Ponto organizations share bank accounts and transactions and initiate payments from an application. Covers OAuth authorization with PKCE and state, token exchange and single-use refresh-token rotation, account and transaction retrieval, client-credentials tokens for integration management, payment activation, request signing for payment creation, and going live.
---

# Integrate Ponto Connect

Read the
[security guide](https://documentation.isabel.eu/fundamentals/security) first. Ponto Connect needs mTLS on every
request. In live, a **signature is required to create single and bulk payments**; other
requests need no signature.

## Steps

1. **Store the OAuth credentials.** Put the client ID and secret into server-side
   secrets. In the product's **Security** tab, register the redirect URI; the
   application must use the identical value.
2. **Start the authorization.** For each attempt, generate a fresh `state` and a PKCE
   verifier and challenge (`S256`), and store them in the user's server-side session.
   Redirect to the authorization portal with the scopes needed:
   - Accounts: `ai`, `name` and `offline_access`.
   - Payments: add the payment scopes.
   - Sandbox portal: `https://sandbox-authorization.myponto.com/oauth2/auth`.
   - Live portal: `https://authorization.myponto.com/oauth2/auth`.
3. **Handle the callback.** Validate `state` and handle provider errors. Then POST to
   `/ponto-connect/oauth2/token` with `grant_type=authorization_code`, `client_id`,
   `code`, `redirect_uri` and `code_verifier`, using HTTP Basic client authentication.
4. **Identify the organization.** Call `/ponto-connect/userinfo` and store `sub` as the
   organization ID. It is needed later to delete the integration.
5. **Retrieve data.** List `/ponto-connect/accounts`, then fetch transactions. See
   [account information](https://documentation.isabel.eu/ponto-connect/workflows/account-information).
6. **Renew access.** Refresh tokens are **single-use and rotate**. Serialize refreshes
   per organization, and persist the replacement before doing anything else; losing it
   means the user has to authorize again.
7. **Payments** (optional):
   - [Payment activation](https://documentation.isabel.eu/ponto-connect/workflows/payment-activation)
   - [Payment initiation](https://documentation.isabel.eu/ponto-connect/workflows/payment-initiation)

   The API reference samples for create payment and create bulk payment include the
   signing code.
8. **Integration management.** Operations such as deleting an integration use a
   **client access token** (`grant_type=client_credentials`). See the
   [integration lifecycle](https://documentation.isabel.eu/ponto-connect/integrations/lifecycle)
   and [billing](https://documentation.isabel.eu/ponto-connect/integrations/billing).

Quickstart: [Ponto Connect getting started](https://documentation.isabel.eu/ponto-connect/getting-started).
The sandbox challenge response is `123456`.

## Going live

1. **Request Live access** for a live application in a team.
2. **Generate live credentials:** a TLS certificate, plus a signature certificate if the
   application creates payments.
3. **Configure the live product:** register the live redirect URIs, and switch to the
   live authorization portal and the live OAuth credentials.

See [Ponto Connect go live](https://documentation.isabel.eu/ponto-connect/go-live).

## Pitfalls

- **Missing accounts.** An empty account list can mean the organization shared no
  accounts with this integration.
- **Sandbox payments.** Signed payments are not automatically added to the sandbox
  transaction history.
