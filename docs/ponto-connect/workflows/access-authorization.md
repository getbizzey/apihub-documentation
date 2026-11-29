---
title: "Access Authorization"
sidebar_position: 1
---

The diagram below depicts the operations that you need to perform to [create an integration](/ponto-connect/faq#what-is-an-integration) and procure the OAuth 2 tokens that allow access to your customers’ Ponto accounts. Through this process, your customers consent to your software application retrieving account information and optionally initiating payments on their behalf, with Ponto. This consent is given by your customer to Ponto.

It is important to note that your customer keeps control over the selection of bank accounts that you are authorized to access with your OAuth tokens. Your customer can grant or remove bank accounts’ access to/from your application directly through a dedicated interface in Ponto, without having to undergo a new access authorization flow.

We use the [Oauth 2 authorization code flow](https://oauth.net/2/grant-types/authorization-code) with the [PKCE extension](https://oauth.net/2/pkce/) for the initial authorization. Subsequently, you should use the [refresh token flow](https://oauth.net/2/grant-types/refresh-token/) to renew your access tokens.

Before you start implementing this workflow, **we urge you** to have a look at [our best practices](/ponto-connect/integrations/lifecycle) related to the day-to-day management of your set of integrations. You may also want to check [our billing section](/ponto-connect/integrations/billing) to understand how we charge the usage of Ponto Connect integrations.

## Step 1 (optional) {#access-authorization-step-1}

As an optional pre-step to the actual access authorization process, you can send to Ponto relevant personal information related to your customer, as described in our [API reference](/ponto-connect/api/create-onboarding-details). The purpose of this optional step is to simplify and speed up the creation of the link between your software and the Ponto account of your customer.

This is particularly convenient if your customer does not have a Ponto account yet, because Ponto will pre-fill the onboarding forms with the data you sent upfront. In the context of GDPR, we recommend that you make your customer aware of this personal data transfer to Ponto.

In the API response, you will receive a unique identifier that you can use as an attribute in the authorization URL (see next process step), to cross-reference the data you sent upfront. If you do not use this attribute in the URL, Ponto will not show any pre-filled data to your customer. Note that if you have not used this identifier within a five-minute timescale after receiving it, it is invalidated.

## Step 2 {#access-authorization-step-2}

The access authorization process starts in your application domain, where the user selects the option to link the Ponto account of his/her organization with your application. You then redirect the user to Ponto’s sandbox or live authorization URL depending on the use case:

Sandbox authorization URL: `https://sandbox-authorization.myponto.com/oauth2/auth?client_id={client_id}&redirect_uri={redirect_uri}&response_type=code&scope={scope}&state={state}&code_challenge={code_challenge}&code_challenge_method={challenge_method}&onboarding_details_id={onboarding_details_id}&language={language}`

Live authorization URL: `https://authorization.myponto.com/oauth2/auth?client_id={client_id}&redirect_uri={redirect_uri}&response_type=code&scope={scope}&state={state}&code_challenge={code_challenge}&code_challenge_method={challenge_method}&onboarding_details_id={onboarding_details_id}&language={language}`

- `client_id` is the one provided in the security tab of your Ponto Connect product in your sandbox or live application.
- `redirect_uri` is one of the allowed redirect URIs that you specified in the security tab of your Ponto Connect product in your sandbox or live application. Ponto will redirect the user to this URI at the end of Step 3.
- `response_type=code` indicates that your server expects to receive an authorization code from Ponto’s OAuth server.
- `scope` indicates the Ponto services for which the user will be requested to consent in Ponto’s domain. The possible values are `'ai'` if you only need to access account information or `'ai pi'` if you also want to be able to request payment initiations. If you would like to access the organization’s additional information at the [user info endpoint](/ponto-connect/api/get-user-info), you should add the `'name'` scope as well (otherwise, you will only receive the organization id in the response). Finally, you should request the `'offline_access'` scope if you need to get a refresh token, allowing you to access the data for more than 30 minutes (the TTL of an access token).
- `state` is a fresh, unpredictable value stored with the initiating user’s pending flow. Validate the returned value against that saved state before exchanging the authorization code.
- `code_challenge` is a [PKCE code challenge](https://www.oauth.com/oauth2-servers/pkce/authorization-request).
- `code_challenge_method` should always be `“S256”`.
- `onboarding_details_id` (optional) is the unique identifier cross-referencing the customer data you sent in Step 1.
- `language` (optional) indicates the language of the Ponto interface, supported values are : `en`, `fr`, `nl` and `es`.

## Step 3 {#access-authorization-step-3}

In the Ponto domain, the user gives consent to share the selected Ponto organization’s account information with your software. At the completion of this step, Ponto redirects the user to the redirect URI you provided in Step 2. You will receive the authorization code as a parameter of the URL. Note that this authorization code has a limited lifespan and that the URL can contain an error code and error description if something went wrong during the authorization process.

## Step 4 {#access-authorization-step-4}

With the authorization code, [create a refresh token](/ponto-connect/api/request-tokens) as described in our API reference. The `client_id` and the `client_secret` are provided in the security tab of your Ponto Connect product in your sandbox or live application. Ponto’s OAuth server returns a refresh token and an access token that you can use to access your customer’s Ponto account data. You receive a new refresh token each time you [exchange it for a new access token](/ponto-connect/api/request-tokens). Note that the refresh token expires after 90 days **if you do not use it**. If this happens, you will be required to trigger a new access authorization process in order to continue accessing the Ponto account of your customer. You can renew your refresh tokens indefinitely as long as you do it before the refresh token expires.

![Diagram of Ponto Connect Oauth2 authorization and access token flow](/img/docs/ponto_connect_authorize_access_sd.svg)
