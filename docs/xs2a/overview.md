---
title: "XS2A Overview"
sidebar_label: "Overview"
sidebar_position: 1
---

## Setting the Scene {#scene}

XS2A is an API aggregator in the open-banking ecosystem - an API on top of many different APIs, with the objective of providing developers with a single point of interaction.

As you may know, no two open-banking APIs are built the same and no two financial institutions are similar. The European market is already fragmented, even at this early stage of PSD2 implementation.

As a developer, you should consider the complexity of dealing with dozens of variations in API granularity, authentication models, pagination models (in lists of account transactions for instance), use of HTTP verbs and status codes, error handling (not always clear and straightforward), developer onboarding process…

The ambition of XS2A is to abstract that complexity and reduce integration efforts to one clean and standardized API, providing the best development tools on the financial market.

![Isabel API Hub diagram](/img/docs/api.svg)

## Services {#products}

### Account Information Services {#product-ais}

You can use XS2A as a gateway to collect the transaction history and account details of your customers from their many financial institutions. This data can enable for example the personal financial management feature of your application.

An important element here is that you need your customers’ explicit consent to start accessing their data through XS2A.

As a first step in the data collection process, your customers are requested to authenticate to their financial institutions and authorize access to the accounts of their choice. This creates technical access tokens that are delivered to XS2A by the financial institutions. XS2A keeps these access tokens, safe and encrypted, and uses them to respond to your data collection requests.

![Diagram of XS2A connecting your application to the financial institutions of your consenting customers](/img/docs/account-access.svg)

XS2A always knows which access tokens are valid for which accounts with which financial institutions. When their access tokens expire, your customers will need to reauthorize your access to their accounts with their financial institutions.

For a more detailed description of our account information services, please refer to the [workflow documentation](/xs2a/workflows/access-to-accounts).

### Payment Initiation Services {#product-pi}

You can use XS2A as a gateway to initiate single (one-off or periodic) and bulk payments from the accounts of your customers. A precondition is that the concerned financial institution supports the type of payment you want to initiate through its PSD2 interface. You can verify that condition upfront by checking the value of the `paymentsEnabled`, `periodicPaymentsEnabled` and `bulkPaymentsEnabled` parameters for this [financial institution](/xs2a/api/get-financial-institution) in our API.

In our simple example below, your customer wants to transfer funds to a payee to pay a bill. You will need your customer’s explicit consent in order to initiate this payment on their behalf. You can then send your single (one-off or periodic) or bulk payment initiation request to XS2A, which automatically takes care of the interactions with the financial institutions.

![Diagram of XS2A connecting your application to initiate payments from the financial institutions of your consenting customers](/img/docs/payments.svg)

As a first step in the payment process, your customers are requested to authenticate to their financial institution to authorize and sign the single (one-off or periodic) or bulk payment. Following authorization, you will receive a response message from XS2A indicating that the financial institution is processing your payment initiation request. You can poll XS2A on regular basis to stay informed about the single (one-off or periodic) or bulk payment’s status.

For a more detailed description of our payment initiation services, please refer to the [workflow documentation](/xs2a/workflows/payments).

## Development Resources {#assets}

Isabel API Hub offers a series of assets that you can leverage while developing your application. To benefit from these services, you just need to create an account on our [developer portal](https://developer.isabel.eu) and provide us with basic information about your application.

Isabel API Hub development assets:

- [Developer portal](https://developer.isabel.eu)
- Configuration API
- Open-banking API
- Multi-banking sandbox
- [Comprehensive documentation](/)
- [Service Desk](/support/service-desk)
- [Open-source client libraries](https://github.com/ibanity)

### Overview of Isabel API Hub’s Development Assets {#overview}

The next drawing depicts Isabel API Hub’s primary assets as they are used in the development of your multi-banking application.

1.  Your application’s testers and customers are the data consumers. They use your application to initiate payments or retrieve their account information.
2.  Financial institutions are the source of the account data, either in real life or in the sandbox. There is no difference in terms of coding your application, [the syntax of your requests](/xs2a/api/xs2a) is the same in both cases so you can easily move your application from sandbox to production when it is ready.
3.  The credentials used by your application to authenticate to Isabel API Hub will determine whether you connect to real financial institutions or those in your sandbox.
4.  You can manage your Isabel API Hub sandbox data (financial institutions, users, accounts and transactions) through the [developer portal](https://developer.isabel.eu) and/or by leveraging our dedicated [configuration API](/xs2a/api/xs2a).

![Diagram of Isabel API Hub developer assets from data consumers, through the aggregation layer, to the data sources](/img/docs/assets-D-oozEAf.svg)

### Jargon Buster {#jargon}

- **TPP bespoke software to manage your sandbox**: Software you may develop that integrates the Isabel API Hub configuration API

- **TPP multi-banking test application**: Your application running locally or in your testing environment, connecting to Isabel API Hub with a sandbox certificate.

- **Isabel API Hub sandbox application**: An object that contains the characteristics of your multi-banking test application in Isabel API Hub(name, team id, certificates…). You can create sandbox applications for free through the Isabel API Hub developer portal.

- **TPP multi-banking live application**: The production version of your application that connects to Isabel API Hub with a live certificate.

- **Isabel API Hub live application**: An object that contains the characteristics of your multi-banking live application in Isabel API Hub(name, team id, certificates…).

- **Isabel API Hub configuration API**: The interface you use to configure your personalized test data sources in the sandbox. [See docs](/xs2a/api/xs2a).

- **XS2A API**: The interface you use to collect account information or initiate payments. It is the same interface for addressing both sandbox and live data sources. [See docs](/xs2a/api/xs2a).

- **Isabel API Hub developer portal**: Console to view and administrate your Isabel API Hub resources, including your personalized test data sources in the sandbox. [Sign in](https://developer.isabel.eu/sign-in).

- **Sandbox**: Your virtual space dedicated to testing, which simulates the behavior of a live financial institution (e.g. our sandbox has its own authorization portal) and hosts your personalized test data sources (financial institutions, users, payment accounts and transactions). It also stores the account information access requests (and resulting authorizations) and the payment initiation requests that you create during your tests.

- **Financial institution**: Data source for XS2A. Within the context of PSD2, the financial institution is the ASPSP (for example the bank). A financial institution contains the following data entities in XS2A: users, payment accounts and transactions.

- **User**: The client of a financial institution with one or several payment accounts. Users have personalized security credentials (e.g. card reader, card, login, password, pin code…) that they can use to authenticate (or sign) with their financial institutions during the SCA step of an authorization process. The user is also your own customer.

- **Account**: Serviced by a financial institution and held by a user. In order to deliver your services, you will access the payment accounts of your customers with their explicit consent, following the completion of an authorization process that includes the SCA.

- **Transaction**: Linked to an account. You can retrieve the transaction history of an account with the explicit consent of your customer, following the completion of an authorization process that includes the SCA.

### Test Data Creation {#test-data}

When you create your own test data sources in your sandbox, you are managing a fake financial institution in a fake financial system that is hosted by Isabel API Hub. It may be helpful to imagine that you are working as a development engineer in the fake financial institution and that you are preparing a test database of users and accounts to use in developing a new application (your multi-banking test application).

Because your test application uses sandbox credentials, the API calls it makes will be redirected by Isabel API Hub to your fake financial institution and test data.

You can create fake financial institutions in two different ways: via the [developer portal](https://developer.isabel.eu) or via the [Isabel API Hub configuration API](/xs2a/api/xs2a). In all your fake financial institutions, you can create users, accounts and transactions to interact with in your test application.

In the sandbox environment:

- ­A **user** is personified by your tester with fake credentials created in the sandbox (e.g. login, password, challenge…). You can create test users in your sandbox either through the Isabel API Hub[developer portal](https://developer.isabel.eu) or through the [Isabel API Hub configuration API](/xs2a/api/xs2a). To make your life easier, Isabel API Hub automatically links each user you create with every financial institution in your sandbox. The same security credentials will work for any financial institution during the SCA step of a sandbox use case. Of course, you can create and use several test users.
- ­You can create test **accounts** and **transactions** for your users either through the [developer portal](https://developer.isabel.eu) or through the [configuration API](/xs2a/api/xs2a). If you choose the ‘seed’ option in the developer portal, Isabel API Hub automatically creates five accounts for the user in each financial institution in your sandbox and fills each account with five transactions. Using this method, you can start testing your application very quickly, as you immediately have a pool of accounts and transactions at your disposal, all ready to be accessed through your connected multi-banking application. To prepare test cases that require specific values for the financial institution account and transaction data attributes, you may want to use the configuration API option.

## Integration path

Start with the [sandbox quickstart](/xs2a/getting-started), implement the workflows relevant to your application, then complete [go-live activation](/xs2a/go-live). Use the [authentication overview](/fundamentals/authentication) for credential differences and [testing checklist](/fundamentals/testing) to validate recovery scenarios.
