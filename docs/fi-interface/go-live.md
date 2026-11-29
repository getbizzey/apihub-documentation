---
title: "FI Interface Go Live"
sidebar_label: "Go Live"
---

## Activation checklist

- [ ] Validate the full PSP exchange in Beta with onboarding test data.
- [ ] Agree callback/report retrieval behavior with the onboarding team.
- [ ] Arrange production TLS and signature-certificate approval.
- [ ] Configure the Production application’s OAuth credentials and scopes.

Complete the shared [production readiness checks](/fundamentals/go-live#4-verify-launch-readiness) as well as the procedure below.


## Beta environment {#beta}

Once your sandbox tests are completed, the next step is to gain access to Financial Institution Interface Beta and test your end-to-end flow, with Isabel 6 Beta data (similar to production data).

First make sure to follow the steps in the [Fundamentals Go Live guide](/fundamentals/go-live) to create a team with a live application and request access to Financial Institution Interface. In the pop-up window, select the `Beta` environment.

![Screenshot of Financial Institution Interface environment pop-up](/img/docs/fi-interface-screenshot.png)

Our staff will quickly get in touch with you to explain the activation procedure and settle the contractual details. At the end of this procedure, your Financial Institution Interface product will be activated for your live application (in the Beta environment) and you will receive the Isabel Secure Signing card for your Isabel 6 Beta subscription. You will also receive your Client ID and Client Secret, which are mandatory attributes in all Isabel API Hub API calls to the Financial Institution Interface product in the Beta environment.

Once the product is activated, it is time to generate the certificates that will secure your communications with the Isabel API Hub API in the Beta environment. You will need one certificate to establish an encrypted communication channel with Isabel API Hub (TLS with mutual authentication) and, in the case of Financial Institution Interface, you will need a signature certificate to [sign your requests](/fundamentals/security#http-signature) to Ibanity. For the Beta environment, both certificates are generated exactly in the same way. However, your signature certificate must first be approved and configured in our back-end system before you can start using it. Our commitment to you is to complete the approval process within five Belgian business days. You will be notified automatically in due time. Please refer to our [security section](/fundamentals/security) for additional details.

## Production environment {#production}

Following the successful completion of your tests in the Beta environment, from your team space, create a new live application and click to view it. You should end up on the overview tab for the application. To continue, click to request access to the Financial Institution Interface product and select the `Production` environment this time.

As for Beta, our staff will promptly get in touch with you to explain the activation procedure and settle the contractual details. You will again need to generate the certificate that you will use to establish an encrypted communication channel with Isabel API Hub (TLS with mutual authentication), and you will also need a new signature certificate to [sign your requests](/fundamentals/security#http-signature) to Ibanity. Please refer to our [security section](/fundamentals/security) for additional details and confirm the FI Interface signature-certificate requirements with your onboarding contact. Note that for production as well, your signature certificate must first be approved and configured in our back-end system before you can start using it. For production we take the same commitment as for beta, your certificate will be approved within five Belgian business days.

Remember that these production credentials provide you access to real financial data, please create and store them with great care and according to industry security standards.

## You are all set! {#all-set}

To prevent losing access, we recommend that more than one user has access to your live team in the developer portal, and that all users securely store their second factor recovery codes.
