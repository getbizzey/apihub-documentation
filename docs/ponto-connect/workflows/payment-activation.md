---
title: "Payment Activation"
sidebar_position: 5
---

As specified in our [service description](/ponto-connect/overview#payment-initiation), your customer must request the activation of the payment initiation service for their organization to be able to sign the payments that your software prepares in Ponto (see our [Payment Initiation workflow](/ponto-connect/workflows/payment-initiation)). For an improved user experience, you can initiate the payment activation request flow directly from your software, as depicted in the diagram below.

Note that if your customer is acting as a [representative](/ponto-connect/overview#scene) for the related organization ([how to know that?](/ponto-connect/integrations/lifecycle#managing-integrations-information)), your customer will not be able to complete this action since your customer is not entitled to activate the payment service on behalf of the represented organization. Your customer can only complete this action for their own organizations. In general, Ponto displays an error message to the user if the user is not entitled to complete an action for a given organization.

1.  All API calls to Ponto Connect require a valid access token. You can create an access token through the [dedicated endpoint](/ponto-connect/api/request-tokens). The `client_id` and the `client_secret` are provided in the security tab of your Ponto Connect product in your sandbox or live application in the Isabel API Hub developer portal. The refresh token is the one you obtained during the [Access Authorization](/ponto-connect/workflows/access-authorization) process, or the one you received with your latest access token.

2.  Create a payment activation request [as described in our API reference](/ponto-connect/api/payment-activation-request). You will receive a redirect link to Ponto’s payment activation form in the API response. You should redirect your customer to this form, to let your customer fill in the required additional information about their organization’s legal representatives and beneficial owners, and request access to the payment initiation service. At the end of the payment activation request flow, we will redirect your customer to the `redirectUri` you specified in your request.

    Note that when using this endpoint in the sandbox, the redirection flow will work but the user will not be prompted to fill in additional information and request access to the payment initiation service, as this is enabled by default in the sandbox.

3.  Check the value of the `paymentsActivationRequested` attribute by using our [user info endpoint](/ponto-connect/api/get-user-info), to make sure that your customer’s request has been submitted correctly.

    **Remark**: until we have verified the additional information supplied at step 2:

    - Your customer will not be able to sign payments in Ponto.
    - Your software will not be able to create payments **with** a redirection URI.

To know if your customer’s details have been verified by Isabel and if the payment service has been activated, you can use our [user info endpoint](/ponto-connect/api/get-user-info) and check the value of the `paymentsActivated` attribute.

![Diagram of Ponto Connect payment activation flow](/img/docs/ponto_connect_payment_activation_request.svg)
