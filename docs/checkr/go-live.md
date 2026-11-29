---
title: "Checkr Go Live"
sidebar_label: "Go Live"
---

## Activation checklist

- [ ] Request Live activation and configure the live TLS certificate and OAuth client.
- [ ] Validate invoice and beneficiary result handling, including unknown results.
- [ ] Implement production rate limits and capture request IDs for support.

Complete the shared [production readiness checks](/fundamentals/go-live#4-verify-launch-readiness) as well as the procedure below.


Once your sandbox integration and tests are completed, the next step is to gain access to the live Isabel API Hub environment.

When you are ready, make sure you have followed the steps in the [Fundamentals Go Live guide](/fundamentals/go-live) to create a team with a live application, and request access to Checkr.

Once the product is activated, it is time to generate the certificates that will secure your communications with the Isabel API Hub API. You will need one certificate to establish an encrypted communication channel with Isabel API Hub (TLS with mutual authentication). Please refer to our [security section](/fundamentals/security) for additional details.

To configure your security parameters, go to your application overview tab and click to view the Checkr product. Just as you did for your sandbox application, record your OAuth credentials.

As you can see, switching your application over to the live Isabel API Hub environment is as easy as updating your certificates. All the Checkr API endpoints will work the same way as in the sandbox.

To prevent losing access, we recommend that more than one user has access to your live team in the developer portal, and that all users securely store their second factor recovery codes.
