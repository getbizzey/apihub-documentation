---
title: Checkr limits
description: Sandbox quotas, request rates and handling HTTP 429 responses.
---

## Sandbox quotas

The **beneficiary-check** and **invoice-check** endpoints each allow **100 requests per rolling 7 days** and **500 requests in total**, per sandbox application and endpoint. Requests beyond a quota return `429`.

A rolling quota recovers as older requests leave the seven-day window. The total quota does not reset after waiting seven days. Contact the [Service Desk](/support/service-desk) if you need additional sandbox capacity.

## Request rates

| Environment | Request rate |
| --- | --- |
| Sandbox | 5 requests per second |
| Live | 15 requests per second |

Requests above the rate return `429` and a `Retry-After` header. Responses include `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`. Read the values returned by the API and use them to schedule subsequent requests.

## Handle throttling

1. Preserve the response body and headers to distinguish a rate limit from a sandbox quota.
2. When `Retry-After` is returned, wait for the indicated interval/date before retrying.
3. Coordinate requests across your application's workers; a per-worker delay alone may still exceed the application limit.
4. Bound retries and surface exhausted sandbox quotas to the developer instead of retrying indefinitely.

See the [November 2026 changelog](/checkr/changelog#rel-2026-11-18) for the documented introduction of these limits.
