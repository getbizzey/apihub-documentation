---
title: "Billing"
sidebar_position: 2
---

As a Ponto Connect partner, you want to optimize the service costs for you and your customers.

The purpose of this section is to explain how we charge the usage of an integration and how you can eventually impact the billing of an integration.

Note that the billing principles are the same irrespective of the paying model you selected when you activated your Ponto Connect product. You may indeed have chosen to pay yourself the service costs for your customers or to let Isabel invoice your customers directly.

We run the billing process at the beginning of each month. The charge is calculated for the passed month for each integration based on the usage of the account information and payment initiation services.

During the billing, the integrations that the customers have created as a representative [are handled as any other integration](https://documentation.myponto.com/en/general/representing#what-is-the-cost-of-a-mandate).

## Billing of the Account Information Service {#billing-ais}

We calculate the service costs (=billing) for a given integration based on the number of bank accounts that the customer has linked to this integration in Ponto during the month.

Financial institutions that are marked as “experimental” in Ponto are free of charge. We only modify this status when we have enough confidence that the connection with the financial institutions is stable. The usage related to financial institutions marked as “experimental” in Ponto is not reported in [our service usage endpoint](#billing-usage).

We only bill active integrations. An active integration is an integration that has not been explicitly revoked as described [in this section](/ponto-connect/faq#how-can-i-revoke-an-integration). **Note that if your refresh token is expired, we still consider the related integration as active**. Don’t forget to check [our best practices](/ponto-connect/integrations/lifecycle) related to the management of your integrations for additional information.

We charge bank accounts prorata temporis, which means that if a bank account is removed from an integration or if an integration is revoked, the service costs are still calculated until that day.

If you want to stop the billing of your customer integration (for example if you stop your business relationship with your customer or if your customer disconnects Ponto in your software), you should therefore:

- Revoke your customer integration ([Learn how you can revoke an integration](/ponto-connect/faq#how-can-i-revoke-an-integration))
- Remove the bank accounts from the scope of your customer integration by [using our dedicated endpoint](/ponto-connect/api/revoke-account).

Note that your customer also controls these resources via their Ponto dashboard, through which they can add or remove bank accounts from your integration and revoke your integration entirely. You can keep an eye at the list of bank accounts that you can access through your customer integration by calling [our dedicated endpoint](/ponto-connect/api/list-accounts).

**Important remark**: pay special attention to use cases where your customer stops using your software or disconnects Ponto in your software without revoking your integration in Ponto, or without at least removing their bank accounts from your integration in Ponto. In such scenario the billing process will continue until you or your customer [explicitly revoke the integration](/ponto-connect/faq#how-can-i-revoke-an-integration) or remove all bank accounts from the integration.

## Billing of the Payment Initiation Service {#billing-pis}

We calculate the service costs (=billing) for a given integration based on:

- The number of single payments you created in Ponto through this integration during the month
- The number of bulk payments you created in Ponto through this integration during the month

You therefore directly control the costs of this service from your software.

## Monitoring the Service Costs {#billing-usage}

You can keep an eye on the service costs for your customer integration by calling [our service usage endpoint](/ponto-connect/api/get-organization-usage). This endpoint provides the usage of your integration by the provided `organization_id` during a given month.

You need a `client_access_token` and the `organization_id` related to your customer integration to use this endpoint. These parameters therefore allow you to access the information you need even if your refresh token is revoked or expired.

- It is [good practice](/ponto-connect/integrations/lifecycle) to record the organization id of customer integration as soon as your customer has completed the [access authorization flow](/ponto-connect/workflows/access-authorization). Learn more about [how to recuperate the `organization_id`](/ponto-connect/integrations/lifecycle#managing-integrations-information) related to your customer integration. Note that if your customer has created the integration as a [representative](/ponto-connect/overview#scene), the `organization_id` is the one of the represented organization.
- To request your client access token, you must simply call [this endpoint](/ponto-connect/api/request-tokens).
