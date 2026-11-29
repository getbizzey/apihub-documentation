---
title: "Ponto Connect FAQ"
sidebar_label: "FAQ"
---

## Which financial institutions can I access through Ponto Connect?

Please refer to [our reach page](https://myponto.com/en/reach).

We are continuously working on adding new financial institutions to our portfolio.

At run time, your application can fetch the list of financial institutions connected to Ponto Connect and their details via [the list financial institutions endpoint](/ponto-connect/api/list-organization-financial-institutions).

## My favorite financial institution is not yet available through Ponto Connect. What can I do?

Under certain conditions, we can create new connectors on demand, if this demand is popular across our customers. However, it is likely that your favorite financial institution is already on our roadmap. The pace at which Ponto Connect extends its reach is obviously highly dependent on the availability (and quality) of the API interfaces of the EU financial institutions.

For more information, please get in touch [with our Service Desk](/support/service-desk).

Please refer to [our reach page](https://myponto.com/en/reach) for an overview of all our financial institutions.

## What is an integration?

An integration is a [connection](https://documentation.myponto.com/integrations-in-a-nutshell) between your software and the Ponto account of your customer.

You literally create an integration in the Ponto account of your customer by completing the [access authorization process](/ponto-connect/workflows/access-authorization). At the end of the process, you receive a refresh token that allows you to access the Ponto account of your customer on their behalf, [for the authorized scopes](/ponto-connect/workflows/access-authorization#access-authorization-step-2).

Note that:

- Your customer selects the bank accounts that you can access through your integration for [account information](/ponto-connect/overview#account-information) and [payment initiation](/ponto-connect/overview#payment-initiation) via their [Ponto dashboard](https://dashboard.myponto.com/sign-in). They can add or remove accounts from your integration at any time.
- Your customer can revoke your integration at any time in Ponto via their dashboard.

[Learn more about Ponto Connect integrations](/ponto-connect/integrations/lifecycle).

At the beginning of the month, we bill integrations based on the number of bank accounts that your customer has linked to this integration during the previous month (prorata temporis).

If you initiate payments, we also charge:

- The number of payments you created through this integration during the previous month.
- The number of bulk payments you created through this integration during the previous month.

[Learn more about how we bill integrations](/ponto-connect/integrations/billing) in Ponto Connect.

## When should I revoke an integration?

You should revoke your customer integration in the following circumstances:

- When your customer is not using your software anymore or is disconnecting their Ponto account in your software.
- When your refresh token has expired and you want to stop the [billing](/ponto-connect/integrations/billing) process for this integration.

See [this FAQ item](/ponto-connect/faq#how-can-i-revoke-an-integration) to understand how you can revoke an integration.

[Learn more best practices related to the management of your integrations](/ponto-connect/integrations/lifecycle).

## How can I revoke an integration?

The best option is to use a client access token and the organization id of your customer integration [to revoke an integration](/ponto-connect/api/delete-organization-integration).

To request your client access token, you can simply call [this endpoint](/ponto-connect/api/request-tokens).

**Important**: it is [good practice](/ponto-connect/integrations/lifecycle#managing-integrations-information) to record the organization id of your customer integration **as soon as your customer has completed the** [access authorization flow](/ponto-connect/workflows/access-authorization).

Note that your customer can also revoke your integration directly from their Ponto dashboard.

[Learn more best practices related to the management of your integrations](/ponto-connect/integrations/lifecycle).

## How can I revoke an integration if my refresh token is expired?

The rules of thumb is you cannot revoke a refresh token via [the classical method](/ponto-connect/workflows/access-revocation) if the resource is expired.

So in this case your only option is to use the method described [in this FAQ item](/ponto-connect/faq#how-can-i-revoke-an-integration).
