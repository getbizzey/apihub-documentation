---
title: API conventions
description: Request formats, pagination, dates, idempotency and safe retries across Isabel API Hub.
---

## Request and response formats

Use the base URL and media types on the endpoint page. Most resource APIs use a JSON:API-style envelope:

```json
{
  "data": {
    "type": "customerAccessToken",
    "attributes": { "applicationCustomerReference": "customer-123" }
  }
}
```

OAuth token requests use form encoding and return OAuth fields directly. Invoice checks and payment-file uploads use XML. Evidence and account-report downloads return files. Set `Content-Type` for the body you actually send; see the endpoint's request definition.

Resource IDs are opaque. Store them unchanged and use the ID from the response. Do not infer ordering, generate an ID from an IBAN, or assume every product uses UUIDs.

## Pagination and filtering

Pagination differs by product and endpoint. Use the parameters on the specific list endpoint:

| API | Typical parameters | Guidance |
| --- | --- | --- |
| XS2A and Ponto Connect | `page[limit]`, `page[after]`, `page[before]` | Follow the response's pagination links when provided. Some financial-institution endpoints also support page numbers. |
| Isabel Connect | `offset`, `size`; `after` on account reports | Persist the last successfully processed report's ID as the report cursor. See [incremental report imports](/isabel-connect/workflows/account-reports). |
| Kube portfolio | `page`, `pageSize` | Iterate through pages; do not assume the first response is the entire portfolio. |

Encode query values. With cURL, `--get --data-urlencode 'page[limit]=20'` handles brackets and spaces without relying on shell quoting tricks. Filters supported by one resource are not automatically supported by another.

For scheduled imports, record progress only after processing succeeds. Keep a deduplication key based on the product, customer/organization, account and resource ID so that retrying a page does not duplicate records.

## Dates, currencies and amounts

Follow each field's documented format. Calendar dates (`YYYY-MM-DD`), ISO 8601 timestamps and Unix timestamps are different types. Preserve timezone information. For transaction display, the financial institution's `timeZone`, when available, provides local context.

Amounts are endpoint-specific. Checkr withholding amounts are integer eurocents; other financial APIs expose amounts in their documented currency units. Use decimal-safe arithmetic and preserve the currency with each amount.

Optional, absent and `null` fields can carry different meanings. An unavailable bank field or an unperformed verification must not be interpreted as zero, false or a successful check.

## Idempotency and retries

Where an endpoint supports `Ibanity-Idempotency-Key`, use a UUID v4 for one logical operation. Reuse that key and the identical body when retrying that operation; use a new key for a new operation. Include the header in the signing string when [HTTP signatures](/fundamentals/security#http-signature) are required.

For a timed-out write, the outcome can be uncertain. Check the resource or reconcile its status before submitting a new payment or upload. A new idempotency key represents a new operation and can produce a duplicate. The supplied API definitions do not specify a universal key retention window; confirm endpoint-specific behavior before relying on long-delayed retries.

Retry transient read failures with bounded exponential backoff and jitter. Respect `Retry-After` when returned. Stop retrying validation failures until the request is corrected. Treat an OAuth refresh as a state-changing operation: a Ponto refresh token is single-use, so blind parallel retries can lose access.

## Asynchronous operations

Creating an authorization request, synchronization or payment starts a workflow. A successful HTTP response can mean the request was accepted while customer action or bank processing is still pending.

Save its ID, follow the relevant workflow's status guidance, and use [webhooks](/fundamentals/webhooks) where supported. Show a pending state until you have verified the result. A redirect back to your application alone does not prove successful authorization or payment settlement.
