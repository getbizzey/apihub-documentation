---
title: Webhook events
description: XS2A and Ponto Connect events and how to use them in your integration.
---

Subscribe to the events relevant to your product in the Developer Portal. Use `data.type` to identify the event, verify the [signature](/fundamentals/webhooks#security), and retrieve the related resource when you need its current state.

## XS2A

| Event | When it is sent | Payload |
| --- | --- | --- |
| `xs2a.account.detailsUpdated` | A webhook payload delivered whenever a synchronization completes which updates details related to an account, such as the balance. | [Payload](/xs2a/api/schemas/accountdetailsupdated) |
| `xs2a.account.transactionsCreated` | A webhook payload delivered whenever a synchronization completes which has created transactions for an account. | [Payload](/xs2a/api/schemas/accounttransactionscreated) |
| `xs2a.account.transactionsDeleted` | A webhook payload delivered whenever transactions have been deleted from an account. | [Payload](/xs2a/api/schemas/accounttransactionsdeleted) |
| `xs2a.account.transactionsUpdated` | A webhook payload delivered whenever a synchronization completes which has updated transactions for an account. | [Payload](/xs2a/api/schemas/accounttransactionsupdated) |
| `xs2a.account.pendingTransactionsCreated` | A webhook payload delivered whenever a synchronization completes which has created pending transactions for an account. | [Payload](/xs2a/api/schemas/accountpendingtransactionscreated) |
| `xs2a.account.pendingTransactionsUpdated` | A webhook payload delivered whenever a synchronization completes which has updated pending transactions for an account. | [Payload](/xs2a/api/schemas/accountpendingtransactionsupdated) |
| `xs2a.synchronization.failed` | A webhook payload delivered whenever a synchronization fails. | [Payload](/xs2a/api/schemas/synchronizationfailed) |
| `xs2a.synchronization.succeededWithoutChange` | A webhook payload delivered whenever a synchronization succeeds but does not change any account details or transactions. | [Payload](/xs2a/api/schemas/synchronizationsucceededwithoutchange) |
| `xs2a.bulkPaymentInitiationRequest.authorizationCompleted` | A webhook payload delivered whenever a bulk payment initiation request signature is completed. | [Payload](/xs2a/api/schemas/bulkpaymentinitiationrequestauthorizationcompleted) |
| `xs2a.bulkPaymentInitiationRequest.statusUpdated` | A webhook payload delivered whenever a bulk payment initiation request status changed. | [Payload](/xs2a/api/schemas/bulkpaymentinitiationrequeststatusupdated) |
| `xs2a.paymentInitiationRequest.authorizationCompleted` | A webhook payload delivered whenever a payment initiation request signature is completed. | [Payload](/xs2a/api/schemas/paymentinitiationrequestauthorizationcompleted) |
| `xs2a.paymentInitiationRequest.statusUpdated` | A webhook payload delivered whenever a payment initiation request status changed. | [Payload](/xs2a/api/schemas/paymentinitiationrequeststatusupdated) |
| `xs2a.periodicPaymentInitiationRequest.authorizationCompleted` | A webhook payload delivered whenever a periodic payment initiation request signature is completed. | [Payload](/xs2a/api/schemas/periodicpaymentinitiationrequestauthorizationcompleted) |
| `xs2a.periodicPaymentInitiationRequest.statusUpdated` | A webhook payload delivered whenever a periodic payment initiation request status changed. | [Payload](/xs2a/api/schemas/periodicpaymentinitiationrequeststatusupdated) |

## Ponto Connect

| Event | Application action |
| --- | --- |
| `pontoConnect.account.detailsUpdated` | Refresh stored account details and balances |
| `pontoConnect.account.transactionsCreated` | Retrieve newly available transactions |
| `pontoConnect.account.transactionsUpdated` | Update previously imported transactions |
| `pontoConnect.synchronization.failed` | Inspect the synchronization error and keep the last successful data |
| `pontoConnect.synchronization.succeededWithoutChange` | Record synchronization completion without reimporting unchanged data |
| `pontoConnect.account.reauthorized` | Refresh the account's authorization state |
| `pontoConnect.integration.created` | Record the new integration and organization context |
| `pontoConnect.integration.revoked` | Stop using its credentials and update the connection state |
| `pontoConnect.integration.accountAdded` | Refresh the integration's account list |
| `pontoConnect.integration.accountRevoked` | Remove that account from active synchronization |
| `pontoConnect.organization.blocked` | Suspend operations for the organization and inspect the reason |
| `pontoConnect.organization.unblocked` | Reconcile the integration state before resuming operations |

Ponto account data events include organization context where documented. See [account synchronization](/ponto-connect/workflows/account-information) and [integration lifecycle](/ponto-connect/integrations/lifecycle#managing-integrations-webhooks).

## Processing rules

Persist the event's `data.id` as your deduplication key within the application/product context. The signature JWT's `jti` identifies a signed delivery and serves a different purpose. Notifications may be duplicated or arrive out of order; retrieve current resource state rather than assuming the arrival order is authoritative.
