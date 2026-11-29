---
title: "Checkr Changelog"
sidebar_label: "Changelog"
---

## `2026-11-18` {#rel-2026-11-18}

- **beneficiary-check**, **invoice-check**: Documented the sandbox request quota of 100 requests per rolling 7 days and 500 requests in total, per endpoint. Requests beyond the quota are rejected with a `429` status code.
- **general**: Documented the request rate limit of 5 requests per second in sandbox and 15 requests per second in live. Requests above this rate are rejected with a `429` status code and a `Retry-After` header. Every response includes the `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset` headers.

## `2026-10-01` {#rel-2026-10-01}

- **beneficiary-check**: Added the `juridical_situation` attribute to the response. When `id` is provided, the juridical situation of the beneficiary company is additionally checked.
- **beneficiary-check**: Added the `known_name` attribute to the response. When `party_name_match` is `CMTC`, or `NMTC` for a business (B2B) IBAN, the name of the account holder is returned.

## `2026-09-16` {#rel-2026-09-16}

- **withholding-payments-details**: Documented the new `withholding-payments-details` endpoint, which returns the payment details for the social and fiscal withholding obligations of a supplier for one or more of its invoices, under the Belgian legislation 30bis/ter.
- **withholding-payments-details**: The social withholding obligation reports a single `payment_amount` and `payment_communication` covering all invoices in the request, payable to the NSSO.
- **withholding-payments-details**: The fiscal withholding obligation reports one entry per invoice. For invoices reaching the threshold of `714300` eurocents excluding VAT, `attestation_required` is `true` and the `amount` and `communication` are omitted, as they must be taken from the withholding attestation.

## `2026-09-07` {#rel-2026-09-07}

- **invoice-check**: Submitted invoices are validated against the Peppol BIS 3.0 schematron rules. Documents that are not well-formed XML or that do not conform to those rules are rejected with a `400` status instead of being scored.
- **beneficiary-check**: Documented the `id` query parameter, which verifies the account holder against an enterprise number. Either `name` or `id` is required, and both can be passed in the same call. This replaces the previously documented `uen` parameter, which the API never accepted.
- **beneficiary-check**: `iban` is required and is no longer documented as Belgian-only. Any structurally valid IBAN is accepted.
- **beneficiary-check**: `party_name_match` and `party_id_match` are omitted from the response when the corresponding input was not provided.
- **beneficiary-check**: Documented the `customer_enterprise_id` query parameter and the `withholding_obligation` attribute. Passing `customer_enterprise_id` together with `id` additionally checks the beneficiary for an invoice withholding obligation.
- **beneficiary-check**: Removed the `matched_name` and `checked_at` attributes from the documentation. The API does not return them.
- **invoice-check**: Documented the `withholding_obligation`, `withholding_unknown` and `withholding_unknown_error` entries of `failing_checks`, which report the invoice withholding status of the supplier.
- **general**: Documented the `429` status code returned once a sandbox application exceeds its request limit.

## `2026-07-14` {#rel-2026-07-14}

- **invoice-check**: Removed the `findings` attribute from the response. Use the `failing_checks` attribute instead for detailed information about failed checks.

## `2026-06-23` {#rel-2026-06-23}

- **invoice-check**: Added the `failing_checks` attribute to the response, listing the checks that failed during the invoice analysis. Each entry includes the check `name`, confidence `code` (`AMBER`, `RED` or `UNKNOWN`), a human-readable `reason` and the `field_value` that triggered the failing check.

## `2025-09-01` {#rel-2025-09-01}

First version of the Checkr service.
