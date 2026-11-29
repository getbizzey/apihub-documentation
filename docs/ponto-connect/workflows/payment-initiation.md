---
title: "Payment Initiation"
sidebar_position: 7
---

The diagram below depicts the operations required to create a single or a bulk payment for an organization in Ponto

1.  All API calls to Ponto Connect require a valid access token. You can create an access token through the [dedicated endpoint](/ponto-connect/api/request-tokens). The `client_id` and the `client_secret` are provided in the security tab of your Ponto Connect product in your sandbox or live application in the Isabel API Hub developer portal. The refresh token is the one you obtained during the [Access Authorization](/ponto-connect/workflows/access-authorization) process, or the one you received with your latest access token.

2.  Create a [single](/ponto-connect/api/create-payment) or [bulk](/ponto-connect/api/create-bulk-payment) payment.

    - Option 1: Create a single or a bulk payment **without** a redirection URI

      Your customer or the represented organization ([learn more about Ponto representatives](/ponto-connect/overview#scene)) must log in to Ponto to sign the single or bulk payment that you have created through the API. You might want to record the identifier of this payment object to check its status later.

    - Option 2: Create a single or a bulk payment **with** a redirection URI

      If you provide the optional `redirectUri` attribute when you create the single or bulk payment, you will receive a redirect link to Ponto’s authorization portal in the API response. You will also receive the identifier of this payment object, which you can use to check the status of your payment later.

      You should redirect your customer to this link to let your customer sign the payment immediately in Ponto. At the end of the payment authentication flow with the bank, we will redirect your customer to the `redirectUri` that you specified in your request. Note that if your customer is acting as a [representative](/ponto-connect/overview#scene) for the related organization ([how to know that?](/ponto-connect/integrations/lifecycle#managing-integrations-information)), your customer will not be able to complete this action since your customer is not entitled to sign payments on behalf of the represented organization. Your customer can only complete this action for their own organizations. In general, Ponto displays an error message to the user if the user is not entitled to complete an action for a given organization.

      This option will only be available after your customer has requested payments in Ponto and, except for the sandbox, Isabel has verified the details of your customer’s organization with official sources.

      Note that in both cases, the single or bulk payment has the status `unsigned` until the signature flow is initiated in Ponto.

3.  Poll Ponto Connect using your payment object identifier to monitor the status of the [single](/ponto-connect/api/get-payment) or [bulk](/ponto-connect/api/get-bulk-payment) payment. The possible statuses are listed below. A final status indicates that the bank has completed the processing of your payment initiation request. A transitional status indicates that we have not yet received a final status from the bank.

| Code | Status type | Definition |
|----|----|----|
| unsigned | Transitional | Awaiting signature in Ponto. |
| accepted-customer-profile | Final | Preceding check of technical validation was successful. Customer profile check was also successful. |
| accepted-settlement-completed | Final | Settlement on the debtor’s account has been completed. Usage: this can be used by the first agent to report to the debtor that the transaction has been completed. **Warning:** this status is provided for transaction status reasons, not for financial information. It can only be used after bilateral agreement. |
| accepted-settlement-in-process | Final | All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution. |
| accepted-technical-validation | Transitional | Authentication and syntactical and semantical validation are successful. |
| accepted-with-change | Final | Instruction is accepted but a change will be made, such as date or remittance not sent. |
| accepted-without-posting | Final | Payment instruction included in the credit transfer is accepted without being posted to the creditor customer’s account. |
| accepted-funds-checked | Transitional | Preceding check of technical validation and customer profile was successful, and an automatic funds check was positive. |
| received | Transitional | Payment initiation has been received by the receiving agent. |
| pending | Transitional | Payment initiation or individual transaction included in the payment initiation is pending. Further checks and status update will be performed. |
| rejected | Final | Payment initiation or individual transaction included in the payment initiation has been rejected. |
| waiting-for-signature | Transitional | Payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful. |
| cancelled | Final | Payment initiation has been cancelled before execution, but after accepted-settlement-in-process status has been set (the payment initiation has already been successfully signed). Note that only future dated payments can be cancelled. |
| partial-acceptance | Transitional | Specific to the bulk payment. Several transactions have been accepted, whereas several transactions have not yet achieved an ‘accepted’ status. |
| unknown | Unknown | The bank has returned an unexpected status. Please contact our support. |

![Diagram of Ponto Connect payment initiation flow](/img/docs/ponto_connect_payment_flow.svg)

Some remarks about bulk payments:

- A bulk payment is a single payment instruction that includes multiple payments that are processed together by the bank.
- We currently support SEPA bulk payments only. This means that the currency of the ordering account must be EUR, that the currency of each payment in the bulk must be EUR, and that the creditor account of each payment in the bulk must be a valid IBAN in the SEPA.
- You can add up to a thousand (1000) payments in a bulk.
- You can set the `batchBookingPreferred` attribute to request a batch entry for the sum of the amounts of all payments in the bulk. Otherwise, the bank will create a single entry per payment in the bulk.
