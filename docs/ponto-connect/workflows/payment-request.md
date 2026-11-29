---
title: "Payment request"
sidebar_position: 8
---

The diagram below depicts the operations required to create a payment request for an organization in Ponto

1.  All API calls to Ponto Connect require a valid access token. You can create an access token through the [dedicated endpoint](/ponto-connect/api/request-tokens). The `client_id` and the `client_secret` are provided in the security tab of your Ponto Connect product in your sandbox or live application in the Isabel API Hub developer portal. The refresh token is the one you obtained during the [Access Authorization](/ponto-connect/workflows/access-authorization) process, or the one you received with your latest access token.

2.  Create a [payment request](/ponto-connect/api/create-payment-request).

    - Option 1: Create a payment request **without** a redirection URI

      Use the `signingUri` property on the payment request to redirect the payer to the Ponto pay portal. After the payment request has successfully been completed, the payer is redirected back to the pay portal with a payment confirmation. You might want to record the identifier of this payment request object to check its status later.

    - Option 2: Create a payment request **with** a redirection URI

      Use the `signingUri` property on the payment request to redirect the payer to the Ponto pay portal. You will also receive the identifier of this payment request object, which you can use to check the status of your payment request later.

      At the end of the payment authentication flow with the bank, we will redirect the payer to the `redirectUri` that you specified in your request.

      This option will only be available after your customer has requested payments in Ponto and, except for the sandbox, Isabel has verified the details of your customer’s organization with official sources.

      Note that in both cases, the payment request `closedAt` attribute is empty until the signature flow is completed in Ponto.

3.  Poll Ponto Connect using your payment request object identifier to monitor the status of the [payment request](/ponto-connect/api/get-payment-request).

![Diagram of Ponto Connect payment request flow](/img/docs/ponto_connect_payment_request.svg)
