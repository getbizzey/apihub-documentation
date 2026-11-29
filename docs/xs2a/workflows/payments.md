---
title: "Payment Initiation"
sidebar_position: 2
---

## Process {#payment-initiation-process}

The diagram below depicts the operations that you need to perform to initiate a single payment (one-off or periodic) or a bulk payment on behalf of your customer. In our plain scenario, the customer is requested to enter the debtor IBAN manually, and the financial institution requires an SCA. There are three main steps, in that process flow:

1.  Create the Customer Access Token ([learn more](/xs2a/security/customer-access-tokens)). We assume that you have not yet created one for this customer and application.

2.  Request the financial institution and the debtor Iban to your customer. You can [call the API](/xs2a/api/list-financial-institutions) to retrieve the list and details of financial institutions available in XS2A. You can then use the Customer Access Token to create a Single Payment Initiation Request ([one-off](/xs2a/api/create-payment-initiation-request) or [periodic](/xs2a/api/create-periodic-payment-initiation-request)) or a [Bulk Payment Initiation Request](/xs2a/api/create-bulk-payment-initiation-request). Finally, redirect your customer to the financial institution authorization process by using the returned redirection URL.

    ## Option 1: XS2A-Managed-Authorization-Flow

    By default, your customer is redirected to XS2A at the end of the authorization process with the financial institution, in order to exchange the authorization credentials. XS2A, in turn, redirects your customer back to your application.

    ## Option 2: TPP-Managed-Authorization-Flow:

    If you prefer to avoid the redirection of your customer to XS2A at the end of the authorization process with the financial institution, you can opt in favor of our **TPP-Managed-Authorization-Flow**. This alternative option provides a better user experience (especially if you have a mobile application) but implies more work on your frontend and backend implementations. You can activate this option by setting the `skipIbanityCompletionCallback` attribute, when creating the Single Payment Initiation Request (one-off or periodic) or the Bulk Payment Initiation Request. Thanks to this option, your customer is redirected straight back to your application at the end of the authorization process. In this scenario, your next action is then to create a Single Payment Initiation Request Authorization ([one-off](/xs2a/api/payment-initiation-request-authorization) or [periodic](/xs2a/api/periodic-payment-initiation-request-authorization)) or a [Bulk Payment Initiation Request Authorization](/xs2a/api/bulk-payment-initiation-request-authorization). Depending on the implementation of the financial institution, you might have to redirect again your customer to the financial institution, if the response payload contains a `Next Redirection URI`.

    **Important remark**: before you go live with the **TPP-Managed-Authorization-Flow** option, we must whitelist your redirection URI in the financial institutions’ domain. For that purpose, please inform us if you intend to use this alternative flow.

3.  At the very end of the authorization process, which includes the signature of the single (one-off or periodic) or bulk payment, your customer is redirected to your application. From that moment on, you can start polling XS2A to retrieve the status of your single ([one-off](/xs2a/api/get-payment-initiation-request) or [periodic](/xs2a/api/get-periodic-payment-initiation-request)) or [bulk](/xs2a/api/get-bulk-payment-initiation-request) payment initiation request.

**Good to know about bulk payments**:

- A bulk payment is a single payment instruction that includes multiple payments that are processed together by the bank.
- You can set the `batchBookingPreferred` attribute to request a batch entry for the sum of the amounts of all payments in the bulk. Otherwise, the bank will create a single entry per payment in the bulk. Note that this option is not supported by all the banks and that, when it is supported, it is processed in accordance with the agreement your customer has with their bank.

**Good to know about periodic payments**:

- A periodic payment is a recurring payment of the same amount, which will be executed by the financial institution at the specified frequency, from a start-date onward and until an end-date.
- A periodic payment must only be signed once by your customer.
- A periodic payment can only be edited and cancelled in your customer’s home banking channel, not via XS2A for the moment.

**Remark**: Following the processing of the single (one-off or periodic) or bulk payment initiation request by the financial institution and if the technical validations are successful, you will receive a first acknowledgement from XS2A. That indicates that your order was well received and that it will be further processed by the financial institution. You can then query XS2A for possible updates in the status of your order through the dedicated endpoint for single ([one-off](/xs2a/api/get-payment-initiation-request) or [periodic](/xs2a/api/get-periodic-payment-initiation-request)) or [bulk](/xs2a/api/get-bulk-payment-initiation-request) payment.

![Diagram of XS2A connecting your application to initiate payments from the financial institutions of your consenting customers](/img/docs/sequence_diagrams_xs2a_payment_initiation.svg)

## Possible Status Codes {#pir-status-codes}

When polling XS2A to retrieve the status of your single (one-off or periodic) or bulk payment initiation request, there are several possible codes, defined in the table below.

| Code | ISO 20022 Definition |
|----|----|
| accepted-customer-profile | Preceding check of technical validation was successful. Customer profile check was also successful. |
| accepted-settlement-completed | Settlement on the debtor’s account has been completed. Usage: this can be used by the first agent to report to the debtor that the transaction has been completed. **Warning:** this status is provided for transaction status reasons, not for financial information. It can only be used after bilateral agreement. |
| accepted-settlement-in-process | All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution. |
| accepted-technical-validation | Authentication and syntactical and semantical validation are successful. |
| accepted-with-change | Instruction is accepted but a change will be made, such as date or remittance not sent. |
| accepted-without-posting | Payment instruction included in the credit transfer is accepted without being posted to the creditor customer’s account. |
| accepted-funds-checked | Preceding check of technical validation and customer profile was successful, and an automatic funds check was positive. |
| cancelled | Payment initiation has been cancelled before execution, but after accepted-settlement-in-process status has been set (the payment initiation has already been successfully signed). Note that only future dated payments can be cancelled. |
| partial-acceptance | Specific to the bulk payment. Several transactions have been accepted, whereas several transactions have not yet achieved an ‘accepted’ status. |
| pending | Payment initiation or individual transaction included in the payment initiation is pending. Further checks and status update will be performed. |
| received | Payment initiation has been received by the receiving agent. |
| rejected | Payment initiation or individual transaction included in the payment initiation has been rejected. |
| unknown | The bank has returned an unexpected status. Please contact our support. |
| waiting-for-signature | Payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful. |

## Monitor completion with webhooks

Subscribe to the `xs2a.paymentInitiationRequest.authorizationCompleted` and `xs2a.paymentInitiationRequest.statusUpdated` events to follow single payments. Bulk and periodic payments have corresponding `xs2a.bulkPaymentInitiationRequest.*` and `xs2a.periodicPaymentInitiationRequest.*` events. On receipt, retrieve the resource using its GET endpoint and update your local state. See [webhook verification and delivery handling](/fundamentals/webhooks).

Authorization completion indicates the signature flow completed. Use the payment status to determine the bank's processing outcome; avoid treating every accepted status as settled funds. If polling, use bounded intervals and a timeout with a pending state rather than creating another payment.
