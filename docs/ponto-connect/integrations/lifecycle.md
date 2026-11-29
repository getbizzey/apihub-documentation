---
title: "Lifecycle"
sidebar_position: 1
---

The purpose of this section is to facilitate the day-to-day management of your set of integrations.

An integration is a connection between your software and the Ponto account of your customer. It is linked to one organization in Ponto. Your customer can create several integrations with your software if your customer has several organizations in Ponto. The scope of processing of an integration depends on the bank accounts selected by your customer in Ponto for the related organization.

It is important to understand how integrations work in Ponto Connect for the following reasons:

1.  To support your customers if they encounter issues with their Ponto integration in your software.
2.  To keep your dataset clean.
3.  To minimize the service costs ([please refer to our billing section](/ponto-connect/integrations/billing))

To properly administrate your set of integrations, we advise you to:

1.  Master the integration lifecycle by carefully reviewing the following paragraphs in this section

    - How are integrations [created](#managing-integrations-create)
    - How are [bank accounts](#managing-integrations-accounts) connected and disconnected from integrations
    - When are integrations [disabled](#managing-integrations-delete)
    - How [webhooks](#managing-integrations-webhooks) can help you monitor the lifecycle of your integrations

2.  Record in your dataset [the relevant attributes](#managing-integrations-information) of your customer integration thanks to our [user info endpoint](/ponto-connect/api/user-info).

## Creation of an Integration {#managing-integrations-create}

A fully functional integration is materialized by a valid refresh token. You receive your initial refresh token after your customer has completed the [access authorization process](/ponto-connect/workflows/access-authorization), and you receive a new refresh token each time you call our API [to obtain an access token](/ponto-connect/api/request-tokens). With your access tokens, you can then collect your customer’s [account information](/ponto-connect/workflows/account-information#fetching-account-information-from-ponto) or [create payments](/ponto-connect/workflows/payment-initiation) in Ponto, for the bank accounts [added to the scope of your integration](#managing-integrations-accounts) by your customer.

Keep in mind that a refresh token expires after 90 days, and that it can be revoked explicitly [by your software or by your customer](#managing-integrations-delete). If this happens, your integration is disabled and the connection between your software and the Ponto account of your customer [must be recreated](/ponto-connect/workflows/access-authorization) if necessary.

[Learn more about tokens](#managing-integrations-tokens).

## Bank Accounts {#managing-integrations-accounts}

Your customer can add or remove bank accounts from the scope of your integration at any time, from their Ponto dashboard. You will not be notified of these events unless you make use of our [webhooks](/ponto-connect/integrations/lifecycle#managing-integrations-webhooks). You can also access the list of bank accounts in the scope of your integration [by calling our API](/ponto-connect/api/list-accounts) at your discretion.

To remove yourself bank accounts from the scope of an integration, [use our dedicated endpoint](/ponto-connect/api/revoke-account).

## Disabled Integrations {#managing-integrations-delete}

Your customer integration can be disabled in the following scenarios:

1.  **Your refresh token is expired**

    This happens when your software has not used this refresh token to access the Ponto account of your customer since at least 90 days. In this scenario, your customer must redo the [authorization flow](/ponto-connect/workflows/access-authorization) to restore your access to their Ponto account. Note that this action will not affect the bank accounts [that were added in the scope of your integration](#managing-integrations-accounts) by your customer in Ponto.

    If you or your customer happen to have no wishes to restore this integration, you must delete the integration to stop the [billing](/ponto-connect/integrations/billing) process. However, at this stage, you cannot use [our standard method](/ponto-connect/workflows/access-revocation) because it requires an active token. Therefore, you need to use the method described [in this FAQ item](/ponto-connect/faq#how-can-i-revoke-an-integration-if-my-refresh-token-is-expired).

2.  **Your refresh token is not expired but your customer revokes your integration from their Ponto dashboard**

    If your customer revokes your integration in Ponto, we immediately invalidate your refresh token and the [billing](/ponto-connect/integrations/billing) process is stopped. Consequently, you will receive an error message the next time you will try to access the Ponto account of your customer with your refresh token. In this scenario, you can ask your customer to redo the [authorization flow](/ponto-connect/workflows/access-authorization) if they want to restore your access to their Ponto account. You should delete the invalidated token from your dataset.

3.  **Your refresh token is not expired but you revoke your customer integration**

    You may decide to revoke your customer integration for example if you stop your business relationship with your customer, or if your customer is disconnecting Ponto in your software. Please follow the procedure described [in this FAQ item](/ponto-connect/faq#how-can-i-revoke-an-integration).

4.  **Your customer organization was blocked by our support team**

    This can happen for example in case of unpaid invoices for an organization. If it is the case, you will receive an explicit error code in the response to your API calls and we invite you to [contact our service desk](/support/service-desk).

## Recording Relevant Information About your Customer Integration {#managing-integrations-information}

As explained [in our introduction](/ponto-connect/integrations/lifecycle), we advise you to use our [user info endpoint](/ponto-connect/api/user-info) to collect important information about your customer integration and organization in Ponto.

You may need this information during the lifecycle of your integration, especially in the following circumstances:

- When you want to know if your customer is accessing the organization’s data through this integration as a [representative](/ponto-connect/overview#scene). In this case the `representativeOrganizationName` & `representativeOrganizationId` attributes will be populated with your customer’s details.
- At the end of the [access authorization process](/ponto-connect/workflows/access-authorization) to recuperate the organization id (`sub` attribute) of your customer in Ponto (or of the represented organization, if your customer has created the integration as a [representative](/ponto-connect/overview#scene)). This information is crucial if you need to revoke an integration and your [refresh token is invalid](#managing-integrations-delete) (learn more [in this FAQ item](/ponto-connect/faq#how-can-i-revoke-an-integration-if-my-refresh-token-is-expired)). You also need the organization id to query our usage endpoint as described [in this section](/ponto-connect/integrations/billing#billing-usage).
- When you want to initiate payments ([learn more](/ponto-connect/overview#payment-initiation)), but you don’t know if we already activated the payment service for your customer (or for the represented organization, if your customer has created the integration as a [representative](/ponto-connect/overview#scene)).
- When you want to know if your customer (or the represented organization, if your customer has created the integration as a [representative](/ponto-connect/overview#scene)) has already completed our onboarding process (`onboardingComplete` attribute).

**Important note**: don’t forget to include the `name` scope in your [authorization URL](/ponto-connect/workflows/access-authorization#access-authorization-step-2) to include the additional information in the response of the [user info endpoint](/ponto-connect/api/user-info). If you do not include the `name` scope you will only receive the organization id (`sub` attribute) in the response.

## Token Basics {#managing-integrations-tokens}

You will find in this section useful tips about the usage of tokens with Ponto Connect:

- [Access tokens](/ponto-connect/api/request-tokens) are valid for 30 minutes.
- Refresh and access tokens are linked to organizations in Ponto, not to customers.
- One and only one refresh token is valid for your app (Oauth2 client) per organization.
- A refresh token can be used only once. Once used, it is immediately invalidated and you receive a new refresh token in exchange.
- You must use the refresh token before it expires (within 90 days), but you can refresh them indefinitely.
- As refresh tokens are only valid once, you should avoid race conditions in your code that would try to use the same refresh token in parallel. If you have multiple distributed workers, you will need a distributed mutex around the refreshing procedure. The same access token can then be used by several workers to fetch the account data or to initiate payments.
- Pro tip: Make sure that the refresh token is renewed outside of the main database transaction. Otherwise, a bug in your code parsing the account information might rollback the DB transaction and forget the new refresh token.
- When a refresh token is revoked or invalidated, or its replacement is lost after rotation, your customer must redo the [access authorization process](/ponto-connect/workflows/access-authorization) to restore your access.

## Webhooks {#managing-integrations-webhooks}

We have listed below the different events related to the management of your set of integrations. You will find additional information about webhooks [in this section](/fundamentals/webhooks). You will find a description of these events in our [event catalogue](/fundamentals/webhook-events).

- `integration.created`
- `integration.revoked`
- `integration.accountAdded`
- `integration.accountRevoked`
- `organization.blocked`
- `organization.unblocked`
