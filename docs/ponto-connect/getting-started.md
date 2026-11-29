---
title: "Ponto Connect Getting Started"
sidebar_label: "Getting Started"
---

## Introduction

Before we start integrating Ponto Connect, make sure that you have created a sandbox application in the [developer portal](https://developer.isabel.eu) and set up Isabel API Hub within your own application, as described in our [Fundamentals Getting Started](/fundamentals/getting-started) guide.

[Read more to understand how our sandbox works](/ponto-connect/overview#development-resources).

## In the Developer Portal

### Set Redirect URIs {#redirect}

The security tab allows you to manage your redirect URIs. You need to whitelist your application’s redirect URIs in the developer portal before you can use them as a parameter in the access authorization flow. Create a redirect URI by specifying a name and the actual redirect URI you want to use.

In our case, as we are building an application on our local machine, we will provide a local URL. You can of course use the URL of your application deployed in a development or test environment… you probably get the idea.

### OAuth2 Credentials {#oauth}

The security tab also contains the OAuth credentials (`client_id` and `client_secret`) for your application. You will have to pass them in your OAuth API calls to Ponto Connect.

![Screenshot of Ponto Connect security tab](/img/docs/ponto-connect-screenshot.png)

## In Your Application

### Access Authorization

For more information about the access authorization process, please refer to our [product documentation](/ponto-connect/workflows/access-authorization).

It is not necessary to enter any billing information or to add live bank accounts to your Ponto organization to test the authorization process in the sandbox environment.

### Explore our API {#explore-api}

That is it. You can now explore the [API documentation](/ponto-connect/api/ponto-connect) and start building the future of financial services! Should you have any problems, do not hesitate to contact our [Service Desk](/support/service-desk).
