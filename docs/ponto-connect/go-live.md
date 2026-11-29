---
title: "Ponto Connect Go Live"
sidebar_label: "Go Live"
---

Once your sandbox integration and tests are completed, the next step is to gain access to the live environment.

When you are ready, make sure you have followed the steps in the [Fundamentals Go Live](/fundamentals/go-live) guide to create a team with a live application and request access to Ponto Connect. Our staff will quickly get in touch with you to explain the activation procedure.

Once the product is activated, it is time to generate the certificates that will secure your communications with the Isabel API Hub. You will need one certificate to establish an encrypted communication channel with Isabel API Hub(TLS with mutual authentication) and, in the case of Ponto Connect, you will need a signature certificate to [sign your requests](/fundamentals/security#http-signature) to Isabel API Hub(only if you want to create (bulk) payments). Please refer to our [security section](/fundamentals/security) for additional details. Note that both certificates are generated exactly in the same way for XS2A.

To configure your security parameters, go to your application overview tab and click to view the Ponto Connect product. [Just as you did for your sandbox application](/ponto-connect/getting-started#redirect), whitelist your redirect URIs and record your OAuth credentials.

Switching your application over to the live Isabel API Hub environment is as easy as updating your certificate, the [Ponto authorization url](/ponto-connect/workflows/access-authorization) and security credentials to these new ones. All Ponto Connect API endpoints will work the same way as in the sandbox, but now with real live connections to the Ponto accounts of your customers.

To prevent losing access, we recommend that more than one user has access to your live team in the developer portal, and that all users securely store their second factor recovery codes.

You are ready to go live! Your customers can now start linking their Ponto accounts with your application and enjoy the open banking revolution.
