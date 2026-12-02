---
title: Choose your integration
description: Compare Isabel API Hub products by use case, customer requirements and sandbox availability.
---

Choose the service that matches your users and the data or payment flow you need. Each product has its own activation and credentials in the [Developer Portal](https://developer.isabel.eu).

:::tip[Using an AI coding assistant?]
Connect it to the Isabel API Hub documentation and it can help you choose a product, then guide you through the integration. [Install the MCP server](/fundamentals/integrate-with-ai).
:::

## Bank data and payments

| Your use case | Product | Customer requirements | Production onboarding |
| --- | --- | --- | --- |
| Connect directly to supported banks using your own regulated payment-service credentials | [XS2A](/xs2a/overview) | An account at a supported bank and customer authorization | Applicable AISP/PISP authorization, qualified certificates and bank registration; see [go-live requirements](/xs2a/go-live) |
| Retrieve accounts, transactions and reporting files, or upload payment files for Isabel 6 users | [Isabel Connect](/isabel-connect/overview) | Isabel 6 with the Isabel Connect option | Sandbox → Beta → Production; payments are signed in Isabel 6 |
| Retrieve bank data or initiate payments through your customer's Ponto organization | [Ponto Connect](/ponto-connect/overview) | A Ponto organization linked to its bank accounts; onboarding can start from your application | Sandbox → Live; payment activation is a separate step for the customer's organization |

Bank coverage and supported payment types vary. Check each product's financial-institution resource before offering a capability to a customer. Authorization to access data and authorization to sign a payment are separate parts of the customer journey.

## Verification and KYC

| Your use case | Product | Start here |
| --- | --- | --- |
| Screen Peppol invoices, verify beneficiary details, or retrieve supplier withholding payment details | [Checkr](/checkr/overview) | [Run a beneficiary check](/checkr/getting-started) |
| Retrieve verified company data, representatives, beneficial owners and evidence documents | [Kube KYC Consumer](/kube-kyc-consumer/overview) | [Get access to a KYC dataset](/kube-kyc-consumer/getting-started) |
| Exchange banking files, signatures, verification-of-payee results and status reports as a PSP connected to Isabel 6 | [FI Interface](/fi-interface/overview) | [Understand the exchange workflow](/fi-interface/workflow) |

## Your integration journey

1. [Create a sandbox application and configure its certificate](/fundamentals/getting-started).
2. Follow your product's quickstart to make a first request.
3. Implement its customer authorization or data-access workflow.
4. [Test failure and recovery scenarios](/fundamentals/testing).
5. Complete the product's [go-live checklist](/fundamentals/go-live).

Isabel API Hub is the platform name. Existing API hosts (`api.ibanity.com`), `Ibanity-*` headers, SDK names and environment variables retain the Ibanity name. Use those technical identifiers exactly as documented.
