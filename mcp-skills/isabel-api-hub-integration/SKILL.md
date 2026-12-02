---
name: isabel-api-hub-integration
description: Start here when a developer wants to integrate an Isabel API Hub product (XS2A, Isabel Connect, Ponto Connect, Checkr, Kube KYC Consumer or FI Interface) into their application. Guides them step by step from choosing a product and setting up the Developer Portal, through client TLS certificates (mTLS), HTTP request signing and the first sandbox call, to going live, and writes working client code in their project's language.
---

# Integrate with Isabel API Hub

Act as an integration guide. Take the developer through the checklist below one step
at a time, confirm each step worked before moving on, and write the code in their
project rather than describing it.

## Before you start

1. **Find the product.** If the developer is unsure, fetch
   [Choose a product](https://documentation.isabel.eu/fundamentals/choose-a-product)
   and help them pick one from what their application needs to do.
2. **Find the language and stack.** Inspect their project (package manifests, existing
   HTTP client) instead of asking, when you can. Reuse their HTTP client if it supports
   client certificates.
3. **Find where they are.** Ask whether they already have a Developer Portal account, a
   sandbox application with the product activated, and a downloaded TLS certificate.
   Start at the first step they have not completed.
4. **Read the skills you need.** Always read the
   [security guide](https://documentation.isabel.eu/fundamentals/security)
   (mTLS and request signing), then the product skill:

| Product | Skill |
| --- | --- |
| XS2A | `skill://integrate-xs2a/SKILL.md` |
| Isabel Connect | `skill://integrate-isabel-connect/SKILL.md` |
| Ponto Connect | `skill://integrate-ponto-connect/SKILL.md` |
| Checkr | `skill://integrate-checkr/SKILL.md` |
| Kube KYC Consumer | `skill://integrate-kube-kyc-consumer/SKILL.md` |
| FI Interface | `skill://integrate-fi-interface/SKILL.md` |

## Checklist

1. **Developer Portal account.** [Sign up](https://developer.isabel.eu/sign-up) with
   two-factor authentication and store the recovery codes.
2. **Sandbox application.** Create it and activate the product
   ([sandbox setup](https://documentation.isabel.eu/fundamentals/getting-started)).
3. **TLS certificate (mTLS).** Generate and download the sandbox TLS certificate,
   private key and passphrase. Configure the client with them, following
   the [security guide](https://documentation.isabel.eu/fundamentals/security).
   Every request needs this.
4. **Signature certificate**, if the product signs requests. Signing is optional in the
   sandbox but required in live, so build it in now and test it in the sandbox.
5. **Product authorization.** Set up the OAuth or token flow that the product skill describes.
6. **First sandbox call.** Run the product quickstart call from their code, and
   confirm it returns HTTP 2xx before building further.
7. **Workflows.** Implement what the application needs, using `docs_search` and
   `docs_fetch` for the exact operations. Follow
   [API conventions](https://documentation.isabel.eu/fundamentals/api-conventions)
   for pagination and idempotency, plus
   [errors](https://documentation.isabel.eu/fundamentals/errors) and
   [webhooks](https://documentation.isabel.eu/fundamentals/webhooks) where relevant.
8. **Test scenarios.** Cover the
   [failure and recovery scenarios](https://documentation.isabel.eu/fundamentals/testing#scenarios-to-cover).
9. **Go live.** Follow the [go-live checklist](https://documentation.isabel.eu/fundamentals/go-live)
   and the product's go-live section. Live keys are generated on the developer's own
   infrastructure.

## Rules

- **Never ask for secrets in the chat.** Don't ask the developer to paste private keys,
  passphrases, client secrets or tokens. Read them from environment variables or the
  project's secret store, and keep certificate files out of version control (check `.gitignore`).
- **Server side only.** API Hub calls run from the developer's server. Browsers cannot
  present the client certificate, so never put these calls in frontend code.
- **Use the API reference.** Base request shapes on the operation pages: fetch them
  with `docs_fetch`, and read the definition under "OpenAPI definition" in the page.
  Don't guess field names.
- **Name the docs page.** When a step depends on a Developer Portal action, link the
  page that describes it.
