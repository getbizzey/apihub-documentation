---
title: Banking-file exchange
description: Follow a banking file from Isabel 6 to a PSP and return its payment status.
---

FI Interface is for PSPs exchanging banking files with Isabel 6. Before implementing these endpoints, agree the incoming payment-initiation and report-retrieval interfaces with your onboarding contact. The endpoints in this reference support that exchange; they do not define the PSP's inbound interface.

## 1. Receive the payment initiation

Isabel 6 sends a payment-initiation request as part of the configured PSP exchange. Record its banking-file ID and correlate it with your internal processing. The request may already include the banking file, signatures and verification-of-payee results.

## 2. Retrieve omitted content

Use the same banking-file ID for each required retrieval, authenticating with your application's token and TLS certificate:

| Missing data | Endpoint | Result |
| --- | --- | --- |
| Banking file | [GET content](/fi-interface/api/get-content) | Raw banking-file XML; instant payments use `pain.001.001.09` |
| Signatures | [GET signatures](/fi-interface/api/get-signatures) | Signature data for the file |
| Verification of payee | [GET VoP](/fi-interface/api/get-vop) | Payee-verification results |

Correlate a result with the original file before using it. An unavailable VoP result is different from a matching payee result.

## 3. Process the file

Validate and process the payment file in your PSP system according to the agreed exchange contract. Make incoming-request processing idempotent so that a repeated delivery does not execute the same payment twice.

## Return payment status

Send a status notification with [POST report](/fi-interface/api/create-report) for the banking-file ID. The JSON payload identifies the payment status report and includes its timestamp and format. If including report content, Base64-encode the XML in the `content` attribute as documented in the request schema.

The report format is `pain.002.001.10`. For large reports, the documented exchange recommends letting the eBanking system retrieve the full report from the PSP. Agree its retrieval URL, credentials, correlation identifiers and retry behavior during onboarding; these PSP-side endpoints are outside this API reference.

Before a timed-out report submission is retried, reconcile whether the notification was accepted. Preserve the file/report correlation and the last reported outcome in your system.

## Validate in Beta

Exercise the complete initiation, omitted-content retrieval and report exchange with the onboarding test data. Confirm the behavior for duplicate initiations, failed file processing, unavailable verification results and interrupted status delivery before requesting [Production access](/fi-interface/go-live#production).
