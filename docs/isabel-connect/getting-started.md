---
title: "Isabel Connect Getting Started"
sidebar_label: "Getting Started"
---

## Introduction

Before we start integrating Isabel Connect, make sure that you have created a sandbox application in the [developer portal](https://developer.isabel.eu) and set up Isabel API Hub within your own application, as described in our [Fundamentals Getting Started](/fundamentals/getting-started) guide.

## In the Developer Portal

### OAuth2 Credentials {#oauth}

Return to the application overview tab and click to view the Isabel Connect product. Take note of the fake OAuth2 credentials you have to use in sandbox, you will have to pass them in your API calls to Isabel Connect in the sandbox environment. Note that you do not need to specify any redirection URLs for Isabel Connect in a sandbox application.

## In Your Application

### User linking

It is currently not possible to test the end-to-end user linking flow in the sandbox environment. This is why we asked you to take note of the [fake OAuth2 credentials](#oauth) (including the static authorization code and refresh token) provided in the developer portal. For more information about the user linking process, please refer to our [product documentation](/isabel-connect/workflows/user-linking).

### Explore our API {#explore-api}

That is it. You can now explore the [API documentation](/isabel-connect/api/isabel-connect) and start building the future of financial services! Should you have any problems, do not hesitate to contact our [Service Desk](/support/service-desk).
