---
title: "XS2A Go Live"
sidebar_label: "Go Live"
---

## Activation checklist

- [ ] Confirm applicable licensing and contractual requirements.
- [ ] Arrange QWAC/QSealC issuance and bank registrations.
- [ ] Install separate TLS and signing credentials.
- [ ] Validate customer authorization and supported bank capabilities.

Complete the shared [production readiness checks](/fundamentals/go-live#4-verify-launch-readiness) as well as the procedure below.


## Procedure

Once your sandbox integration and tests are completed, the next step is to gain access to the XS2A live environment.

### Legal requirements

There are some legal requirements to access XS2A in the live environment, including authorization by your national competent authority as a PISP/AISP under PSD2. [Read more](/xs2a/faq#do-i-need-a-licence-to-operate-with-xs2a).

You will also be requested to sign our subscription application form (SAF), which will confirm your subscription to the service and your acceptance of the service’s terms and conditions. Please [contact our sales team](mailto:sales@isabel.eu) for that purpose.

### Technical requirements

Once you have fulfilled the legal requirements listed above, you can proceed with your technical integration with XS2A. Switching your application over to the live Isabel API Hub environment is as easy as updating your certificate credentials. All of the XS2A API endpoints will work the same way as in the sandbox, but now with real live financial institution data.

Make sure you’ve followed the steps in the [Fundamentals Go Live guide](/fundamentals/go-live) to create a team with a live application and request access to XS2A. Our team will then activate the XS2A product for your application.

### Certificates

#### Overview {#certificates-overview}

Here is an overview of the target setup to secure the communications between your application and the banks through Isabel API Hub. The detailed requirements are provided below.

![Diagram of XS2A Certificates flow](/img/docs/xs2a_certificates_schema.svg)

#### Securing the communication between your application and Isabel API Hub {#securing-communication}

Once the XS2A product is activated, it is time to generate the certificates that will secure your communications with the Isabel API Hub. You will need one certificate to establish an encrypted communication channel with Isabel API Hub(TLS with mutual authentication) and, in the case of XS2A, you will need a signature certificate to [sign your requests](/fundamentals/security#http-signature) to Isabel API Hub. Please refer to our [security section](/fundamentals/security) for additional details. Note that both certificates are generated exactly in the same way for XS2A.

#### Securing the communication between Isabel API Hub and the banks {#securing-communication-bank}

We also need to secure the communication between Isabel API Hub and the banks. For that purpose, you must procure EIDAS compliant qualified certificates in the context of PSD2, called QSealC and QWAC. Once you have obtained your license from your national competent authority, you can order your QSealC and QWAC from a Qualified Trust Service Provider (QTSP) in the EU. You can select your QTSP of choice via [this website](https://webgate.ec.europa.eu/tl-browser/#/).

These qualified certificates are used by Isabel API Hub to securely connect to the banks on your behalf. Practically, this entails the generation, by the Isabel API Hub team, of the necessary private keys and the related CSRs (containing the public keys and your PSD2 information) on the Isabel API Hub production infrastructure. Here is the procedure:

1.  Select your QTSP of choice, for example by checking the link provided above.
2.  From the QTSP, procure the necessary technical instructions to generate the CSRs for your QSealC and QWAC.
3.  Send these instructions to [Isabel API Hub Support](mailto:api.hub@isabel.eu)
4.  We generate the private keys and the related CSRs on our production environment.
5.  We send you the CSRs by email. In most cases, your legal representative will have to digitally sign these CSRs before you can send them back to your QTSP.
6.  Your QTSP generates your QSealC and QWAC and send them back to you.
7.  You send us your QSealC and QWAC by email.

Note that:

- The QWAC and QSealC will only be used by Isabel API Hub, never by yourself directly.
- Your QWAC will only be used as a client certificate. However, since it is a qualified web certificate, you must choose a Fully Qualified Domain Name (FQDN) that will be used as its Common Name (CN). We advise you to use a name like `qwac.ibanity.yourcompanydomain.com`, to make it explicit that this QWAC is meant to be used by Isabel API Hub. You should not use the same domain name to host a website. Your QTSP will ask you to set a TXT DNS record during the validation process, to prove you own the domain.

### Registration with the banks {#registration}

As soon as we receive your QWAC and QSealC, we configure them on your live application, and we kick off the registration processes with the relevant banks. Sometimes this registration process is automatic, sometimes it requires us to complete registration on their developer portal or a more advanced onboarding process. To complete these registration procedures, we need the following information from you:

- Your public app name, as it will be displayed to your PSU during the authorization process
- A short public description of your app
- The link to your public website
- The URL to your terms and conditions
- The URL to your privacy notice
- The XS2A features you want to use: Account Information only or Account Information and Payment Initiation
- Your logo in SVG format (displayed by some banks during the authorization process)
- If you decide to use our [TPP Managed Authorization Flow](/xs2a/workflows/access-to-accounts), the list of redirect URIs that you will use (in your production and acceptance application, with real connection to the banks).
- The prioritized list of banks to which you want to connect.

### You are ready to go live! {#ready}

Your customers can now start linking their accounts with your application .
