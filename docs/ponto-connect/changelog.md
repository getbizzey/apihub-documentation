---
title: "Ponto Connect Changelog"
sidebar_label: "Changelog"
---

## `2026-04-01` {#rel-2026-04-01}

- Integration of Luxhub verification of payee (VoP) for single payments. Each single payment will not call Luxhub VoP unified access API to check the match between the IBAN and the name of the payment recipient. The check will return one of four possible results: Full match, close match, no match, error/impossible. The UI has been updated to display detail explanation of the result under the payment.

## `2023-06-01` {#rel-2023-06-01}

- Brand new Ponto image and branding.
- Revamped [access authorization flow](/ponto-connect/workflows/access-authorization). We removed several screens of that flow and your users can now skip the Ponto account activation step if you are paying on their behalf and they are not initiating payments. We also put more importance to your own brand than on the Ponto one.
- Added a new `language` query parameter on [access authorization flow](/ponto-connect/workflows/access-authorization). This allows you to preselect the Ponto interface language when redirecting the user to Ponto.
- Added a new `initialFinancialInstitutionId` attribute on [onboarding details](/ponto-connect/api/onboarding-details). When provided, the user will not have to select a financial institution on the Ponto interface.
- Added a new `endToEndId` attribute on [payments](/ponto-connect/api/create-payment) and [bulk payments](/ponto-connect/api/create-bulk-payment). This identification is passed on, unchanged, throughout the entire end-to-end chain.
- Added a new `timeZone` attribute on [financial institutions](/ponto-connect/api/financial-institution). You can use this attribute to convert UTC timestamps in local ones for account transactions.

## `2023-04-18` {#rel-2023-04-18}

- Add a new **integration account** [resource](/ponto-connect/api/integration-account). This allows you to [list](/ponto-connect/api/list-integration-account) all accounts currently linked to your application and retrieve the related organization ids as well. It allows you to ensure that you are not billed for integrations you are not using anymore. You can then use the [delete integration](/ponto-connect/api/delete-organization-integration) endpoint to remove the useless entries.
- **\[Deprecation Warning\]** The `bulkPaymentBundleCount` [usage](/ponto-connect/api/usage) attribute is now deprecated. You should use the new `bulkPaymentCount` attribute instead.
- **\[Deprecation Warning\]** The `paymentAccountCount` [usage](/ponto-connect/api/usage) attribute is now deprecated.

## `2022-11-25` {#rel-2022-11-25}

- Following the introduction of the [representatives feature](https://documentation.myponto.com/en/general/representing) on Ponto, we added the following attributes on the [/userinfo](/ponto-connect/api/user-info) endpoint:
  - `representativeOrganizationId`: The id of the representative organization if any.
  - `representativeOrganizationName`: The name of the representative organization if any (returned only if the `name` scope was requested).
- Add a new `organization` relationship on the following webhook events:
  - `pontoConnect.account.transactionsCreated`
  - `pontoConnect.account.transactionsUpdated`
  - `pontoConnect.account.detailsUpdated`
  - `pontoConnect.synchronization.failed`
  - `pontoConnect.synchronization.succeededWithoutChange`

## `2022-10-10` {#rel-2022-10-10}

- Add support for new webhook [events](/fundamentals/webhook-events):
  - `pontoConnect.account.reauthorized`
  - `pontoConnect.integration.created`
  - `pontoConnect.integration.revoked`
  - `pontoConnect.integration.accountAdded`
  - `pontoConnect.integration.accountRevoked`
  - `pontoConnect.organization.blocked`
  - `pontoConnect.organization.unblocked`

## `2022-06-08` {#rel-2022-06-08}

This release introduces **version 2**. Version 1 is now **deprecated** with an end-of-life date set on the 15th of June 2023. Furthermore, no updates will be provided on version 1 from now on.

We only [version our APIs when we introduce breaking changes](/fundamentals/versioning), and we try to avoid it as much as possible. In this case we must introduce a new mandatory attribute to comply with PSD2 regulatory technical standards (PSD2 RTS):

During the transition period both versions of the API are available, and you can choose the date at which you want to switch.

- [Breaking changes](/fundamentals/versioning#breaking-changes) introduced in **version 2**:
  - Synchronizations:
    - The new `customerIpAddress` attribute is now mandatory when creating a [synchronization](/ponto-connect/api/synchronization). Also, you can only create a synchronization if your customer [is actively requesting it](/ponto-connect/workflows/account-information#initiating-synchronization-requests) with a maximum of **50 times** a day per account.
  - HTTP signature:
    - The deprecated `rsa-sha256` signature scheme isn’t supported anymore. You should migrate to [hs2019](/fundamentals/security#http-signature) instead. *This signature is mandatory only to create (bulk-)payments in Ponto Connect.*
- Other [backward-compatible](/fundamentals/versioning#non-breaking-changes) changes:
  - New `updatedTransactions` [relationship](/ponto-connect/api/synchronization) on synchronizations. The relationship is defined if and only if there was at least one transaction updated by the synchronization. It happens if the bank updates the transaction details a posteriori (usually for weekend transactions).
  - The new [updated transactions endpoint](/ponto-connect/api/list-updated-transactions-for-synchronization) allows then to fetch the transactions that have been updated by a specific synchronization.
  - Ponto is now batch synchronizing all account information data [4 times a day](/ponto-connect/workflows/account-information).
  - End users do not have to sign in each time they sign a payment or reauthorize an account anymore.

You will find more guidance on how to migrate in our [version 2 migration guide](/ponto-connect/overview#version-migration-guide).

## `2022-01-03` {#rel-2022-01-03}

- Add support for [Webhooks](/fundamentals/webhooks). Webhooks allow you to subscribe to [events](/fundamentals/webhook-events) happening on the Ponto side and be notified via HTTP instead of polling our API. In this first version we support the following events:

  - `pontoConnect.account.transactionsCreated`
  - `pontoConnect.account.transactionsUpdated`
  - `pontoConnect.account.detailsUpdated`
  - `pontoConnect.synchronization.failed`
  - `pontoConnect.synchronization.succeededWithoutChange`

- Add support for [payment activation requests](/ponto-connect/workflows/payment-activation). It allows you to redirect your customers to Ponto in order to fill the payment activation form (KYC). After filling it they are redirected back to your application.

## `2021-10-14` {#rel-2021-10-14}

- Add support for [PSP accounts](/ponto-connect/api/account). Stripe, Mollie and Viva Wallet are examples of financial institutions providing PSP accounts.
- Add several new [transaction](/ponto-connect/api/transaction) attributes:
  - `fee`: a fee that was withheld from this transaction (`fee + amount = gross amount`).
  - `cardReference`: the reference of the card related to the transaction.
  - `cardReferenceType`: the type of card reference.
- Add support for [reauthorization requests](/ponto-connect/workflows/account-reauthorization) on accounts. It allows you to create a redirect link to which you can send your customer so they can directly reauthorize their account on Ponto. After reauthorizing at their financial institution portal, they are redirected automatically back to your application.

## `2021-08-12` {#rel-2021-08-12}

- Add support for [card accounts](/ponto-connect/api/account). Credit cards accounts are currently available on ING LU and ING NL. More coming soon.

## `2021-06-23` {#rel-2021-06-23}

- Add support for [bulk payments](/ponto-connect/api/create-bulk-payment). Around 20 financial institutions in BE and NL are currently supported. More coming soon.
- Add a [redirection flow](/ponto-connect/workflows/payment-initiation) for [single](/ponto-connect/api/create-payment) and [bulk](/ponto-connect/api/create-bulk-payment) payments. It allows you to redirect your customer to the payment signing page right from your application by setting an optional `redirectUri` attribute when creating single and bulk payments.
- Add a new `paymentsActivated` attribute on the [/userinfo endpoint](/ponto-connect/api/get-user-info). It allows you to know if the user is allowed to sign payments or not.
- Added documentation on `remittanceInformation` and `creditorName` [restrictions](/ponto-connect/api/create-payment). It applies to single and bulk payments.

## `2021-02-17` {#rel-2021-02-17}

- Complete refactoring of the [authorization flow](/ponto-connect/workflows/access-authorization). Your customers can now create their Ponto account, link their bank accounts and grant you access to them in **one simple flow**.
- Added a new [onboarding details resource](/ponto-connect/api/onboarding-details). It allows you to simplify your customers’ onboarding even more by pre-filling the onboarding forms for them.

## `2020-12-03` {#rel-2020-12-03}

- Added a new [revoke account endpoint](/ponto-connect/api/revoke-account). It allows to remove an account from your integration. (The bank account will not be deleted from the Ponto account itself).
- The [revoke refresh token endpoint](/ponto-connect/api/revoke-token) now works even if the related organization is currently blocked. It allows you to be sure you wont be charged for that integration if we unblock the organization afterward (because they paid their outstanding invoices).
- Added a new [delete organization integration endpoint](/ponto-connect/api/delete-organization-integration). It provides an alternative method to revoke the integration (in addition to the [revoke refresh token endpoint](/ponto-connect/api/revoke-token)). This endpoint remains accessible with a [client access token](/ponto-connect/api/request-tokens), even if your refresh token is lost or expired.

## `2020-11-05` {#rel-2020-11-05}

- You can now upload your application logo on our developer portal. It will be shown to the end users during the authorization flow and on the integrations page on the Ponto dashboard.

## `2020-09-23` {#rel-2020-09-23}

- **\[Deprecation Warning\]** The mTLS client certificates and the ones used for [HTTP signatures](/fundamentals/security#http-signature) are now splitted in our developer portal. The previously issued certificates will still work for both use cases until their expiration (in at most 1 year). **Please make sure that your app is able to use two different certificates by the time these expires**. It is the case if you use one of our [client library](https://github.com/ibanity).
- **\[Deprecation Warning\]** We upgraded our [HTTP signature](/fundamentals/security#http-signature) algorithm to the [12th version of the draft RFC on HTTP signatures](https://datatracker.ietf.org/doc/html/draft-cavage-http-signatures-12). The previous one was based on the [9th version](https://tools.ietf.org/html/draft-cavage-http-signatures-09). While the previous implementation is still supported, it will be dropped in the next API version. Here are the main changes:
  - We now use `RSA-PSS` instead of the deprecated `RSA-256` signing algorithm.
  - You should use the `(created)` pseudo-header instead of the `Date` header to transmit the signature creation time. This solves issues when the framework you are using does not allow to change the Date header value or format.

## `2020-08-20` {#rel-2020-08-20}

- Add a new [OAuth2 userinfo resource](/ponto-connect/api/user-info) allowing to retrieve the Ponto organization’s id and name (by requesting a new scope).
- Add a [monthly usage of resource](/ponto-connect/api/usage) based on the organization’s id. (useful to automate your billing process of the Ponto usage).
- Add more attributes on the [account resource](/ponto-connect/api/account).
- New more attributes on the [transaction resource](/ponto-connect/api/transaction).

## `2020-05-14` {#rel-2020-05-14}

- Add support for [payment initiation requests](/ponto-connect/workflows/payment-initiation).
- You can now retrieve the list of [available financial institutions](/ponto-connect/api/list-organization-financial-institutions) on Ponto. (In addition to the previously existing [list of financial institutions in which an organization has accounts](/ponto-connect/api/list-organization-financial-institutions)).
- Replace the misleading **invalid_request** error code when the refresh token is not valid or already used. You will now receive the more specific **invalid_grant** OAuth2 error code instead.
- You can now [create new transactions in the sandbox accounts](/ponto-connect/api/create-financial-institution-transaction) you have access to. It allows you to create automated tests as well as to test more use cases like structured remittance informations, account balance updates,…

## `2020-02-20` {#rel-2020-02-20}

- You can now choose if you want to pay for your users’ usage or not when creating an application on our [developer portal](https://developer.isabel.eu/).

## `2019-10-23` {#rel-2019-10-23}

- The Java library does now support Ponto Connect.
- You do not have to provide the initial redirect uri when creating a new refresh token anymore.
- The number of `accountDetails` and `accountTransactions` synchronizations is now limited to one every 30 minutes via the Ponto Connect API.

## `2019-09-20` {#rel-2019-09-20}

- The [Ponto Connect product](/ponto-connect/overview) is now available on Isabel API Hub! Check the [documentation](/ponto-connect/overview) for more details.
