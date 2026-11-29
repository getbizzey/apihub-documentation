---
title: "Versioning"
sidebar_position: 4
---

If you are not yet familiar with the concept of API versioning, you can refer to this [REST API tutorial](https://restfulapi.net/versioning/).

On the Isabel API Hub, we have implemented API versioning to allow you to smoothly transition to newer versions of our APIs, at your own pace, without impacting your operations.

We understand that migrating to a new version of our API is a breaking change for your application. We have therefore put in place the necessary measures to allow you to manage your code changes in good conditions, when you are ready.

The previous version of the API is always supported for at least 6 months.

## Breaking changes

On the Isabel API Hub, each product API is versioned separately. By default, when you create a new application, this application will interact with the latest version of the API, which is marked as active in your product’s settings.

![Screenshot of promoting a new active version](/img/docs/versioning.png)

As you can see on the above picture, it is possible to promote a different version of the API as the active version. This can be relevant for example when you have performed all your tests on a version that we are deprecating, and you need more time to migrate your code to the new version.

Note that we always inform your team well in advance by email, of changes in the versioning of your different products’ API. If we deprecate a version, its end-of-life date will also appear on your dev portal, in your products’ settings.

Changing the version on our developer portal changes the default version that is going to be used when you call our API. You can also override the version used with the `Accept` HTTP header. It can be useful if you do not want to migrate all your end-users to the new version at once for example.

```bash
"Accept: application/vnd.api+json;version=2"
```

## Non-breaking changes

For this kind of changes, we will not create a new version of the API. A non-breaking change is a change that can be pushed by Isabel API Hub without prior noticing you, because it does not affect current operations. For example:

- Adding new endpoints
- Adding new optional input arguments
- Adding new attributes to existing endpoints
- Changing the order of the attributes in the response payloads
- Changing the format and length of opaque strings (e.g., tokens)
