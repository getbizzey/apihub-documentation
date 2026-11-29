---
title: "XS2A FAQ"
sidebar_label: "FAQ"
---

## What is PSD2 XS2A?

As you may know, the [PSD2 regulation](https://ec.europa.eu/info/law/payment-services-psd-2-directive-eu-2015-2366_en) formalizes and regulates a number of payment services (namely Payment Initiation Services (PIS) and Account Information Services (AIS)), provided by third party payment service providers (TPPs) to banks’ customers.

One of the reasons put forward by the European Commission for regulating these existing services is customer protection. In the sense that PIS and AIS used to be provided by the TPPs sometimes in an unsecured way (no strong customer authentication, sharing of customers’ credentials with unregulated actors).

Another important reason highlighted by the European Commission to incorporate PIS and AIS within the scope of PSD2 is that it allows TPPs across Europe to compete on a level playing field and that it should foster innovation.

PSD2 contains requirements for the banks (ASPSPs) to make their customers’ account information available to TPPs under certain conditions, allowing the TPPs to continue (or start) providing their PIS and AIS. These requirements are usually referred to as the Access to Accounts part (XS2A) of the PSD2.

In short, the TPPs should access bank accounts:

- Through secured and dedicated interfaces (mostly APIs), built and offered to the TPPs by the ASPSPs.
- With the explicit consent of the payment service users (PSUs).
- In accordance with [EBA’s regulatory technical standards](https://www.eba.europa.eu/regulation-and-policy/payment-services-and-electronic-money/regulatory-technical-standards-on-strong-customer-authentication-and-secure-communication-under-psd2).
- By identifying themselves based on a qualified certificate delivered by a trusted provider (QTSP), following the completion of a [licensing process](/xs2a/faq#do-i-need-a-licence-to-operate-with-xs2a) with a competent authority).

## Do I need a licence to operate with XS2A?

Yes.

XS2A is a technical service provider and we leverage your own license and qualified certificates to access the bank accounts of your customers on your behalf. You obtain this license from a national competent authority (NCA) in the EU.

The authorization process for Belgium is described [on the website of the National Bank of Belgium](https://www.nbb.be/en/financial-oversight/prudential-supervision/areas-responsibility/payment-institutions-and-electroni-1) (see “Application Guide for Belgian payment institutions and institutions for electronic money”).

If you want, as a Belgian payment institution, to offer your services in other EEA countries (i.e. access the banks in these other EEA countries), you must submit an ad hoc request, in accordance with the passporting procedure described in the aforementioned application guide. If you are not a Belgian payment institution, check the procedure with your NCA (it should be very similar to the Belgian one).

Note that to be able to offer your services in UK, you also need to register with UK’s Open Banking Directory by following the procedure described [on their website](https://www.openbanking.org.uk/providers/third-party-providers/).

**Remark**: Neo-banks are regulated in specific countries. For example, N26 is supervised by the German regulator and Revolut by the FCA in UK.

## What is XS2A pricing model?

For the account information service, we have a standard fee per account, which decreases gradually with the number of accounts. For the payment initiation service, a volume-based transaction fee is calculated.

Please [contact us](https://apihub.isabel.eu/contact) to receive an offer tailored to your business.

## What is the scope of XS2A?

Our API allows you to access the payment accounts of your customers to provide them with account information and payment initiation services. Our API fully implements the XS2A requirements of PSD2 and it is aligned with EBA’s regulatory technical standards.

In order to test all functionalities of XS2A in your sandbox, you need no specific license, nor do you have to demonstrate that an authorization process is ongoing.

Nevertheless, to use XS2A in live conditions (real connectivity with ASPSPs), you shall be authorized as a payment institution by your competent authority (MSCA) and present the necessary evidence to Isabel API Hub in due time (e.g., EIDAS certificate delivered by a QTSP). Your license should cover the provision of at least one of the payment services referred to in points 7 (Payment Initiation Services) and 8 (Account Information Services) of annex I to PSD2. Otherwise, we will not promote your application to the live environment:

You can refer to [our legal requirements documentation page](/xs2a/go-live#legal-requirements) for additional information.

## How does XS2A securely communicate with my financial institutions?

With XS2A, your application is never directly connected to the ASPSPs. We create a developer account on the developer portal of each ASPSPs on your behalf, and we secure the communications with the ASPSPs with your own certificates (QWAC & QsealC delivered by a QTSP following your licensing process).

For additional information please refer to [our go-live documentation page](/xs2a/go-live).

## Which financial institutions can I access through XS2A?

Please refer to [our reach page](https://apihub.isabel.eu/products/ibanity-xs2a/reach).

We are continuously working on adding new financial institution connectors to our portfolio.

At run time, your application can fetch the list of financial institutions connected to XS2A and their details via [our financial institutions endpoint](/xs2a/api/list-financial-institutions).

## My favorite financial institution is not yet available through XS2A. What can I do?

Under certain conditions, we can create new connectors on demand if this demand is popular across our customers. However, it is likely that your favorite financial institution is already on our roadmap. The pace at which XS2A extends its reach is obviously highly dependent on the availability of the API interfaces of the EU financial institutions.

For more information, please get in touch with our [Service Desk](/support/service-desk).

Please also refer to [our reach page](https://apihub.isabel.eu/products/ibanity-xs2a/reach) for our list of financial institutions.

## Does XS2A expose a specific PSD2 XS2A API standard (Berlin Group, STET…)?

XS2A exposes its own standard, homogenizing the numerous types of open banking interfaces offered by EU financial institutions.

## Which types of payment are supported by XS2A?

XS2A currently supports SEPA Credit Transfers (SCT). In the future, we will add other types of payments such as Instant payments, standing orders, bulk payments, True International Payments and domestic payments (non-SEPA). This roadmap will be dependent on the capabilities of the financial institutions to offer these types of payment through their open banking interface.

## Which SCA methods are supported by XS2A?

XS2A ambitions supporting all the SCA methods exposed by the financial institutions (redirected, embedded and decoupled). The redirection model is however still the most popular model among EU financial institutions.

In the basic redirection scenario, XS2A provides you with a link in the ASPSP domain to which the PSU can be redirected for authentication and authorization purposes ([see our accounts information service documentation](/xs2a/workflows/access-to-accounts) for additional information). In this case, XS2A and your application are only informed of the outcome of the process, without any control on the customer journey.

XS2A also has an Authorization Portal, which is a white-labelled front-end for you to cope with financial institutions’ authorization servers that only implement the embedded authorization model. This Authorization Portal allows you to save the cost of developing the necessary screens and logic for managing such interfaces, as you can simply redirect your PSUs to the portal.

## Do you support SCA exemptions?

With respect to the SCA exemptions for the account information service, we see that most ASPSPs are willing to implement the exemption on payment account information as described in Article 10 of [EBA’s Regulatory Technical Standards](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32018R0389) . This operating model is fully supported in XS2A.

For what concerns the SCA exemptions related to the payment initiation service, we see that they are currently not supported by the ASPSPs. We will support them in XS2A when available.

## Which accounts do I have access to, as a regulated TPP under PSD2?

PSD2 refers to ‘online payment accounts’ when setting out the XS2A requirements in articles 65, 66 and 67 (you can refer to the [PSD2 text](https://eur-lex.europa.eu/legal-content/EN/TXT/?qid=1505119353634&uri=CELEX:32015L2366) if necessary).

It is reasonable to think that all sort of checking accounts (including business accounts) fall into that category, if they are covered by an e-banking/mobile banking subscription with an ASPSP (i.e. they are accessible online). Other kind of accounts like credit cards are more subject to interpretation whether they are in the PSD2 scope or not. Savings and Securities accounts are not in scope of the PSD2 regulation so the financial institutions are not obliged to offer them to TPPs.

## What should I do when my customers withdraw their consent?

If the customer has stopped the business relationship with you, we invite you to delete the account information that you have collected to date for this customer, via [our delete customer endpoint](/xs2a/api/delete-customer).

It is also possible to remove the customer data only for a specific bank account via [our delete account endpoint](/xs2a/api/delete-account).

## How does XS2A manage changes in the PSD2 interface of financial institutions?

Except in case of emergency, [EBA’s Regulatory Technical Standards](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32018R0389) mandates financial institutions to make available any change to their interface’s technical specifications not less than 3 months before the change is implemented.

All financial institutions connected to XS2A are therefore carefully monitored by our staff on a day-to-day basis, in order to detect any modification in due time. XS2A abstracts those modifications and takes care of any data mapping or flow mapping necessary, making it seamless and friction-less for you.

It is a particular spearhead of XS2A aggregation service, to guarantee a single unified XS2A API interface towards the TPPs. All relevant enhancements in the financial institutions’ APIs will be added on XS2A’s implementation roadmap.

## How does XS2A, as an API Aggregator, manage consents and authorizations?

Please refer to the following article in Isabel API Hub’s blog: [Consents and Authorizations In API Aggregators](https://campaigns.ibanity.com/consents-authorizations-in-api-aggregators).

## Can I customize my test data in the sandbox?

Yes. Please refer to [our test data documentation page](/xs2a/overview#test-data) for additional details.
