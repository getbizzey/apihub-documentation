---
title: "Ponto Connect Overview"
sidebar_label: "Overview"
sidebar_position: 1
---

## Setting the scene {#scene}

As a third-party software developer, you can leverage Ponto Connect to help your customers become more efficient, by allowing them to better integrate Ponto’s account information and payment initiation flows in their business processes.

Ponto Connect provides a secure and easy-to-use API to partners (such as ERP systems, accounting packages, cash management systems) to allow [Ponto](https://myponto.com) customers (i.e., organizations) to access financial data and initiate payments directly from their favorite third-party software (your software).

![Diagram of Ponto Connect connecting your application to the financial data of your customer](/img/docs/ponto_connect_setting_the_scene_1.svg)

The most popular use cases supported by Ponto Connect are depicted below:

1.  Through Ponto Connect, you enable your customer to process, in your software, their own financial data.

    A. Your customer authenticates with the bank to link their bank account to their organization in Ponto

    B. Your customer links your software to their organization in Ponto

![Diagram of Ponto Connect connecting your application to the financial data of the organizations represented by your customer](/img/docs/ponto_connect_setting_the_scene_2-DEglYG-u.svg)

1.  Through Ponto Connect, you enable your customer to process, in your software, the financial data of organizations they represent, if your customer has received the required mandate in Ponto ([read more about Ponto representatives](https://documentation.myponto.com/en/general/representing)).

    A. The represented organization authenticates with the bank to link their bank account to their organization in Ponto

    B. The represented organization gives mandate to your customer in Ponto to access their financial data on their behalf

    C. Your customer links your software to the represented organization in Ponto

![Diagram of Ponto Connect connecting your application to the financial data of the organizations represented by your customer](/img/docs/ponto_connect_setting_the_scene_3.svg)

## Services

### Account Information

Ponto Connect allows you to collect your customer’s account information from Ponto, for the accounts that have been authorized by your customer in the Ponto domain. You can retrieve the list of the authorized accounts and their corresponding financial institutions, the details of a specific account, the account balances and the transactions history.

For a more detailed description of the account information services of Ponto Connect, please refer to the [workflow documentation](/ponto-connect/workflows/account-information).

### Payment Initiation

Ponto Connect allows you to create single and bulk payments in Ponto for your customer, for the accounts that have been authorized by the customer in the Ponto domain. The precondition is that you have been granted the optional ‘pi’ scope at the time you initiated the [access authorization flow](/ponto-connect/workflows/access-authorization). Another condition is that the concerned bank supports payment initiation and/or bulk payment initiation through its PSD2 interface. You can verify that condition upfront by checking the value of the `paymentsEnabled` and `bulkPaymentsEnabled` parameters for this [financial institution](/ponto-connect/api/ponto-connect) in our API.

Your customer must sign each single and bulk payment with the relevant bank directly from Ponto to complete the payment initiation flow. Note that payment signature will only be enabled in Ponto after your customer has requested payments in their Ponto dashboard and, except for the sandbox, Isabel has verified the details of your customer’s organization with official sources. You can also let your customer request payments directly from your software, by using our [Payment Activation Request](/ponto-connect/api/payment-activation-request) endpoint (please refer to our [workflow documentation](/ponto-connect/workflows/payment-activation) for the details). Note that when your customer requests payments, they must provide details about the organization’s legal representatives and beneficial owners.

To know if your customer already requested payments in Ponto, you must use our [User Info endpoint](/ponto-connect/api/get-user-info) and check the value of the `paymentsActivationRequested` attribute. To know if your customer’s details have already been verified by Isabel and if the payment service has already been activated, you must use our [User Info endpoint](/ponto-connect/api/get-user-info) and check the value of the `paymentsActivated` attribute.

For a more detailed description of the payment initiation services of Ponto Connect, please refer to the [workflow documentation](/ponto-connect/workflows/payment-initiation). We also invite you to carefully check the payment attribute requirements set out in our [API reference](/ponto-connect/api/create-payment), for single and bulk payments.

## Development Resources

Our main objective at Isabel API Hub is to facilitate your implementation of our products, like Ponto Connect. For that purpose, we offer a series of assets that you can leverage to speed up the development of your application.

### Comprehensive documentation

On our [documentation website](/), we guide you step by step and deliver advice to help you otpimize your product implementation.

### Dev portal

Create an account on our [Developer portal](https://developer.isabel.eu) to administrate the technical aspects of your integration with our API. You can test Ponto Connect thoroughly in your personalized sandbox, before going live with your application.

### Sandbox

Your sandbox is the environment where you can test your application and experiment in an ongoing way without impacting your operations. It is your virtual space dedicated to testing, which simulates the behavior of a live environment. Your sandbox will accompany you during the entire development life cycle, even after the go live when you want to add functionalities to your software.

The next drawing helps you understand how you can leverage your sandbox to experiment with your software before going live with Ponto connect and accessing the financial data of your customers.

![Diagram of Ponto Connect sandbox in context](/img/docs/ponto_connect_sandbox.svg)

In the above drawing:

- **Partner’s software to manage sandbox data** is software you may develop that integrates the Ponto Connect [sandbox configuration API](/ponto-connect/api/financial-institution-account) .
- **Ponto Connect sandbox configuration API** is the interface you use to [configure](/ponto-connect/api/financial-institution-account) your personalized test data in the sandbox.
- **Partner’s test software** is your application running locally or in your testing environment, connecting to Isabel API Hub with a sandbox certificate.
- **Partner’s live software** is the production version of your application that connects to Isabel API Hub with a live certificate.
- **Ponto Connect API** is [the interface you use](/ponto-connect/api/ponto-connect) to collect account information or initiate payments. It is the same interface for addressing both sandbox and live data sources.
- **Isabel API Hub developer portal** is [the console you use](https://developer.isabel.eu/sign-in) to view and administrate your Isabel API Hub resources.
- **Isabel API Hub sandbox/live application** is an object that contains the characteristics of your test/live application in Isabel API Hub(name, team id, certificates…).
- **Financial institution** is a data source for Ponto Connect.
- **Your customer** is the client of a financial institution and has one or several bank accounts. Your customer has personalized security credentials (e.g., card reader, card, login, password, pin code…) to authenticate with the financial institution and authorize access to their bank accounts.

1.  Your testing journey starts with the creation of a sandbox application in your personal space or in your team, in your Isabel API Hub developer portal (read more in our [getting started guide](/ponto-connect/getting-started#introduction)).

2.  Financial institutions are the source of the account data, either in real life or in the sandbox. The credentials used by your application to authenticate with Isabel API Hub will determine whether your application connects to real financial institutions or fake ones in the sandbox. With sandbox credentials, you can retrieve the list of fake financial institutions through our API. The sandbox of an organization is pre-provisioned with fake bank accounts linked to our fake financial institutions. Each bank account contains randomly created fake transactions.

3.  With sandbox credentials, you can retrieve the list of the pre-provisioned fake [accounts](/ponto-connect/api/list-financial-institution-accounts) and [transactions](/ponto-connect/api/list-financial-institution-transactions) for an organization. It will be useful for defining your test scenarios for example. You can also [create](/ponto-connect/api/create-financial-institution-transaction) and [update](/ponto-connect/api/update-financial-institution-transaction) transactions in the organization’s sandbox to test many use cases (it is not possible to delete transactions).

4.  Your application’s testers and customers are data consumers who complete the [access authorization process](/ponto-connect/workflows/access-authorization) in the sandbox or in the live environment on behalf of an organization. They create sandbox or live integrations between your software and Ponto, in order to access the bank account information of their organization from your software or initiate payments. In the sandbox environment, your tester will typically add a subset of the organization’s fake bank accounts to the scope of their sandbox integration to test different use cases.

    Remember that there is no difference between the sandbox and the live environment in terms of coding your application (e.g., when retrieving the bank [accounts](/ponto-connect/api/list-accounts) and [transactions](/ponto-connect/api/list-transactions) added to the scope of an integration). As explained above, the routing to sandbox or live is based on your application credentials and the syntax of your requests is the same in both cases. Therefore, you can easily move your software from the sandbox to live when it is ready. Note that if the data consumers activate their Ponto dashboard, they can also administrate their integrations directly from the Ponto environment.

Remarks:

- The Ponto Connect sandbox can only access sandbox data in Ponto (hint: the digipass response is always “123456” when adding new sandbox bank accounts).

- You will see that the [payment initiation service](/ponto-connect/overview#payment-initiation) is enabled by default in the sandbox. As for the account information service, the digipass response is always “123456” when signing a single or a bulk payment in the sandbox. Heads-up: the payments you create and sign in your sandbox are not yet added automatically to your sandbox account’s transaction history.

- If you want to test our [Ponto for representatives](/ponto-connect/overview#scene) feature in the sandbox, you must create two separate organizations in two different Ponto accounts. It is not possible to give a mandate to your own organizations. In the sandbox, you can grant the representative role to your organization yourself via the organization settings (click to receive an invitation link that you can use to receive sandbox mandates).

### Librairies

You can consult and use our [open-source client libraries](https://github.com/ibanity) to construct your client application.

### Support

We offer [various support channels](/support/service-desk) through which you can directly interact with our development team (to receive technical advice), or share with our development community.

## Version 2 Migration Guide {#version-migration-guide}

In this guide we describe the important steps to migrate from Ponto Connect version 1 to version 2.

### Version management

First of all, you can manage the version used by default via our developer portal or override this default for a specific call via the `Accept` HTTP header.

During the transition period both version of the API will be available, and you will be able to choose the date at which you want to switch.

For more details on how versioning works on Isabel API Hub, [click here](/fundamentals/versioning#non-breaking-changes)

### Step 1 - Update your account information implementation.

With V2, **you are not allowed to create account information synchronizations in the background anymore** (i.e., when your customer is not actively requesting it). Ponto is now [synchronizing account information 4 times a day automatically](/ponto-connect/workflows/account-information).

For most use cases, this means that you can simplify your implementation by removing the code that was creating the synchronizations in the background and only keep the part that is listing the account details and transactions.

We advise you to implement our [webhooks](/ponto-connect/workflows/account-information#webhooks) feature to be notified of the output when a synchronization finished.

When the user is [actively requesting it](/ponto-connect/workflows/account-information#initiating-synchronization-requests), you *may* still trigger a synchronization yourself. In that case the new `customerIpAddress` attribute is now mandatory when creating a [synchronization](/ponto-connect/api/create-synchronization). You can create a maximum of **50 synchronizations** per day per account, the limit between two **attended** synchronizations was reduced from 30 minutes in V1 to 5 minutes in V2.

### Step 2 - Migrate your HTTP signature implementation

The deprecated `rsa-sha256` signature scheme isn’t supported anymore. If you are still signing your requests with this scheme you should migrate to [hs2019](/fundamentals/security#http-signature) instead

### Step 3 - Deploy your new implementation

Once ready, you should deploy your new implementation and start using version 2 by updating it on the developer portal (in the settings tab of the Ponto Connect product).
