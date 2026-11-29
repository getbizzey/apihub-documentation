---
title: "Payment Initiation"
sidebar_position: 3
---

The diagram below depicts the operations required to create a bulk payment in the name of the linked user in Isabel 6.

## Step A

All API calls to Isabel Connect require a valid access token. You can create an access token through the [dedicated endpoint](/isabel-connect/api/isabel-connect). The `client_id` and the `client_secret` are provided to you during the activation process of your Isabel Connect application. The refresh token is the one you obtained during the [user linking process](/isabel-connect/workflows/user-linking).

## Step B

Create a bulk payment as described in our [API reference](/isabel-connect/api/create-bulk-payment-initiation-request). You should record the identifier of this payment object to check its status later.

## Step C

[Poll](/isabel-connect/api/get-bulk-payment-initiation-request) Isabel Connect using your bulk payment object identifier to monitor the status of your bulk payment initiation request. The possible statuses are listed below:

| Code | Definition |
|----|----|
| `not-processed` | The validation process is still ongoing and can take up to 30 minutes depending on the file size (on average 1 minute per megabyte). This status is not a final status. Please check the status again later. |
| `processed-ok` | Your bulk payment was uploaded in Isabel 6, pending the customer’s signature. This status is a final status. |
| `processed-warning` | Warnings were generated during the validation process. The intervention of your customer is required in Isabel 6 to continue the processing of the bulk payment. Note that if your bulk payment includes instructions for more than one debtor bank (i.e., more than one e-banking contracts are concerned in Isabel 6), only the Isabel 6 user who performed the [user linking](/isabel-connect/workflows/user-linking) can process the warnings and unblock your bulk payment in Isabel 6. This status is not a final status. Please check the status again later. |
| `processed-error` | A fatal error occurred during the validation process, which prevented your bulk payment from being uploaded in Isabel 6. This status is a final status. You can sign in to Isabel 6 and check why the validation failed. If necessary, you can then contact our support. |

## Step D

Your customer must log in to Isabel 6 to sign the bulk payment that you have created through the API. Your bulk payment will then be transferred to the bank for execution.

![Diagram of initiating a bulk payment in Isabel 6 with Isabel Connect](/img/docs/Bulk-Payment-Inititation-Flow.svg)
