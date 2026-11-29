---
title: "Checkr Getting Started"
sidebar_label: "Getting Started"
---

## Introduction

Before we start integrating Checkr service, make sure that you have created a sandbox application in the [developer portal](https://developer.isabel.eu) and set up Ibanity within your own application, as described in our [Fundamentals Getting Started](/fundamentals/getting-started) guide.

## In the Developer Portal

### OAuth2 Credentials {#oauth}

Return to the application overview tab and click to view the Checkr product. Take note of the OAuth2 credentials you have to use in sandbox, you will have to pass them in your API calls to start screening invoices in the sandbox environment. Note that you do not need to specify any redirection URLs for Checkr.

## In Your Application

### Setup with a library {#-setup-with-a-library}

Setup your oAuth API library to use the following information:

- oAuth client ID : The client ID you received from the developer portal
- oAuth client secret : The client secret you received from the developer portal
- oAuth scope : use **checkr/invoice-check** and **checkr/beneficiary-check** as client scopes. These are custom scopes from Cognito, each granting access to the corresponding endpoint. The **withholding-payments-details** endpoint has no scope of its own and is covered by these two. Request only the scopes for the endpoints you actually use; if you omit the scope, the token is issued with all the scopes granted to your client.
- oAuth grant type: client_credentials

Make sure that the client_id and client_secret are passed by your library as **base64 encoded Basic authentication header**

### Setup CURL {#-setup-curl}

Here is an example retrieval of the access token based on cURL

```bash
curl -s -X POST https://api.ibanity.com/checkr/oauth2/token \
    --cert certificate.pem:123456 \
    --key private_key.pem  \
    -H "Content-Type: application/x-www-form-urlencoded" \
    -H "Accept: application/vnd.api+json" \
    -H "Authorization: Basic HBhNjhwdW...aHJrNGc3cXFq"  \
    --data-urlencode "scope=checkr/invoice-check checkr/beneficiary-check" \
    -d "grant_type=client_credentials"
```

The scope values are separated by a space, so they have to be form-encoded. `--data-urlencode` lets curl take care of it.

Where the value after basic is the base64 encoded concatenation of the client_id, a colon and the client_secret

```bash
Authorization: Basic {base64(client_id:client_secret)}
```

This returns an access_token that can be used in the calls to the invoice-check, beneficiary-check and withholding-payments-details endpoints until the expiry of the token.

### Explore our API {#explore-api}

That is it. You can now explore the [API documentation](/checkr/api/checkr) and start building the future of financial services! Should you have any problems, do not hesitate to contact our [Service Desk](/support/service-desk).
