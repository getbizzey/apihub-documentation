---
title: "Payment Request Activation"
sidebar_position: 6
---

Your customer must request the activation of the payment request service for their organization to be able to request payments that your software prepares in Ponto (see our [Payment Request workflow](/ponto-connect/workflows/payment-request)).

Note that if your customer is acting as a [representative](/ponto-connect/overview#scene) for the related organization ([how to know that?](/ponto-connect/integrations/lifecycle#managing-integrations-information)), your customer will not be able to complete this action since your customer is not entitled to activate the payment service on behalf of the represented organization. Your customer can only complete this action for their own organizations. In general, Ponto displays an error message to the user if the user is not entitled to complete an action for a given organization.

To know if your customer’s details have been verified by Isabel and if the payment service has been activated, you can use our [user info endpoint](/ponto-connect/api/get-user-info) and check the value of the `paymentRequestsActivated` attribute.

## Request activation from your application

1. Obtain an access token for the customer's organization and check `paymentRequestsActivated` through [User Info](/ponto-connect/api/get-user-info).
2. If it is false, [create a payment request activation request](/ponto-connect/api/request-payment-request-activation) with your `redirectUri`.
3. Redirect the customer to the returned link to complete the activation request in Ponto.
4. After return, check `paymentRequestsActivated` again before enabling the payment-request feature. A redirect alone does not prove activation is complete.

Representatives cannot activate the service for an organization they represent; direct the organization itself to complete activation.
