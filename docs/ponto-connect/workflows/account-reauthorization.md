---
title: "Account Reauthorization"
sidebar_position: 4
---

The diagram below depicts the operations required to initiate the reauthorization of your customer’s bank account directly from your software. If your customer is acting as a [representative](/ponto-connect/overview#scene) for the organization owning the bank account ([how to know that?](/ponto-connect/integrations/lifecycle#managing-integrations-information)), your customer will not be able to complete this action since your customer does not possess the necessary bank credentials. Your customer can only complete this action for their own bank accounts. In general, Ponto displays an error message to the user if the user is not entitled to complete an action for a given bank account.

1.  All API calls to Ponto Connect require a valid access token. You can create an access token through the [dedicated endpoint](/ponto-connect/api/request-tokens). The `client_id` and the `client_secret` are provided in the security tab of your Ponto Connect product in your sandbox or live application in the Isabel API Hub developer portal. The refresh token is the one you obtained during the [Access Authorization](/ponto-connect/workflows/access-authorization) process, or the one you received with your latest access token.

2.  Create [an account reauthorization request](/ponto-connect/api/reauthorization-request) with the `redirectUri` attribute. You will receive a redirect link to Ponto’s authorization portal in the API response. You should redirect your customer to this link to let your customer perform the reauthorization of their bank account in Ponto. At the end of the reauthorization flow with the bank, we will redirect your customer to the `redirectUri` that you specified in your request. If you implemented our [webhooks](/fundamentals/webhooks) functionality and the event `account.reauthorized` in particular (see [the full list](/fundamentals/webhook-events) in our API reference), you will be notified of the completion of the bank account reauthorization flow.

    Remark: When you create an account reauthorization request, you must specify one and only one account `id` in the parameters of your request. However, it is possible that your customer will reauthorize more than one bank account in one go during the reauthorization process with the bank. You can therefore execute step 3 to verify the `authorizationExpirationExpectedAt` and the authorization status parameters of each one of your customer’s accounts.

3.  Collect the list of accounts of your customer as described in our [API reference](/ponto-connect/api/list-accounts) (see remark in step 2 above).

![Diagram of Ponto Connect account reauthorization flow](/img/docs/ponto_connect_account_reauthorization.svg)
