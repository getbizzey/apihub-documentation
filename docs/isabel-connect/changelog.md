---
title: "Isabel Connect Changelog"
sidebar_label: "Changelog"
---

## `2023-11-28` {#rel-2023-11-28}

- Added a new `accountReferencesAndCurrencies` attribute on [account-reports](/isabel-connect/api/account-report).

## `2022-02-07` {#rel-2022-02-07}

This release introduces **version 2**. Version 1 is now **deprecated** with an end-of-life date set on the 7th of February 2023. Furthermore, no updates will be provided on version 1 from now on.

We only [version our APIs when we introduce breaking changes](/fundamentals/versioning), and we try to avoid it as much as possible. In this case we must change the user linking flow to improve the user experience and the security and that cannot be done in a backward compatible way.

During the transition period both versions of the API are available, and you can choose the date at which you want to switch.

- [Breaking changes](/fundamentals/versioning#breaking-changes) introduced in **version 2**:
  - User linking flow:
    - Starts from your application domain instead of Isabel 6.
    - The initiation URL has changed.
    - The requested scopes have changed.
    - Your `client_id` and `client_secret` credentials are changing and can be retrieved on the Isabel API Hub developer portal.
    - You have to register your redirect URLs on the Isabel API Hub developer portal (more than one are now supported) as well as your app logo that will be displayed during the user linking flow.
    - When [requesting the initial tokens](/isabel-connect/api/isabel-connect), [requesting an access token](/isabel-connect/api/isabel-connect) and [revoking a refresh token](/isabel-connect/api/isabel-connect), the `client_id` and `client_secret` must now be provided as an authorization header instead of within the request payload.
    - A new refresh token is issued with each access token instead of one never changing refresh token in version 1. A refresh token is valid for 90 days, it can be reused, and several refresh tokens can be valid at the same moment in time…
    - The refresh and access tokens you are using with V1 are not compatible with V2. It means that your end users will have to go through the user linking process again when you will start using V2. Theoretically, you could allow a smoother transition for them by adapting the API version for each user allowing them to choose when they want to relink. But it would likely create much more work on your side as you would have to store which version is linked to which user for all Isabel Connect calls and use both versions at the same time.
  - Account reports:
    - The deprecated `accountReference` attribute in [account reports](/isabel-connect/api/account-report) has been removed, You should use `accountReferences` instead.
  - HTTP signature:
    - The deprecated `rsa-sha256` signature scheme isn’t supported anymore. You should migrate to [hs2019](/fundamentals/security#http-signature) instead.
- Other [backward-compatible](/fundamentals/versioning#non-breaking-changes) changes in version 2:
  - The user unlinking flow does not involve your app anymore. It means that you can remove the related code in your implementation.

## `2021-12-14` {#rel-2021-12-14}

- Added a new `additionalInformation` attribute on [transactions](/isabel-connect/api/transaction) and [intraday transactions](/isabel-connect/api/intraday-transaction). When not `null`, it provides additional transaction-related information from the financial institution to the customer.

## `2021-05-07` {#rel-2021-05-07}

- Added two new headers on [bulk payment initiation requests creation](/isabel-connect/api/create-bulk-payment-initiation-request):
  - `Is-Shared`: Defines if the payment file can be accessed by the other users having the right mandate on Isabel 6.
  - `Hide-Details`: Defines if the details (on single transactions) within the payment file can be viewed by other users on Isabel 6 or not.
- Improved [account reports download](/isabel-connect/api/get-account-report) and [bulk payment files upload](/isabel-connect/api/create-bulk-payment-initiation-request) performances and stability.

## `2020-12-03` {#rel-2020-12-03}

- **\[Breaking Change\]** The `offset` and `size` query parameters are not supported anymore on the [list balances endpoint](/isabel-connect/api/list-balances). You should now use `from` and `to` to control the returned balances.

## `2020-09-23` {#rel-2020-09-23}

- **\[Deprecation Warning\]** The mTLS client certificates and the ones used for [HTTP signatures](/fundamentals/security#http-signature) are now splitted in our developer portal. The previously issued certificates will still work for both use cases until their expiration (in at most 1 year). **Please make sure that your app is able to use two different certificates by the time these expires**. It is the case if you use one of our [client library](https://github.com/ibanity).
- **\[Deprecation Warning\]** We upgraded our [HTTP signature](/fundamentals/security#http-signature) algorithm to the [12th version of the draft RFC on HTTP signatures](https://datatracker.ietf.org/doc/html/draft-cavage-http-signatures-12). The previous one was based on the [9th version](https://tools.ietf.org/html/draft-cavage-http-signatures-09). While the previous implementation is still supported, it will be dropped in the next API version. Here are the main changes:
  - We now use `RSA-PSS` instead of the deprecated `RSA-256` signing algorithm.
  - You should use the `(created)` pseudo-header instead of the `Date` header to transmit the signature creation time. This solves issues when the framework you are using does not allow to change the Date header value or format.

## `2020-05-14` {#rel-2020-05-14}

- **\[Deprecation Warning\]** The `accountReference` attribute on the [account reports](/isabel-connect/api/account-report) is now deprecated. You should use `accountReferences` instead.

## `2019-12-17` {#rel-2019-12-17}

- Added a new `after` query parameter, allowing to [filter the account report list](/isabel-connect/api/list-account-reports)

## `2019-07-25` {#rel-2019-07-25}

- Add [transactions](/isabel-connect/api/transaction) and [intraday transactions](/isabel-connect/api/intraday-transaction) endpoints.

## `2019-03-21` {#rel-2019-03-21}

- Global performance improvements.
- Updated [HTTP Signature](/fundamentals/security#http-signature) implementation to align on the HTTP Signature RFC. The old implementation is still supported but **deprecated** (see deprecation warnings below).
- **\[Deprecation Warning\]** The HTTP signature is now using Base64 instead of Base64 URL Safe to encode the payload digests and the signature itself.
- **\[Deprecation Warning\]** The Signature header is now formatted with comas instead of spaces between the keys, e.g: `'keyId="rsa-key-1",algorithm="rsa-sha256",headers="(request-target) host date digest content-length",signature="Base64(RSA-SHA256(signing string))"`

## `2019-03-08` {#rel-2019-03-08}

- Support [bulk payment initiation requests](/isabel-connect/api/bulk-payment-initiation-request) by uploading PAIN files.
- Add Isabel Connect support in the Ruby library.

## `2019-03-04` {#rel-2019-03-04}

- The [Isabel Connect product](/isabel-connect/overview) is now available on Isabel API Hub! Check the [documentation](/isabel-connect/overview) for more details.
