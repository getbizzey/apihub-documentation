---
title: "Isabel Connect FAQ"
sidebar_label: "FAQ"
---

## Which third-party CA are recognized by Isabel to deliver non-qualified certificates?

We currently recognize the following third-party Certification Authorities.

1.  **Globalsign**

- You can [purchase a PersonalSign3 Pro certificate](https://shop.globalsign.com/nl-nl/belgische-overheidsdiensten).
- You can [find more information about the PersonalSign3 Pro certificate](https://support.globalsign.com/personal-sign-email/personalsign-3-pro-faqs).

## Where can I purchase a qualified certificate for electronic seal?

You can obtain this qualified certificate at any Qualified Trust Service Provider (QTSP).

A QTSP provides qualified trust services (e.g., delivering certificates for electronic seals) that meet the requirements of the [eIDAS European regulation](https://eur-lex.europa.eu/eli/reg/2014/910/oj). It is a Trust Service Provider that is granted the qualified status by a supervisory body.

You can find the list of Belgian QTSPs on the [Connecting Europe Facility website of the European Commission](https://webgate.ec.europa.eu/tl-browser/#/tl/BE). Look for one that has the label “QCert for ESeal”.

## Can I reuse my third-party CA signature certificate in several applications?

As explained [in our go-live guide](/isabel-connect/go-live), we may ask you to obtain a signature certificate from a third-party certification authority (CA) when you request access to production.

Buying a signature certificate from a third-party CA has a cost for your organization. Therefore, it is fair to consider reusing the same certificate in the different applications for which we require such certificate.

The rule of thumb is that the applications using the same third-party CA certificate must belong to the same legal entity and subsidiary. This is a consequence of the fact that a third-party CA certificate must be issued in the name of the legal entity that owns the Isabel connect integration (see our [go-live guide](/isabel-connect/go-live)\]). In other words, if two applications are owned by different legal entities or subsidiaries, they cannot use the same signature certificate.

Note that when we configure a third-party CA certificate in our system for your applications, we always verify that the organization name and the organizational unit specified in the certificate are accurate.

## What is Isabel Connect?

Isabel Connect extends cloud-based ERP, accounting and business applications with the rich multi-banking features of Isabel 6. Isabel Connect currently supports the four following features:

- Initiating payment files in the business application and uploading them in Isabel 6.
- Automatically importing statement files (CODA) with rich account information.
- Consulting account balances and monitor cash positions in the ERP.
- Query movements on a selected account, setting a specific time frame.

## Which features are expected to be available in the future?

Use the [payment notification list](/isabel-connect/api/list-payment-notifications) and [payment status endpoint](/isabel-connect/api/get-payment-status) to follow available payment status reports. Your customer still signs uploaded payment files in Isabel 6. Contact the [Service Desk](/support/service-desk) for availability questions about additional capabilities.

## Which financial institutions can be accessed through Isabel Connect?

Isabel Connect allows access to [all the financial institutions currently covered by Isabel 6](https://isabel.multibanking.eu/en/partners/).

## What is needed in order to go live with Isabel Connect as an end customer?

End customers will need:

- An Isabel 6 license for their organization
- The Isabel Connect option on Isabel 6
- A cloud-based ERP or accounting with the Isabel Connect interface

## As an Isabel Partner, what do I need to do to prepare my business application for Isabel Connect?

Register [on the Developer Portal](https://developer.isabel.eu/sign-up) and follow the instructions in [Isabel Connect getting started guide](/isabel-connect/getting-started).

## What is the pricing model of Isabel Connect?

For using the Isabel Connect module, your customers will pay a fixed monthly fee, plus a variable cost depending on the number of bank accounts and transaction volume.

For more information on Isabel Connect, please [contact Isabel](https://www.isabel.eu/en/contact).

## As of version 2 how will my users give consent to Isabel during the user linking?

In the first step of the [user linking process](/isabel-connect/workflows/user-linking), your software redirects the user to Isabel. Isabel must then authenticate your user by means of their Isabel 6 smartcard. Note that if your user was already authenticated in Isabel 6, there is no need to re-authenticate, except if your user was authenticated with “itsme”. The “itsme” authentication method is indeed not yet supported by the user linking.

Once authenticated, your user must subscribe to the Isabel Connect module by signing with their Isabel 6 smartcard (unless there is already an active subscription to this module):

![Image of Isabel Connect ordering module step A](/img/docs/isabel_connect_module_ordering_A.png)

![Image of Isabel Connect ordering module step B](/img/docs/isabel_connect_module_ordering_B.png)

The user then gives consent to Isabel 6 to authorize the sharing of his available bank account data with your software, and to authorize your software to create payments in his name in the Isabel 6 environment:

![Image of Isabel Connect consent to share data](/img/docs/isabel_connect_consent_to_share.png)

At the end of the process, the user is redirected to your software.

***Remark***: Through the user linking application screen in Isabel 6, the user can view that your software has been correctly connected with his corresponding Isabel 6 user:

![Image of Isabel Connect linked applications](/img/docs/isabel_connect_linked_applications.png)

## As of version 2 how will my users withdraw consent and unlink my software?

Your user can withdraw consent through the user linking application in Isabel 6. This application provides an overview of the software previously linked by the user during the [user linking process](/isabel-connect/workflows/user-linking):

![Image of Isabel Connect unlink application](/img/docs/isabel_connect_unlink_application.png)

By clicking the “Unlink” button, your user is presented with a confirmation pop-up:

![Image of Isabel Connect confirmation pop-up](/img/docs/isabel_connect_unlink_confirmation_popup.png)

Upon confirmation, your user must unsubscribe them from the Isabel Connect module, by signing with their Isabel 6 smartcard. Note that this step is only applicable if your user has no other software linked to their Isabel 6 account.

![Image of Isabel Connect module suppression](/img/docs/isabel_connect_module_unsubscribe.png)

The process ends after the signature when Isabel 6 confirms the unlinking of your software:

![Image of Isabel Connect unlinking success](/img/docs/isabel_connect_unlink_success.png)
