---
title: "Account Information"
sidebar_position: 3
---

## Synchronization of account information in Ponto

![Diagram of the different synchronization models](/img/docs/ponto_connect_synchronization_models-q1AofN-G.svg)

A synchronization is the action of collecting the new [account information](/ponto-connect/overview#account-information) of your customer from their financial institution. Ponto triggers the synchronization of your customer’s account information at different moments, in compliance with PSD2 regulatory technical standards (PSD2 RTS):

- When your customer links an account to Ponto.
- When your customer reauthorizes an account in Ponto dashboard.
- When your customer refreshes their account information in Ponto dashboard.
- When your customer signs into Ponto dashboard.
- Four times a day in the background. Use webhook events and the last successful synchronization timestamp to determine data freshness; the published schedule does not specify its timezone.

Optionally, you can also trigger yourself additional account information synchronizations [through our API](/ponto-connect/api/create-synchronization), **provided that your customer is actively using your software when you send your request**. In this case, you shall evidence the presence of your customer by passing their genuine IP address in your synchronization request. Using a fake IP address or executing this call without your customer being present goes against the principles of PSD2 RTS and is considered as an infringement of our Special Terms and Conditions for Ponto Connect Partner Service. Such behavior may therefore lead to the blocking of your application in Isabel API Hub. Please refer to the [Initiating a synchronization request from your software](#initiating-synchronization-requests) section if you want to initiate a synchronization yourself following an active request of your customer.

## Fetching account information from Ponto

As specified in [our synchronization model](#synchronization-of-account-information-in-ponto), Ponto regularly refreshes the account information of your customer as illustrated in step 1.

You can fetch your customer’s account information from Ponto whenever you want to. However, as emphasized in step 2, we recommend the use of our [webhooks](/fundamentals/webhooks) functionality to be notified of the outcome of the synchronizations triggered by Ponto in the background (`accountDetails` in our example). This will allow you to avoid calling the API repeatedly while there are no new data for you to collect in Ponto. Please refer to the [Webhooks](#webhooks) section for a list of the available events for Ponto Connect account information.

If you don’t want to use webhooks, we invite you to take into consideration the moments at which Ponto [synchronizes in the background](#synchronization-of-account-information-in-ponto) before calling the API as in step 3. Schedule reads around your data-freshness needs and inspect the latest successful synchronization timestamp. Background processing time can vary. Check the latest successful synchronization timestamp before presenting the data as fresh.

All API calls to Ponto Connect require a valid access token. You can create an access token through the [dedicated endpoint](/ponto-connect/api/request-tokens). The `client_id` and the `client_secret` are provided in the security tab of your Ponto Connect product in your sandbox or live application in the Isabel API Hub developer portal. The refresh token is the one you obtained during the [Access Authorization](/ponto-connect/workflows/access-authorization) process, or the one you received with your latest access token. In our example, you collect the list of accounts and their balances, as described in our [API reference](/ponto-connect/api/list-accounts)

**Note** that Ponto Connect always responds with the data resulting from the execution of the latest successful synchronization. The timestamp of this latest successful synchronization is also passed in the response.

![Diagram of fetching account information without an active request](/img/docs/ponto_connect_fetching_without_active_request.svg)

**Remark about pending transactions:**

If the bank supports it (refer to attribute the `pendingTransactionsAvailable` [in the Financial Institution object](/ponto-connect/api/financial-institution)), you can [list the pending transactions](/ponto-connect/api/list-pending-transactions) of an account. This option gives you visibility on transactions that have not been entirely processed by the bank yet, but that are already impacting the available balance of the account (positively or negatively). Pending transactions are particularly useful when your software recalculates the balance of the account based on the transaction history.

Tips:

1.  The pending transactions are provided only for information purposes. You shall not consider them in your bookkeeping.
2.  After processing by the bank, a pending transaction disappears from the list and is converted into a [booked transaction](/ponto-connect/api/list-transactions), with a different identifier. It is not possible to link a pending transaction with the corresponding booked transaction.
3.  You should delete the pending transactions stored in your system each time you list them again for an account. These transactions are volatile, and you should therefore reset your list every time.
4.  The execution date of a pending transaction might be NULL if the bank has not yet planned its processing.

## Initiating a synchronization request from your software {#initiating-synchronization-requests}

[If your customer is actively requesting it in your software](#synchronization-of-account-information-in-ponto), you can trigger yourself an account information synchronization. The diagram below depicts the operations that you need to perform to collect the account information of your customer in this case:

1.  All API calls to Ponto Connect require a valid access token. You can create an access token through the [dedicated endpoint](/ponto-connect/api/request-tokens). The `client_id` and the `client_secret` are provided in the security tab of your Ponto Connect product in your sandbox or live application in the Isabel API Hub developer portal. The refresh token is the one you obtained during the [Access Authorization](/ponto-connect/workflows/access-authorization) process, or the one you received with your latest access token.

2.  Create an account information synchronization as described in our [API reference](/ponto-connect/api/create-synchronization) to trigger the retrieval of your customer’s account information by Ponto, from the financial institution. You might want to record the identifier of this synchronization object for later.

3.  With this option, you make use of our [webhooks](/fundamentals/webhooks) functionality to be notified of the outcome of your synchronization (`accountDetails` in our example). This allows you to avoid calling the API repeatedly while the processing of your synchronization request is not yet completed in Ponto. Please refer to [this section](#webhooks) for a list of the available events for Ponto Connect.

4.  If you don’t want to use webhooks and prefer to monitor the status of your account information synchronization yourself, use this option to poll Ponto Connect as described in our [API reference](/ponto-connect/api/get-synchronization) by providing your synchronization object identifier. Once the synchronization is completed, you can collect your customer’s account information in Ponto.

5.  In our example, you collect the list of accounts and their balances, as described in our [API reference](/ponto-connect/api/list-accounts). **Note** that Ponto Connect always responds with the data resulting from the execution of the latest successful synchronization. The timestamp of this latest successful synchronization is also passed in the response.

![Diagram of the partner initiating a synchronization request](/img/docs/ponto_connect_fetching_with_active_request-RFBr-zep.svg)

## Webhooks

You will find detailed information about webhooks [at this section](/fundamentals/webhooks). You can configure the [available Ponto Connect events](/fundamentals/webhook-events) for your application via [your developer portal](https://developer.isabel.eu).

## Multi-currency accounts

Ponto supports multi-currency accounts. As a result, you might have to deal with several [account resources](/ponto-connect/api/account) sharing the same `reference` (e.g. IBAN), but uniquely identifiable thanks to their `currency`.
