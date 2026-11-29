---
title: "Webhooks"
sidebar_position: 5
---

## Introduction

To complement our API, we provide real-time webhooks to notify you of events affecting your application. Webhooks allow you to optimize your implementation. Indeed, with webhooks, it is Isabel API Hub that let you know in real time that new data are available for your application, and it is not necessary anymore for you to poll our API repeatedly.

![Diagram of webhooks versus polling](/img/docs/webhooks-vs-polling.svg)

At the moment, **only applications using XS2A or Ponto Connect** will be able to utilize webhooks, but we intend to introduce the feature for other products in the future.

You can register your URL and subscribe to events in the Webhooks tab of the [Developer Portal](https://developer.isabel.eu) application page. Webhooks are available for sandbox and live applications to facilitate the development process.

**Remark**: Note that different keys are used to sign sandbox and live webhook notifications. You should use your application certificate to fetch the correct keys using the [webhooks API](/fundamentals/webhook-keys#list-keys).

## Handling webhooks

When an event you have subscribed to occurs within your Isabel API Hub application, a notification will be sent to the registered URL. You should ensure that you can receive unauthenticated `POST` requests at the provided endpoint (from the [listed IP addresses](#ip-allow-list)).

You should respond to the webhook with a `200` to indicate that it was received. If we do not receive a `200` response within 5 seconds, we will retry the webhook.

Verify the signature, record the event durably, then return `200` within five seconds. Run slower business processing in a worker. If verification or durable receipt fails, do not acknowledge successful receipt.

Details about the subscribed event are sent in the JSON payload of the request. For security, we avoid providing sensitive information in the event payloads, instead providing IDs that can be used to call the relevant endpoints in the Isabel API Hub.

**Remarks:**

- We do not guarantee that the order you will receive event notifications will match the order in which the events occur.
- If we do not receive any success responses from your endpoint over multiple days, we will contact you via email to warn you and provide a date by which your webhook will be disabled if the problem continues.
- Notification logs can be viewed in the [Developer Portal](https://developer.isabel.eu). You can also manually retry webhooks there, even if your webhook has been disabled.

```json
{
  "data": {
    "attributes": {
      "createdAt": "2021-11-04T13:49:50.745Z",
      "synchronizationSubtype": "accountDetails"
    },
    "id": "114b3c53-14ad-4731-ba8f-5c2b9f9e6745",
    "relationships": {
      "account": {
        "data": {
          "id": "00ba85e8-d5ab-4d65-8649-c81e2300aa3f",
          "type": "account"
        }
      },
      "synchronization": {
        "data": {
          "id": "807d434f-94fc-4c46-a3ce-ed6a81808772",
          "type": "synchronization"
        }
      }
    },
    "type": "xs2a.synchronization.succeededWithoutChange"
  }
}
```

## Security

### IP Allow List

You can filter traffic to your webhook endpoints to only allow requests from the following IP addresses:

```http
52.58.59.187
18.197.178.200
18.184.237.84
18.158.33.13
```

### Signature

In order to improve security, we sign every webhook notification and provide this in a [JSON Web Token (JWT)](https://en.wikipedia.org/wiki/JSON_Web_Token) in the `Signature` header. We encourage you to verify the signature of each request before processing it.

The header value is a compact JWT with three Base64URL-encoded parts: header, claims and signature. The following steps show its decoded structure.

If you are using one of our client libraries, then we take care of the signature verification automatically for you when you build the webhook event object. Otherwise, we explain how to implement it yourself in the following steps. See the [event catalogue](/fundamentals/webhook-events) for exact event names. You can find an example implementation in our [Ruby](https://github.com/ibanity/ibanity-ruby/blob/master/lib/ibanity/webhook.rb) client.

### Step 1: Identify the signature key used

In order to identify the signature key used to sign the request, you should decode the header of the `Signature` header JWT. This provides the key ID (`kid`) and algorithm (`alg`) used to sign the request.

```json
{
  "alg": "RS512",
  "kid": "dummy_1"
}
```

**Remark**: The algorithm should always be `RS512`

### Step 2: Fetch the related signature key details from the webhooks API

Use your application certificate to call the [keys endpoint](/fundamentals/webhook-keys#list-keys) of the webhooks API and find the record with the `kid` identified in step 1.

```json

{
  "alg": "RS512",
  "e": "AQAB",
  "kid": "dummy_1",
  "kty": "RSA",
  "n": "0qZb8V59gzImA6BEh2yfHjgUkyq-J-K-_9hkKJcxzYYaro5zk9WWwGipXCAHjgW8P196K_srIhEgYgHqzRXXQqxn3oSyRHiQUW6aqInU8QNqUdJh_aiOb8nAoE_ItWca5g9_3OT6P3oJuheUY3kvXFzsyEKDyKDVdIv9dfsM_z1ZLgto7RyQVAi641UimJbSqvIqcewwqniMecQ37mRTMxAo8JlMWQznGJLe8wrV7ENd2AePqYc1V1g-0L59UzdmGxq2CT4Ix832SIzI5W648SsxS9nCWjYbZiULp-Sq7dOFz0y_yoRkPC71_ZSrJJ47Z6U1p6KDft0uUZkQ6atwSrcUYiJdNO9JQ9EfYXimnq_697_cBPewbgKdiMNySKC6SWtTVCvTD0IasoC5PIEa1l6exzhn8xhWnX3ahKlZcoy7qd6OByZgyoSefGZFp6QcBRrzGhNw7oM1me2eQs85h6FANhnWMJcL43yMp8bJr5xHzeu8u_1V3y4UFG0oUrU8R_SbGqPNhV1yeYvtKkagoSzrb-b1bxIG60gfMAbDW7y5uWvHfTGekLnXHW8SoC7C25vr7m2EgkiY06BFgSoKaPXYYfS7G_b9fQWa4hVMWmvfbc2nS7SXXYf11oDlZTh1hA0VM1RH49jThe3z5MYG8VVHZs-qm2ugy1tOLyxS6oE=",
  "status": "ACTIVE",
  "use": "sig"
}
```

This is the public key you will use to verify the signature.

### Step 3: Verify the signature

Verify the signature of the JWT using the public key details retrieved in step 2.

**Reminder**: The JWT is always signed using the `RS512` algorithm. You should hardcode it in your implementation to avoid signature downgrade attacks.

### Step 4: Validate the claims in the signature

The JWT payload should contain the following claims:

- `aud`: The audience. This should match your application’s ID.
- `digest`: The Base64-encoded SHA512 digest of the request payload. Ensure this matches the raw request payload you received to validate its integrity.
- `exp`: The expiration timestamp. Compare this to the current time.
- `iat`: The issued at timestamp. Compare this to the current time.
- `iss`: The issuer. Should always be `https://api.ibanity.com`.
- `jti`: The unique identifier for the JWT. Can be compared to previous requests to prevent a webhook from being replayed.

```json
{
  "aud": "ff19beb0-1e67-42e7-9117-8b3635d37d7a",
  "digest": "P7HTA+CzxgwirXTI+rMdixghvwakj6nTljh+P6h01pne5SmEGEbOy86cabFM1BVqz7d+2QC+0z7SRgMpMyUhMg==",
  "exp": 1636033856,
  "iat": 1636033796,
  "iss": "https://api.ibanity.com",
  "jti": "84385909-e8f5-4114-bf78-9e9e398aa792"
}
```

Once you have verified the webhook signature, you can safely process the event from the payload.

### Key Rotation for Webhook Signatures

To ensure the continued security of our webhook infrastructure, we will **periodically rotate the keys used to sign webhook notifications**.

Each webhook request includes a `Signature` header containing a JWT. The JWT header specifies a `kid` (key ID), which identifies the signing key used for that specific request. The corresponding public keys are available via the [webhooks API](/fundamentals/webhook-keys#list-keys) and are always signed using the `RS512` algorithm.

#### What you need to do

- **Implement dynamic key selection**: Extract the `kid` from the JWT header and retrieve the corresponding public key from the Webhooks API.
- **Avoid hardcoding keys**: The signing key (`kid`) will change from time to time. Hardcoding specific key material will cause verification to fail when keys are rotated.
- **2-hour safety window**: We guarantee that a new key will be advertised in the `/webhooks/keys` endpoint **at least 2 hours before it is used** to sign webhook requests. This ensures sufficient time for applications to retrieve and prepare for new keys without service disruption.
- **Safely cache key responses**: You can cache responses from `/webhooks/keys` for **up to 1 hour**.

## Run a local receiver

Download the [Node.js receiver example](/examples/webhook-server.mjs). It uses Node.js 22's built-in HTTP and cryptography modules, pins `RS512`, verifies the audience/issuer/timestamps and raw-body digest, and writes verified events to a local inbox before acknowledging them. A repeated event produces one inbox file.

1. Complete [sandbox certificate setup](/fundamentals/getting-started).
2. Set `IBANITY_APPLICATION_ID` to your sandbox application's ID.
3. Save the example as `webhook-server.mjs` and run `node webhook-server.mjs`.
4. Expose `http://127.0.0.1:4242/webhook` through your development HTTPS forwarding service and register that public URL in the Developer Portal. Use sandbox credentials and events.
5. Trigger an account synchronization and inspect the delivery log and the `webhook-inbox` directory. Use the Developer Portal's manual retry action to verify duplicate handling.

The receiver stores incoming events; implement a worker that reads this inbox, processes supported event types and records completed event IDs. In production, use a durable queue/database and retain a deduplication ledger when removing inbox files. Keep the receiver within the five-second response budget; monitor storage and key-fetch failures. The example binds only to localhost and expects HTTPS termination at your forwarding service or reverse proxy.

## Delivery and recovery

Notifications may arrive more than once and out of order. Deduplicate using the event's `data.id` within your application/product context. Use the JWT's `jti` to identify the signed delivery; it is not a substitute for the event ID.

Retrieve the related resource to reconcile current state when an older event arrives. Persist processing progress so that a worker can retry after a crash. After an outage, inspect delivery logs, manually replay missed notifications where available, and reconcile the affected resources through the API.

The documentation specifies a five-second acknowledgement deadline and retries on unsuccessful delivery. It does not specify a fixed retry schedule or maximum attempt count. Build recovery around durable receipt, delivery logs and API reconciliation rather than an assumed retry interval.
