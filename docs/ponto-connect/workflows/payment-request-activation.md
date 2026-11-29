---
title: "Payment Request Activation"
sidebar_position: 6
---

Your customer must request the activation of the payment request service for their organization to be able to request payments that your software prepares in Ponto (see our [Payment Request workflow](/ponto-connect/workflows/payment-request)).

Note that if your customer is acting as a [representative](/ponto-connect/overview#scene) for the related organization ([how to know that?](/ponto-connect/integrations/lifecycle#managing-integrations-information)), your customer will not be able to complete this action since your customer is not entitled to activate the payment service on behalf of the represented organization. Your customer can only complete this action for their own organizations. In general, Ponto displays an error message to the user if the user is not entitled to complete an action for a given organization.

To know if your customer’s details have been verified by Isabel and if the payment service has been activated, you can use our [user info endpoint](/ponto-connect/api/get-user-info) and check the value of the `paymentRequestsActivated` attribute.
