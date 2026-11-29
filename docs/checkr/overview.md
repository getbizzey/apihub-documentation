---
title: Checkr overview
sidebar_label: Overview
description: Screen invoices, verify beneficiary details and prepare withholding payment information.
---

Checkr provides three verification services for invoice-processing and payment workflows. Start with the [sandbox quickstart](/checkr/getting-started) to obtain a token and run a beneficiary check.

## Services

| Service | Input | Result |
| --- | --- | --- |
| [Invoice Check](/checkr/api/check-peppol-invoice) | A Peppol BIS 3.0 or conformant UBL.be XML invoice | A confidence code and the checks that identified potential issues |
| [Beneficiary Check](/checkr/api/check-beneficiary) | An IBAN and a beneficiary name, enterprise ID, or both | Name/ID match results and, when applicable, company situation and withholding information |
| [Withholding Payments Details](/checkr/api/post-withholding-payments-details) | Supplier/customer enterprise identifiers and a list of invoices | Social and fiscal withholding results, amounts and payment communications |

## Invoice screening {#invoice-check}

The invoice is validated against Peppol BIS 3.0 schematron rules before scoring. Malformed or nonconformant XML returns `400`. A scored response includes a confidence code (`GREEN`, `AMBER`, `RED` or `UNKNOWN`) and `failing_checks`, each identifying the check, its code, a human-readable reason and the relevant field value when available.

Checks cover beneficiary details, company status, bank identifiers, Peppol information, attachments and withholding status as described in the [result schema](/checkr/api/schemas/invoicecheck). An unknown or skipped check must remain visible as such in your application. A green result is the outcome of the performed checks and should be used alongside your normal invoice approval controls.

## Beneficiary verification {#counterparty-validation}

Submit `iban` and either `name`, `id` or both. Each provided identity is verified independently. A match attribute is absent when its corresponding input was not submitted. `known_name` is returned only under the conditions described in the [beneficiary schema](/checkr/api/schemas/beneficiarycheck).

When `id` is present, the service also reports the company's juridical situation. Adding `customer_enterprise_id` together with `id` requests the withholding-obligation check for that customer/supplier relationship.

## Withholding information {#withholding-check}

Checkr can flag withholding obligations during invoice or beneficiary checking. The dedicated payment-details endpoint supports the next step: preparing withholding payments for a batch of supplier invoices. Consult the [Belgian social security administration](https://www.socialsecurity.be/site_fr/employer/applics/30bis/index.htm) for the applicable regime and the [FPS Finance payment instructions](https://finance.belgium.be/en/enterprises/withholding-obligation#q3).

All amounts for this endpoint are **integer eurocents excluding VAT**. Social withholding produces one payment for the submitted batch; fiscal withholding produces an entry per invoice. For an invoice reaching `714300` eurocents, `attestation_required` is true and the amount and communication are omitted. Obtain those values from the withholding attestation.

Retain the check reference and inspect the result before preparing a payment. Beneficiary account details for the authorities are obtained from their published instructions; they are not fields in the supplied payment-details response schema.

## Sandbox and production

Use a sandbox application to validate request formats and result handling before activation in Live. Observe the [sandbox quotas and request rates](/checkr/limits). The [quickstart](/checkr/getting-started) includes raw XML submission and result interpretation.

Before submitting operational data, confirm the data-handling terms applicable to your subscription. Sandbox testing should exercise available, unavailable and adverse verification outcomes rather than relying on one invoice result.

## Next steps

1. [Run the quickstart](/checkr/getting-started).
2. Implement [error handling](/fundamentals/errors) and [quota handling](/checkr/limits).
3. Complete [Live activation](/checkr/go-live).
