---
title: "XS2A Changelog"
sidebar_label: "Changelog"
---

## `2023-08-09` {#rel-2023-08-09}

- Add a new [transaction delete requests](/xs2a/api/transaction-delete-request) resource. These endpoints allow you to limit the amount of historical data kept at the Isabel API Hub side. Isabel API Hub will always store at least the last 5 calendar days of history. You must specify a beforeDate which is at least 90 days ago, as we need to keep syncing with the last 90 days that we receive from the financial institution. You can request to delete transactions based on a `beforeDate` attribute for:

  - [All accounts linked to your application](/xs2a/api/create-transaction-delete-request-for-application).
  - [All accounts of one of your customer](/xs2a/api/create-transaction-delete-request-for-customer).
  - [A specific account](/xs2a/api/create-transaction-delete-request-for-account).

- Add support for new webhook [events](/xs2a/api/xs-2-a):

  - `xs2a.account.transactionsDeleted`
  - `xs2a.paymentInitiationRequest.authorizationCompleted`
  - `xs2a.paymentInitiationRequest.statusUpdated`
  - `xs2a.bulkPaymentInitiationRequest.authorizationCompleted`
  - `xs2a.bulkPaymentInitiationRequest.statusUpdated`
  - `xs2a.periodicPaymentInitiationRequest.authorizationCompleted`
  - `xs2a.periodicPaymentInitiationRequest.statusUpdated`

## `2023-06-01` {#rel-2023-06-01}

- Added a new `timeZone` attribute on [financial institutions](/xs2a/api/financial-institution). You can use this attribute to convert UTC timestamps in local ones for account transactions.

## `2023-04-18` {#rel-2023-04-18}

- Add a new [pending transaction](/xs2a/api/pending-transaction) resource. When the financial institution supports it, this new resource allows you to list transactions that are pending settlement.
- Add a new `pendingTransactionsAvailable` attribute on [financial institutions](/xs2a/api/financial-institution)
- Add a new `pendingTransactions` relationship on [accounts](/xs2a/api/account). This relationship is only available if the financial instituion supports pending transactions.
- Add a new `accountTransactionsWithUnsettled` value as [synchronizations](/xs2a/api/synchronization) `subtype`. When an `accountTransactionsWithUnsettled` synchronization is created, it will synchronize **both** the transactions and pending transactions of an account.
- Add a new `accountTransactionsWithUnsettled` value as [batch synchronizations](/xs2a/api/create-batch-synchronization) `subtype`. When an `accountTransactionsWithUnsettled` batch synchronization is created, it will synchronize **both** the transactions and pending transactions of all your accounts. In the case a financial institution would not support pending transaction, only settled transaction will then be synchronized.
- Add support for new webhook [events](/xs2a/api/xs-2-a):
  - `xs2a.account.pendingTransactionsCreated`
  - `xs2a.account.pendingTransactionsUpdated`

## `2022-11-25` {#rel-2022-11-25}

- Add a new `batchSynchronization` relationship on [webhook resources](/xs2a/api/xs-2-a) when the event was triggered by a batch synchronization. You might want to use this to decide with which priority incoming webhooks should be processed. This applies to the following events:
  - `xs2a.account.transactionsCreated`
  - `xs2a.account.transactionsUpdated`
  - `xs2a.account.detailsUpdated`
  - `xs2a.synchronization.failed`
  - `xs2a.synchronization.succeededWithoutChange`

## `2022-06-08` {#rel-2022-06-08}

- Add support for [bulk payments](/xs2a/api/bulk-payment-initiation-request).
- Add support for [periodic payments](/xs2a/api/periodic-payment-initiation-request).
- Add support for [batch synchronizations](/xs2a/api/batch-synchronization). When you create a batch synchronization, it will start an **unattended** synchronization of all your account information in the background. You can then use our [webhooks](/xs2a/api/xs-2-a) feature to be notified of the results.

## `2022-03-01` {#rel-2022-03-01}

- Add a new endpoint that [lists initial account transactions synchronizations](/xs2a/api/list-initial-account-transactions-synchronization-for-account-information-access-request) created by a successful account information access request.
- Add a new `initialAccountTransactionsSynchronizations` [relationship](/xs2a/api/account-information-access-request) on account information access requests. This relationship contains a link to the previous endpoint.

## `2022-01-03` {#rel-2022-01-03}

- Add support for [Webhooks](/fundamentals/webhooks). Webhooks allow you to subscribe to [events](/xs2a/api/xs-2-a) happening on the XS2A side and be notified via HTTP instead of polling our API. In this first version we support the following events:

  - `xs2a.account.transactionsCreated`
  - `xs2a.account.transactionsUpdated`
  - `xs2a.account.detailsUpdated`
  - `xs2a.synchronization.failed`
  - `xs2a.synchronization.succeededWithoutChange`

## `2021-10-14` {#rel-2021-10-14}

- Add support for [PSP accounts](/xs2a/api/account). You have to explicitly allow it by adding `psp` in the `allowedAccountSubtypes` attribute when [creating the account information access request](/xs2a/api/create-account-information-access-request). Stripe, Mollie and Viva Wallet are examples of financial institutions providing PSP accounts.
- Add several new [transaction](/xs2a/api/transaction) attributes:
  - `fee`: a fee that was withheld from this transaction (`fee + amount = gross amount`).
  - `cardReference`: the reference of the card related to the transaction.
  - `cardReferenceType`: the type of card reference.
- Add a `statusReason` attribute on [payment initiation requests](/xs2a/api/payment-initiation-request). It provides more details about the reason why the payment was refused.
- Fix a bug detecting transaction updates when only spaces changed at the financial side.

## `2021-08-12` {#rel-2021-08-12}

- You do not have to whitelist the redirect URIs that you are sending when creating [account information access requests](/xs2a/api/create-account-information-access-request) or [payment initiation requests](/xs2a/api/create-payment-initiation-request) anymore. As you are sending them via a backend call, the developer portal step it did not provided any security added value.

## `2021-06-23` {#rel-2021-06-23}

- Add support for [card accounts](/xs2a/api/account). You have to explicitly allow it by adding `psp` in the `allowedAccountSubtypes` attribute when [creating the account information access request](/xs2a/api/create-account-information-access-request). Credit cards accounts are currently available on ING LU and ING NL. More coming soon.
- New `updatedTransactions` [relationship](/xs2a/api/synchronization) on synchronizations. The relationship is defined if and only if there was at least one transaction updated by the synchronization. It happens if the bank updates the transaction details a posteriori (usually for weekend transactions).
- The [updated transactions endpoint](/xs2a/api/list-updated-transactions-for-synchronization) allows then to fetch the transactions that have been updated by a specific synchronization.
- You can test the updated transactions behaviour in the sandbox by using our new [update financial institution transaction endpoint](/xs2a/api/update-financial-institution-transaction).

## `2021-03-31` {#rel-2021-03-31}

- **\[Deprecation Warning\]** Added new `customerOnline` and `customerIpAddress` attributes on the [synchronization creation endpoint](/xs2a/api/create-synchronization). `customerOnline` allows to define wether the customer is actively using your app or not.
  - When `customerOnline` is set to `true`, it means your customer is actively using your app and you that must set the `customerIpAddress`. This IP address is then forwarded to the financial institution and allows you to make as many attended calls per day as needed.
  - In the case `customerOnline` is set to `false`, it means this is an unattended synchronization and you cannot access the account information more than 4 times a day (according to PSD2, no technical limitation exist on the Isabel API HubXS2A side).
  - While it was not the case in the past, financial institutions are starting to check illegal unatended calls to their APIs, and you should implement these attributes as soon as possible to avoid any trouble. *The `customerOnline` attribute will eventually be mandatory*. In the meantime, if this attribute is not set, we will behave as if the customer was online to avoid any interruption of services.
- Improved UI for our authorization portal (used during the decoupled authorization flow of N26 and Deutsche Bank)

## `2021-02-17` {#rel-2021-02-17}

- Avoid revoking customer credentials on the first refusal of the ASPSPs. We now retry during 6 hours before revoking them permanently. It allows to cope with temporary issues on the ASPSPs side.
- Added Payment initiation support on much more banks.
- Fix a bug in the payment initiation request delete endpoint.
- Added support for banks with a decoupled step in their authorization flow (e.g. the new N26 API and Deutsche Bank Group). In this case we redirect the customer to our authorization portal (authorization.ibanity.com) to ask them to open their banking app and approve the request.
- Fix a bug in the sandbox preventing the synchronization of more than 10 transactions.

## `2020-11-05` {#rel-2020-11-05}

- Added new `maintenanceType`, `maintenanceFrom` and `maintenanceTo` attributes on the [financial institutions](/xs2a/api/financial-institution). Allowing you to know if there is an ongoing or scheduled maintenance. When `maintenanceType` is `"internal"` it means we are working on the connection and no data access is possible. When `maintenanceType` is `"financialInstitution"` it means that the data saved in Isabel API Hub are available in read-only mode. (Creating an account information access request, payment initiation request or synchronization will fail with a `503` Service Unavailable instead of a `500` before).
- Related to the maintenance status of the financial institutions, added an `availability` [meta attribute](/xs2a/api/account). It will be set to `'readonly'` during a financialInstitution maintenance and to `'available'` otherwise.
- Added a new `financialInstitutionCustomerReferenceRequired` attribute on the [financial institutions](/xs2a/api/financial-institution). When set to `true`, it means that you have to fill the new `financialInstitutionCustomerReference` attribute when [creating an account information access request](/xs2a/api/create-account-information-access-request) to the PSU login on the financial institution interface. (Only required by Deutsche Bank and MeDirect at the moment).
- The `country` attribute on the financial institutions might now be `null`, in this case in means the financial institution isn’t specific to a country. (e.g. Paypal and international corporate channels like ING InsideBusiness).
- You can now paginate the financial institutions using a [paged based pagination strategy](/xs2a/api/xs-2-a) in addition to the default cursor based strategy. It might be useful when presenting the financial institution list in your frontend. To use this pagination strategy you should use the new `page[number]` and `page[size]` query parameters.
- **\[Deprecation Warning\]** The pagination query parameters `before`, `after` and `limit` are now deprecated and should be replaced by `page[before]`, `page[after]` and `page[limit]`.
- Added the `sharedBrandName` and `sharedBrandReference` attributes on the [financial institutions](/xs2a/api/financial-institution). When set it contains the name and reference of a brand shared by multiple banks (e.g. the “Caisses régionales” of the Crédit Agricole in France, or the ~400 Sparkassen in Germany). You can fetch all financial institutions sharing a brand whith the filter query parameter: e.g. `?filter[sharedBrandReference][eq]='creditagricole-fr'`.
- Added a new `like` [filter query parameter](/xs2a/api/xs-2-a) on the financial institution name. Allowing you to find financial institutions based on user input containing typos.
- Added a new [financial institution country](/xs2a/api/financial-institution-country) resource. It provides a list of the unique countries for which there are financial institutions available in the [list financial institutions endpoint](/xs2a/api/list-financial-institutions). These can be used to filter the financial institutions by country.

## `2020-09-23` {#rel-2020-09-23}

- **\[Deprecation Warning\]** The mTLS client certificates and the ones used for [HTTP signatures](/fundamentals/security#http-signature) are now splitted in our developer portal. The previously issued certificates will still work for both use cases until their expiration (in at most 1 year). **Please make sure that your app is able to use two different certificates by the time these expires**. It is the case if you use one of our [client library](https://github.com/ibanity).
- **\[Deprecation Warning\]** We upgraded our [HTTP signature](/fundamentals/security#http-signature) algorithm to the [12th version of the draft RFC on HTTP signatures](https://datatracker.ietf.org/doc/html/draft-cavage-http-signatures-12). The previous one was based on the [9th version](https://tools.ietf.org/html/draft-cavage-http-signatures-09). While the previous implementation is still supported, it will be dropped in the next API version. Here are the main changes:
  - We now use `RSA-PSS` instead of the deprecated `RSA-256` signing algorithm.
  - You should use the `(created)` pseudo-header instead of the `Date` header to transmit the signature creation time. This solves issues when the framework you are using does not allow to change the Date header value or format.

## `2020-08-20` {#rel-2020-08-20}

- You can now browse the complete list of available financial institutions on our developer portal (in the financial institutions tab of your live app). It also includes all properties that are available on the API. You can then directly request access to new ones and manage their activation status for the ones that have been authorized.
- Add filters on the [financial institution list](/xs2a/api/list-financial-institutions) based on the financial institution’s `name`, `country`, `paymentsEnabled` and `bulkPaymentsEnabled` attributes.
- The sandbox is now actually processing payments. When you create a payment initiation request, the debtor account reference must match one account of the financial institution user. The sandbox will also checks that the account has enough funds. Finally, it will create a transaction in the account after signature of the payment on the fake bank interface.
- Allow to set the sandbox accounts description to `null`.
- Fix a bug preventing the cancel button of the sandbox authorization portal to work.
- Fix a bug preventing the update of sandbox financial institutions

## `2020-06-29` {#rel-2020-06-29}

- New attributes on the [accounts](/xs2a/api/account):
  - `authorizationExpirationExpectedAt`: When the authorization towards the account is expected to end. Formatted according to ISO8601 spec.
  - `authorizedAt`: When the account was authorized for the last time. Formatted according to ISO8601 spec.
  - `availableBalanceChangedAt`: When the available balance was changed for the last time. Formatted according to ISO8601 spec. *This field might be null if the financial institution does not return it*.
  - `availableBalanceReferenceDate`: Reference date of the available balance. Formatted according to ISO8601 spec. *This field might be null if the financial institution does not return it*.
  - `availableBalanceVariationObservedAt`: Last time that a variation (positive or negative) was detected in our system on the available balance. Formatted according to ISO8601 spec. We can only detect such variation when you synchronize the account details.
  - `currentBalanceChangedAt`: When the current balance was changed for the last time. Formatted according to ISO8601 spec. *This field might be null if the financial institution does not return it*.
  - `currentBalanceReferenceDate`: Reference date of the current balance. Formatted according to ISO8601 spec. *This field might be null if the financial institution does not return it*.
  - `currentBalanceVariationObservedAt`: Last time that a variation (positive or negative) was detected in our system on the current balance. Formatted according to ISO8601 spec. We can only detect such variation when you synchronize the account details.
  - `holderName`: Name of the account holder. *This field might be null if the financial institution does not return it*.
  - `internalReference`: Internal resource reference given by the financial institution.
  - `product`: Name of the account product. *This field might be null if the financial institution does not return it*.
- New attributes on the [transactions](/xs2a/api/transaction):
  - `additionalInformation`: Additional transaction-related information provided from the financial institution to the customer. *This field might be null if the financial institution does not return it*.
  - `bankTransactionCode`: Bank transaction code, based on ISO 20022. *This field might be null if the financial institution does not return it*. Some financial institutions does not comply to the ISO 20022 standard.
  - `creditorId`: Identification of the creditor, e.g. a SEPA Creditor ID. *This field might be null if the financial institution does not return it*.
  - `digest`: A digest of the transaction payload from the financial institution. This may NOT be unique if the exact same transaction happens on the same day, on the same account and if the financial institution does not return a unique internal reference.
  - `endToEndId`: Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain. *This field might be null if the financial institution does not return it*.
  - `internalReference`: Internal resource reference given by the financial institution.
  - `mandateId`: Unique reference of the mandate which is signed between the remitter and the debtor. *This field might be null if the financial institution does not return it*.
  - `proprietaryBankTransactionCode`: Bank transaction code prorietary to the financial institution. Content will vary per financial institution. *This field might be null if the financial institution does not return it*.
  - `purposeCode`: Purpose code, based on ISO 20022. *This field might be null if the financial institution does not return it*.
- The new account and transaction attributes [are also available in the sandbox](/xs2a/api/create-financial-institution-account). These attributes will be set to `null` on the existing account and transactions though.
- `single`, `detailed`, `financialInstitutionOffered` and `global` [authorization models](/xs2a/workflows/access-to-accounts#authorization-models) are now supported in our sandbox. You can selected the supported model when [creating the sandbox financial institution](/xs2a/api/create-financial-institution).
- Multicurrency accounts are now supported in the sandbox. Simply [create two accounts with the same reference](/xs2a/api/create-financial-institution-account) (IBAN) and a different currency for the same financial insitution user in a sandbox financial institution. You will then have to use the `allowMulticurrencyAccounts` flag when creating the account information access request.

## `2020-05-14` {#rel-2020-05-14}

- Add support for multi-currency accounts. When setting the new `allowMulticurrencyAccounts` attribute to true on the [account information account access request](/xs2a/api/create-account-information-access-request), you will allow multi-currency accounts to be returned by XS2A. It then means you can receive multiple accounts with the same IBAN but with different currencies. You then have to synchronise the account details and transactions for each account currency.
- Add support for authorization flows with multiple redirections of the PSU for [account information access requests](/xs2a/workflows/access-to-accounts) and for [payment initiation requests](/xs2a/workflows/payments).
- Expose the supported [authorization models](/xs2a/workflows/access-to-accounts#authorization-models) for each financial institutions.
- Fix the payment initiation request status which was empty when created in the sandbox.

## `2020-02-20` {#rel-2020-02-20}

- New support for securities accounts. Our sandbox now allows to create [securities](/xs2a/api/create-financial-institution-account) accounts and [holdings](/xs2a/api/create-financial-institution-holding) in it. You can then [allow securities accounts in your account information access requests](/xs2a/api/create-account-information-access-request). And then retrieve the [holdings of these accounts](/xs2a/api/holding). **Important note**: Securities accounts are only available on a limited set of Belgian financial institutions for the moment and implies specific legal and contractual requirements. Please contact us upfront if you want to use this feature in live.
- In case of 500 errors due to a financial institution error, we now add a new `meta` attribute containing the original error details. This will allow faster feedback loop and more transparency for the TPPs. It is also added on the synchronization errors.

## `2020-01-30` {#rel-2020-01-30}

- New **TPP managed authorization** flows for [account information](/xs2a/workflows/access-to-accounts) and [payment initiation](/xs2a/workflows/payments). These new flows allow fully transparent app-to-app redirections when supported by the financial institution. it can be enabled by using the new `skipIbanityCompletionCallback` attribute and authorization endpoints for [account information](/xs2a/api/account-information-access-request-authorization) and [payment initiation](/xs2a/api/payment-initiation-request-authorization).
- **\[Deprecation Warning\]** The `redirectUri` attribute should only contain your redirectUri without any query parameters, you should now use the new `state` attribute if you want a state to be added on your redirect uri. This is applicable to the account information access request and payment initiation request creation. Using query parameters in your redirectUri will be forbidden in the next API version.
- **\[Deprecation Warning\]** Added a new `allowFinancialInstitutionRedirectUri` attribute on the payment intiation request creation endpoint. It allows to be redirected directly to the remote financial institution. Fixing app-to-app redirects on IOS. While it will be the default behavior in the next API version, it is an optional choice for now to ensure **backward compatibility**.

## `2019-12-17` {#rel-2019-12-17}

- Fix the account information access request account list when an account has been deleted.

## `2019-10-23` {#rel-2019-10-23}

- Added a new `allowFinancialInstitutionRedirectUri` attribute on the [account information access request creation endpoint](/xs2a/api/create-account-information-access-request). It allows to be redirected directly to the remote financial institution. Fixing app-to-app redirects on IOS. While it will be the default behavior in the next API version, it is an optional choice for now to ensure backward compatibility.

## `2019-07-25` {#rel-2019-07-25}

- Fix a bug on account delete.

## `2019-07-09` {#rel-2019-07-09}

- Allow to [fetch more than 90 days](/xs2a/api/create-account-information-access-request) of transactions in the past during enrollment (for the financial institutions allowing it.
- Release of our [Java client library](https://github.com/ibanity/ibanity-java) and adding it in our [documentation](/xs2a/api/xs-2-a).
- Release of our [Elixir client library](https://github.com/ibanity/ibanity-elixir) and adding it in our [documentation](/xs2a/api/xs-2-a).
- Add a `country` attribute on the [financial institution](/xs2a/api/financial-institution).
- Add a `status` attribute, defining the level of maturity of our connector on the [financial institution](/xs2a/api/financial-institution).
- Parse credit cards debit transaction properly on ING BE Reverse connector.
- Fix the inversion of debtor and creditor in some transactions for the KBC BE connector.
- Support unicode characters in the remittance information attribute for the KBC BE connector.

## `2019-05-14` {#rel-2019-05-14}

- Allow payment initiation requests without remittance information.
- Add a `requestedExecutionDate` attribute on [payment initiation requests](/xs2a/api/payment-initiation-request) in order to support future dated payments.
- Add a `futureDatedPaymentsAllowed` attribute on [financial institutions](/xs2a/api/financial-institution) to determine if a specific financial supports or not future dated payments.
- Improved transactions parsing in AXA Belgium, ING Belgium and KBC Belgium reverse connectors.
- Fix a bug preventing to authorize an account if the account number was containing spaces.

## `2019-04-29` {#rel-2019-04-29}

- Add a new `status` attribute on the [account information access requests](/xs2a/api/account-information-access-request).
- Add a new endpoint allowing to retrieve the [status of an account information access request](/xs2a/api/get-account-information-access-request).
- Add a new endpoint allowing to retrieve the [list of accounts enrolled](/xs2a/api/list-accounts-for-account-information-access-request) during a specific account information access request flow.
- Add a new endpoint allowing to [delete the payment initiation requests](/xs2a/api/delete-payment-initiation-request) stored by Isabel API Hub.
- Remove the ‘back’ link when the user isn’t authenticated on the authorization portal.
- Fix AXA Belgium reverse engineered connector transaction fetch.

## `2019-03-21` {#rel-2019-03-21}

- Global performance improvements.
- Updated [HTTP Signature](/fundamentals/security#http-signature) implementation to align on the HTTP Signature RFC. The old implementation is still supported but **deprecated** (see deprecation warnings below).
- A new optional `locale` attribute has been added on the [account information access request](/xs2a/api/create-account-information-access-request) and on the [payment initiation request](/xs2a/api/create-payment-initiation-request). It allows to define the language of the authorization flow when supported by the financial institution and it replace the locale attribute in the [account information access request meta](/xs2a/api/create-account-information-access-request) which is now **deprecated** (see deprecation warnings below).
- You can now pass the customer IP address on [account information access requests](/xs2a/api/create-account-information-access-request) and [payment initiation requests](/xs2a/api/create-payment-initiation-request). Depending on the `requiresCustomerIpAddress` [attribute](/xs2a/api/financial-institution) defined on the financial it might be mandatory.
- The Axa reverse engineered connector is autocompleting the N character in the card number.
- The KBC-CBC connector is parsing standing order information correctly.
- Integration of the new payment initiation API of KBC-CBC.
- Improved parsing of standing orders in the BNPPF reverse connector
- Fixed a bug in the redirect URL when the user clicks on Cancel in the Authorization Portal
- Added a new **unsupported_multi_currency_account** error in the redirect URL in case the user tries to enrol a multi currency account. Support for multi-currency accounts is coming.
- **\[Deprecation Warning\]** The account information access request `data.meta.authorizationPortal.locale` attribute has been replaced by `data.attributes.locale`.
- **\[Deprecation Warning\]** The HTTP signature is now using Base64 instead of Base64 URL Safe to encode the payload digests and the signature itself.
- **\[Deprecation Warning\]** The Signature header is now formatted with comas instead of spaces between the keys, e.g: `'keyId="rsa-key-1",algorithm="rsa-sha256",headers="(request-target) host date digest content-length",signature="Base64(RSA-SHA256(signing string))"`

## `2019-03-08` {#rel-2019-03-08}

- Add the `Ibanity-Request-Id` response header allowing to simplify support requests.
- Fix the KBC BE connector to be compliant with their updated API.
- Fix a bug in the sandbox preventing to display the counterpart name in transactions. You should remove the account and re-authorise it to see it working.
- Return a `invalidAccountReferences` error code when trying to create an account information access request with an IBAN that does not match the selected financial institution.
- Support multiple languages in the Axa BE connector instead of always returning the french version of transaction details.

## `2019-03-04` {#rel-2019-03-04}

- Account details & transactions synchronisation speed improvements.

## `2019-02-20` {#rel-2019-02-20}

- Move XS2A endpoints on <https://api.ibanity.com/xs2a/>. The old endpoint without scope are still available but deprecated.
- Fix some translations in the Authorization Portal.
- Fix a bug preventing to return the account name in the BNPPF connector.
- Global performance and stability improvements.

## `2019-02-07` {#rel-2019-02-07}

- Allow spaces in card ids, client ids and challenge responses in the authorization portal

## `2019-02-05` {#rel-2019-02-05}

- Allow more user friendly input of card numbers and user ids on our Authorization Portal for reverse engineered connectors.
- Allow to set custom credentials expiration time per app to ease expiration testing by the TPPs.
- Fix a bug preventing to enroll some IBANs.
- Allow to cancel an account information access request and a payment initiation request in the sandbox authorization portal.
- Improve `/accounts` endpoint performances.
- Display the application display name instead of an unknown device for the customer in the web banking device list for the reverse engineered connectors.

## `2018-06-01` {#rel-2018-06-01}

- The [XS2A product](/xs2a/overview) is now available on Isabel API Hub! Check the [documentation](/xs2a/overview) for more details.
