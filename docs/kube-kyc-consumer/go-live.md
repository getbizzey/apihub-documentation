---
title: "Kube KYC Consumer Go Live"
sidebar_label: "Go Live"
---

## Activation checklist

- [ ] Obtain Integration access and a known test enterprise.
- [ ] Validate grants, domain retrieval, portfolio pagination and evidence downloads.
- [ ] Create a separate Production application and configure its credentials.

Complete the shared [production readiness checks](/fundamentals/go-live#4-verify-launch-readiness) as well as the procedure below.


Once your sandbox integration and tests are completed, the next step is to gain access to the live Isabel API Hub environment.

When you are ready, make sure you have followed the steps in the [Fundamentals Go Live guide](/fundamentals/go-live) to create a team with a live application, and request access to Kube KYC Consumer. We advise you to first test your solution against the Integration environment. The Integration environment is linked to a test version of the Kube KYC. You will be asked the preferred contract setup and the information needed to be able to connect to Kube KYC. Our staff will quickly get in touch with you to go through the commercial onboarding and setup.

Once the product is activated, it is time to generate the certificates that will secure your communications with the Isabel API Hub API in the Integration environment. You will need one certificate to establish an encrypted communication channel with Isabel API Hub (TLS with mutual authentication). Please refer to our [security section](/fundamentals/security) for additional details.

To configure your security parameters, go to your application overview tab and click to view the Kube KYC product. Just as you did for your sandbox application, record your OAuth credentials.

Once the tests in Integration are completed, from your team space, create a new live application and click to view it. You should end up on the overview tab for the application. To continue, click to request access to the **Kube KYC** product and select the `Production` environment this time. As for Integration, our staff will promptly get in touch with you to explain the activation procedure. You will again need to generate the certificate that you will use to establish an encrypted communication channel with Isabel API Hub (TLS with mutual authentication). Now, you can start consuming Kube’s KYC data via the production API endpoints.

As you can see, switching your application over to the live Isabel API Hub environments is as easy as updating your certificates. All the Kube KYC API endpoints will work the same way as in the sandbox.

To prevent losing access, we recommend that more than one user has access to your live team in the developer portal, and that all users securely store their second factor recovery codes.

You are ready to go live!
