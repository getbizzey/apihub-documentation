---
name: integrate-kube-kyc-consumer
description: Integrate Isabel API Hub Kube KYC Consumer, which retrieves KYC datasets of Belgian enterprises. Covers the OAuth client-credentials token over mTLS, enterprise checks and access grants, dataset domains and documents, portfolios, sandbox fixtures, and the Sandbox to Integration to Production path.
---

# Integrate Kube KYC Consumer

Read the
[security guide](https://documentation.isabel.eu/fundamentals/security) first. Kube needs mTLS on every request. No
HTTP request signing is required.

## Steps

1. **Get a sandbox fixture first.** A random enterprise number may return `404` in the
   sandbox. Use the number from onboarding, or ask the
   [Service Desk](https://documentation.isabel.eu/support/service-desk).
2. **Request a token.** POST to `/kube-kyc-consumer/oauth2/token` with
   `grant_type=client_credentials` and HTTP Basic client authentication. Request a new
   token when it expires.
3. **Check and grant.** Check the enterprise with
   `GET /kube-kyc-consumer/enterprises/{enterpriseNumber}`, then request a grant. The
   grant's `data.id` is the **dataset ID**, which differs from the enterprise number.
   See [Check & Grant](https://documentation.isabel.eu/kube-kyc-consumer/workflows/check-grant).
4. **Read the data.** List `/datasets/{id}/domains`, then fetch a domain such as `core`.
   Documents can be PDFs, so save binary responses to a file. See
   [domain preview and retrieval](https://documentation.isabel.eu/kube-kyc-consumer/workflows/domain-preview-retrieval).
5. **Portfolio** (if needed). See [portfolio](https://documentation.isabel.eu/kube-kyc-consumer/workflows/portfolio).

Quickstart: [Kube KYC Consumer getting started](https://documentation.isabel.eu/kube-kyc-consumer/getting-started).

## Going live

The path is **Sandbox → Integration → Production**. Validate in Integration before
requesting Production and access to the required datasets. See
[Kube go live](https://documentation.isabel.eu/kube-kyc-consumer/go-live).
