---
title: "Account Information"
sidebar_position: 1
---

## Access Authorization

### Process {#account-information-process}

The diagram below depicts the operations that you need to perform to gain access to the bank accounts of your customer. After having completed this flow, you will be able to [synchronize the bank accounts of your customer](#synchronization-model) and collect their latest account information from XS2A.

The process flow contains four steps. You must repeat steps B, C and D to gain access to accounts from other financial institutions. **Remark**: don’t forget to review our section about the different [authorization models](#financial-institution-authorization-models) implemented by our financial institutions.

1.  Create the Customer Access Token ([learn more](/xs2a/security/customer-access-tokens)). We assume here that you have not yet created one for this customer and application. You don’t have to repeat this step each time you execute this process flow for a same customer.

2.  Request the financial institution and the other details (required for the selected financial institution) to your customer. You can [call the API](/xs2a/api/list-financial-institutions) to retrieve the list and details of the financial institutions available in XS2A. You can then use the Customer Access Token to [create an account information access request](/xs2a/api/create-account-information-access-request). You will receive the authorization initiation URL in return. You can keep an eye on the execution of the authorization process by [polling XS2A](/xs2a/api/get-account-information-access-request) to retrieve the status of your account information access request.

    #### The following status codes are available: {#aiar-status-codes}

    | Code | Definition |
    |----|----|
    | received | The account information access request has been created |
    | started | The customer has started the authorization flow by following the account information access request redirect link. |
    | rejected | The authorization flow ended without access being granted. |
    | succeeded | The authorization flow was completed successfully. If requested account references were provided while creating the account information access request, access was granted to all of these requested accounts. |
    | partially-succeeded | The authorization flow was completed successfully, but access was not authorized to one or more of the requested account references. |
    | failed | An error occurred during the authorization flow. |
    |  |  |

3.  Use the authorization initiation URL to redirect your customer and trigger the authorization process with the financial institution. XS2A supports two types of authorization processes:

    #### Option 1: XS2A-Managed-Authorization-Flow

    It is the default flow, by which your customer is redirected to XS2A at the end of the authorization process with the financial institution to exchange the authorization credentials. XS2A, in turn, redirects your customer back to your application.

    #### Option 2: TPP-Managed-Authorization-Flow:

    You can opt in favor of this flow if you prefer to avoid the redirection of your customer to XS2A at the end of the authorization process with the financial institution. This alternative flow provides a better user experience (especially if you have a mobile application) but implies more work on your frontend and backend implementations. You can activate this option by setting the `skipIbanityCompletionCallback` attribute, when you [create the account information access request](/xs2a/api/create-account-information-access-request). In this flow, your customer is redirected straight back to your application at the end of the authorization process. Your next action is then to [create an account information access request authorization](/xs2a/api/create-account-information-access-request-authorization). Depending on the implementation of the financial institution, you might have to redirect again your customer to the financial institution, if the response payload contains a `nextRedirect`.

    **Important remark**: before you go live with the **TPP-Managed-Authorization-Flow** option, we must whitelist your redirection URI in the financial institutions’ domain. Please inform us if you intend to use this flow.

    Note that, irrespective of your option of choice, XS2A records the account authorizations delivered by the financial institution at the end of the authorization process (for future access). The account balance is also already saved and XS2A starts immediately a synchronization of the account transactions in the background.

4.  List the accounts you were granted access as described in our [API reference](/xs2a/api/list-accounts-for-account-information-access-request).

![Diagram of access authorization for XS2A](/img/docs/xs2a_access_authorization.svg)

### Financial Institution Authorization Models

#### Authorization Models

Financial institutions (FIs) have implemented different authorization models, based either on the Berlin Group, STET and OBUK standards or on bespoke implementations. Some financial institutions only support one authorization model and some multiple models simultaneously. Please note that [the models supported by a specific financial institution](#authorizationmodels-attribute) can also evolve over time.

The financial institutions’ authorization models supported by XS2A are listed below:

- **Single**

  You must trigger our [access authorization](#access-authorization) process by passing a single account references in the `requestedAccountReferences` [attribute](#requestedaccountreferences-attribute) of your [account information access request](/xs2a/api/create-account-information-access-request). Some financial institutions require you to provide the account reference upfront, some ask your customer for this account reference in their own authorization portal. The financial institution will allow access to each account individually after an SCA.

  With this model, there is one active authorization per **FI-TPP-Customer-Account** combination.

- **Detailed**

  You must trigger our [access authorization](#access-authorization) process by passing a list of account references in the `requestedAccountReferences` [attribute](#requestedaccountreferences-attribute) of your [account information access request](/xs2a/api/create-account-information-access-request). The financial institution will allow access to all requested accounts in one go after an SCA.

  With this model, there is one active authorization per **FI-TPP-Customer** combination.

- **Financial institution offered**

  You must trigger our [access authorization](#access-authorization) process without passing any account references in the `requestedAccountReferences` [attribute](#requestedaccountreferences-attribute) of your [account information access request](/xs2a/api/create-account-information-access-request). The financial institution will ask your customer to select the accounts to be authorized in their own authorization portal. The financial institution will allow access to all customer-selected accounts in one go, after an SCA.

  With this model, there is one active authorization per **FI-TPP-Customer** combination.

- **Global**

  You must trigger our [access authorization](#access-authorization) process without passing any account references in the `requestedAccountReferences` [attribute](#requestedaccountreferences-attribute) of your [account information access request](/xs2a/api/create-account-information-access-request). The financial institution will allow access to all accounts accessible to your customer after an SCA.

  With this model, there is one active authorization per **FI-TPP-Customer** combination.

([Learn more about the impact of these models on your customer journey.](#implications-for-your-customer))

#### authorizationModels Attribute

The [financial institution resource](/xs2a/api/financial-institution) contains an `authorizationModels` attribute. This attribute contains an array of supported models ([read more](#financial-institution-authorization-models)).

Possible `authorizationModels` values:

- `single`
- `detailed`
- `financialInstitutionOffered`
- `global`
- `financialInstitutionOfferedOrGlobal` (indicates that the financial institution allows an authorization flow without any account reference being specified. However, it is uncertain at this stage if your customer will be able to select accounts on the financial institution interface).

#### requestedAccountReferences Attribute

To determine the value of the `requestedAccountReferences` attribute in your [account information access request](/xs2a/api/create-account-information-access-request), you must check the following attributes in the [financial institution resource](/xs2a/api/financial-institution).

- `minRequestedAccountReferences`

  Specifies the minimum number of account references to be provided in the `requestedAccountReferences` attribute of your [account information access request](/xs2a/api/create-account-information-access-request) for this financial institution.

- `maxRequestedAccountReferences`

  Specifies the maximum number of account references to be provided in the `requestedAccountReferences` attribute of your [account information access request](/xs2a/api/create-account-information-access-request) for this financial institution. When `null`, it indicates that there is no upper limit to the number of account references that can be provided in the request.

#### Implications for Your Customer

Due to the different granularity in the financial institutions’ authorization models ([read more](#financial-institution-authorization-models)), you must pay special attention to the list of account references that you provide in the `requestedAccountReferences` [attribute](#requestedaccountreferences-attribute) of your [account information access request](/xs2a/api/account-information-access-request) when your customer (re)authorize their accounts.

- **Single**

  You must create one [account information access request](/xs2a/api/create-account-information-access-request) per customer account, keeping in mind that some financial institutions require the account reference upfront while others don’t allow it.

  For example, when the financial institution requires the account reference upfront (`minRequestedAccountReferences = 1` and `maxRequestedAccountReferences = 1`) and the authorization for account A is expired, you should request access to the same account again by sending `"requestedAccountReferences": ["A"]` in the account information access request.

  If the financial institution does not accept a requested account reference (`minRequestedAccountReferences = 0` and `maxRequestedAccountReferences = 0`), then you should redirect your customer to the financial institution once per account without any account reference.

- **Detailed**

  You must provide all desired account references (including those you already have access to) in the account information access request.

  For example, if your customer previously granted access to account ‘A’ and you now want to access account ‘B’ as well, you should send: `"requestedAccountReferences": ["A", "B"]` in the account information access request. Sending `"requestedAccountReferences": ["B"]` will grant you access to ‘B’ and revoke your access to ‘A’.

  The same goes for the reauthorization process. If your authorization has expired (usually after 90 days), you must request access to all accounts previously authorized by your customer. Requesting access only to the expired account would revoke your access to the other accounts.

- **Financial institution offered & Global**

  You may be granted access to more than one account per authorization flow. If the authorization has expired or if you want to access additional accounts, you must create a new account information access request without any account references: `"requestedAccountReferences": []`

  Concerning the financial institution offered authorization model, please note that your customer might grant you access to fewer accounts or to a different set of accounts each time you trigger a new authorization flow.

For the financial institutions supporting both the global and detailed authorization models, you should also decide if it is relevant to ask your customer to provide upfront their selection of account references or not, based on your desired user experience and use cases.

## Multi-currency Accounts {#multi-currency}

When [creating your account information access request](/xs2a/api/create-account-information-access-request), you should set the `allowMulticurrencyAccounts` attribute carefully.

By default, the value of this attribute is set to `false`, indicating that you do not support multi-currency accounts. Consequently, you will receive an error if one of the account references (e.g. IBAN) authorized by your customer during the flow belongs to a multi-currency account.

On the other hand, if the flag is set to `true`, it indicates that you do support multi-currency accounts. In this case, Isabel API Hub will store one separate [account resource](/xs2a/api/account) per returned currency for each authorized multi-currency account. In this case, you will end up with multiple account resources with the same `reference`, uniquely identifiable by their respective `currency`. Accordingly, you should [synchronize](/xs2a/api/create-synchronization) and [delete](/xs2a/api/delete-account) each account resource (currency) separately.

## Synchronization Model

![Diagram of the different synchronization models for XS2A](/img/docs/xs2a_synchronization_models.svg)

A synchronization is the action of recuperating, in XS2A, the new [account information](/xs2a/overview#product-ais) of your customer from a financial institution. With XS2A you can create [unitary synchronizations](#unitary-synchronizations) or [batch synchronizations](#batch-synchronizations).

Once your synchronization is completed, you can collect the new balances and transactions from XS2A and process it in your application.

You can trigger the synchronization of your customer’s account information at your own pace. However, as a [regulated payment service provider under PSD2](/xs2a/faq#do-i-need-a-licence-to-operate-with-xs2a), you must access the bank accounts of your customer in compliance with PSD2 regulatory technical standards (PSD2 RTS). In this context, article 36.5 (b) of the PSD2 RTS specifies that you can implement a maximum of four unattended access (by means of [unitary](#unitary-synchronizations) or [batch](#batch-synchronizations) synchronizations in XS2A) to your customer 's bank account per period of 24 hours.

On the other hand, this article also specifies that you can access the account of your customer at any time if your customer is actively requesting it in your application (attended access, by means of [unitary](#unitary-synchronizations) synchronizations in XS2A). In this case, we urge you to evidence the presence of your customer by populating carefully the `customerOnline` and `customerIpAddress` parameters [in your synchronization request](/xs2a/api/create-synchronization), since this information is required by the financial institutions.

Keeping this in mind, you can for example synchronize the account information of your customer:

- When your customer links a new account to your application (attended access).
- When your customer reauthorizes an account in your application (attended access).
- When your customer refreshes their account information in your application (attended access).
- When your customer signs into your application (attended access).
- Four times a day in the background even if your customer is not actively requesting it (unattended access).

### Unitary Synchronizations

The diagram below depicts the operations that you need to perform to collect the up-to-date account information of your customer (account balances, list of transactions…) following [the creation of a unitary synchronization](/xs2a/api/create-synchronization). A unitary sychronization allows you to refresh the list of transactions or the balances of one single bank account. Note that XS2A also supports [batch synchronizations](#batch-synchronizations) as mentioned in our [synchronization model](#synchronization-model).

The process flow contains two steps:

1.  Create a unitary [account data synchronization](/xs2a/api/create-synchronization) to refresh your customer’s account information in XS2A (the transactions in our example). As a result, XS2A will trigger the retrieval of your customer’s most recent account data from the financial institution. You might want to record the identifier of this synchronization object for later.

2.  XS2A offers a [convenient webhooks functionality](#webhooks). If you prefer not to use this functionality, poll XS2A as described in our [API reference](/xs2a/api/get-synchronization) by providing your synchronization object identifier, in order to monitor the status of your account data synchronization. Once the synchronization is completed, you can collect your customer’s account information in XS2A. In our example, you [collect the list of transactions](/xs2a/api/list-transactions) of your customer. Note that XS2A always responds with the data resulting from the execution of the latest successful synchronization of the same type for a given account. The timestamp of this latest successful synchronization is also passed in the response.

![Diagram of a unitary synchronization for XS2A](/img/docs/xs2a_unitary_synchronization.svg)

### Batch Synchronizations

You can [create a batch synchronization](/xs2a/api/create-batch-synchronization) (maximum one per hour) when you want to refresh the bank account data **of all your customers in one go**. This option is very practical since it relieves your software of the burden to synchronize each one of your customers’ bank accounts individually with [unitary synchronizations](#unitary-synchronizations), when you want to refresh their balances and transactions.

![Diagram of the comparison between unitary and batch synchronizations](/img/docs/xs2a_batch_synchronization.svg)

The completion of a batch synchronization takes about one hour in XS2A. If you have subscribed to our [webhooks](#webhooks), you will receive an event each time a single synchronization is completed in your batch.

Pay attention to the fact that it is your responsibility, as a regulated entity, to comply with article 36.5 (b) of the PSD2 Regulatory Technical Standards (PSD2 RTS) as described in our [synchronization model](#synchronization-model).

## Webhooks

Don’t forget to check [our webhooks functionality](/fundamentals/webhooks) and have a look, in [your developer portal](https://developer.isabel.eu), at the [available events for XS2A](/xs2a/api/xs2a). As depicted in the below diagram, you may decide for example to set up webhooks for your application and let XS2A inform you about the outcome of your `accountTransactions` [synchronization](/xs2a/api/create-synchronization), instead of polling our API multiple times as described in our [unitary synchronization process](#unitary-synchronizations).

![Diagram of webhooks usage to be notified of newly created transactions](/img/docs/webhooks_newly_created_transactions.svg)

In the following table, we have summarized for you the different events related to the `accountDetails` and `accountTransactions` [synchronization](/xs2a/api/synchronization) resources:

| Scenario | synchronization.failed | synchronization.succeededWithoutChange | account.detailsUpdated | account.transactionsUpdated | account.transactionsCreated |
|----|----|----|----|----|----|
| Sync failed | X |  |  |  |  |
| `AccountDetails` sync successful with no change in details |  | X |  |  |  |
| `AccountDetails` sync successful with changes in details |  |  | X |  |  |
| `AccountTransactions` sync successful but no transactions updated or created |  | X |  |  |  |
| `AccountTransactions` sync successful and transactions updated |  |  |  | X |  |
| `AccountTransactions` sync successful and transactions created |  |  |  |  | X |
