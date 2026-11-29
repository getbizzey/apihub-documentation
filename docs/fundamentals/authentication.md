---
title: Authentication and environments
description: Understand application certificates, request signatures, customer tokens and OAuth credentials.
---

Every API call uses HTTPS and a client TLS certificate. The certificate identifies your application. Customer-specific operations also require the appropriate token.

## Credentials by product

| Product | API authorization | Customer interaction | Live HTTP request signing |
| --- | --- | --- | --- |
| XS2A | Customer Access Token for `/customer` operations; application certificate for application and sandbox operations | Bank authorization for account access or payment initiation | Required |
| Isabel Connect | OAuth authorization-code / refresh-token flow | Isabel 6 user linking | Required |
| Ponto Connect | OAuth authorization-code / refresh-token flow; client credentials for application-level integration management | Ponto organization authorization with PKCE | Required to create single and bulk payments |
| Checkr | OAuth client credentials | No customer redirect | mTLS; no additional signing requirement documented |
| Kube KYC Consumer | OAuth client credentials, followed by access grants | No OAuth customer redirect | mTLS; no additional signing requirement documented |
| FI Interface | OAuth client credentials and onboarding scopes | PSP exchange configured with Isabel | Required for Beta/Production as described in the [FI Interface onboarding requirements](/fi-interface/go-live) |

Sandbox request signing is optional for XS2A, Isabel Connect and Ponto Connect. Test signing before moving to a live environment. A signature certificate is separate from the TLS certificate; its **certificate ID** is the signature `keyId`.

## Environments

The API base URL is `https://api.ibanity.com`. Certificates and product credentials route requests to the appropriate environment. Create a separate application and use its matching credentials when moving between environments.

| Product | Testing stages | Authorization portal |
| --- | --- | --- |
| XS2A | Sandbox → Live | Returned by the access or payment initiation request |
| Isabel Connect | Sandbox → Beta → Production | Beta: `https://auth.beta.isabel.be/auth/realms/isabel/protocol/openid-connect/auth`; Production: `https://auth.isabel.be/auth/realms/isabel/protocol/openid-connect/auth` |
| Ponto Connect | Sandbox → Live | Sandbox: `https://sandbox-authorization.myponto.com/oauth2/auth`; Live: `https://authorization.myponto.com/oauth2/auth` |
| Checkr | Sandbox → Live | No customer authorization portal |
| Kube KYC Consumer | Sandbox → Integration → Production | No customer authorization portal |
| FI Interface | Sandbox → Beta → Production | Exchange configuration is provided during onboarding |

Isabel Connect sandbox uses static OAuth credentials and does not simulate the complete user-linking flow. Kube and FI Interface require test data or exchange details from onboarding. See [sandbox testing](/fundamentals/testing).

## OAuth requests

OAuth token requests use `application/x-www-form-urlencoded` and HTTP Basic authentication with your client ID and secret. They are separate from JSON:API resource requests. Token responses contain fields such as `access_token`, `token_type` and `expires_in`; read `expires_in` from the response rather than hardcoding a lifetime.

| Product | Token URL | Guide |
| --- | --- | --- |
| Isabel Connect | `https://api.ibanity.com/isabel-connect/oauth2/token` | [Sandbox token exchange](/isabel-connect/getting-started) and [user linking](/isabel-connect/workflows/user-linking) |
| Ponto Connect | `https://api.ibanity.com/ponto-connect/oauth2/token` | [Authorization, refresh and client tokens](/ponto-connect/getting-started) |
| Checkr | `https://api.ibanity.com/checkr/oauth2/token` | [Client credentials](/checkr/getting-started) |
| Kube KYC Consumer | `https://api.ibanity.com/kube-kyc-consumer/oauth2/token` | [Client credentials](/kube-kyc-consumer/getting-started) |
| FI Interface | `https://api.ibanity.com/fi-interface/oauth2/token` | [PSP client credentials](/fi-interface/getting-started) |

Pass the resulting token as `Authorization: Bearer ACCESS_TOKEN` on resource requests. Keep client secrets and refresh tokens on your server.

## Token renewal and revocation

**Ponto Connect:** refresh tokens are single-use and rotate on refresh. Serialize refreshes per organization and persist the replacement token before continuing other work. Losing it requires a new authorization flow. Store the organization's `sub` from user info so that you can [delete its integration](/ponto-connect/api/delete-organization-integration) even after token expiry.

**Isabel Connect:** each refresh issues a new refresh token. Multiple refresh tokens may remain valid for the user session. An invalid refresh token can invalidate the session; see [user linking](/isabel-connect/workflows/user-linking#user-linking-step-3).

The official Ruby client discovers OAuth revocation URLs from the product root. For custom clients, fetch `/ponto-connect` and read `links.oauth2.revoke`, or fetch `/isabel-connect` and read `links.oAuth2.revoke`. POST a form-encoded `token` field with the refresh token, using client Basic authentication, mTLS and any applicable request signature. See the [Ponto token implementation](https://github.com/ibanity/ibanity-ruby/blob/master/lib/ibanity/api/ponto_connect/token.rb) and [Isabel token implementation](https://github.com/ibanity/ibanity-ruby/blob/master/lib/ibanity/api/isabel_connect/token.rb).

**Checkr and Kube:** request another client-credentials token when needed. These flows do not use a customer refresh token.

**XS2A:** a Customer Access Token is scoped to one customer and application. Reuse it; [creating another for the same customer invalidates the old token](/xs2a/security/customer-access-tokens).
