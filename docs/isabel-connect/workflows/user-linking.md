---
title: "User Linking"
sidebar_position: 1
---

The diagram below depicts the operations that you need to perform to procure the OAuth tokens that allow access to the Isabel 6 accounts of the linked users. Through this process, the linked users consent to your application retrieving account information and initiating payments on their behalf, with Isabel 6.

Attention point: each linked user will have his own set of OAuth tokens. In other words, if several users perform a linking with your application, then the tokens of each individual user must be stored and managed separately.

## Step 1 {#user-linking-step-1}

The user linking process starts in your application domain, where the user selects the option to link his/her Isabel 6 user with your application. You then redirect the user to Isabel 6’s beta or production authorization URL depending on the use case:

Beta: `https://auth.beta.isabel.be/auth/realms/isabel/protocol/openid-connect/auth?client_id={client_id}&redirect_uri={redirect_uri}&response_type=code&scope={scope}&state={state}&ui_locales={ui_locales}`

Production: `https://auth.isabel.be/auth/realms/isabel/protocol/openid-connect/auth?client_id={client_id}&redirect_uri={redirect_uri}&response_type=code&scope={scope}&state={state}&ui_locales={ui_locales}`

- `client_id` is the one provided in the security tab of your Isabel Connect product in your live application.
- `redirect_uri` is one of the allowed redirect URIs that you specified in the security tab of your Isabel Connect product in you live application. Isabel 6 will redirect the user to this URI at the end of Step 2.
- `response_type=code` indicates that your server expects to receive an authorization code from Isabel 6’s OAuth server.
- `scope` indicates the Isabel Connect services for which the user will be requested to consent in Isabel 6’s domain. The possible values are AI if you only need to access account information and `PI` if you want to be able to request payment initiations. `AI` and `PI` can be requested together or alone following your use case. Finally, you should request the `offline_access` scope as well if you need to get a long lived refresh token, allowing you to request new access tokens for a longer period without user interaction. You should separate the scope with url-encoded spaces when requesting more than one, e.g. `scope=AI%20PI%20offline_access&...`
- `state` is a fresh, unpredictable value saved for this user’s pending linking flow. Require the returned state to match before exchanging the code.
- `ui_locales` determines the language. The allowed values are `en`, `fr`, `nl` and `de`.

## Step 2 {#user-linking-step-2}

In the Isabel domain, the user gives consent to share his Isabel 6 data with your application. For information, we have described the steps of this consent process [in this FAQ item](/isabel-connect/faq#as-of-version-2-how-will-my-users-give-consent-to-isabel-during-the-user-linking). At the completion of this step, Isabel 6 redirects the user to the redirect URI you provided in Step 1. You will receive the authorization code together with your state as parameters of the URL. Note that this authorization code has a limited lifespan, and that the URL can contain an error code and error description if something went wrong during the authorization process.

## Step 3 {#user-linking-step-3}

With the authorization code, [request the initial refresh token](/isabel-connect/api/request-tokens) as described in our API reference. The `client_id` and the `client_secret` are provided in the security tab of your Isabel Connect product in your live application. Isabel 6’s OAuth server returns a refresh token and an access token that you can use to obtain the user’s bank account data or to initiate payments in his name. You receive a new refresh token each time you [exchange it for a new access token](/isabel-connect/api/request-tokens).

Remark:

- A new refresh token is issued with each access token. Each refresh token is valid for 90 days, it can be reused, and several refresh tokens can be valid at the same moment in time. You can renew your refresh tokens indefinitely as long as you do it before the refresh token expires.
- In case of need, it is always possible to invalidate refresh tokens by calling the token revocation end point, which will terminate the user session.
- It is important to always use a valid refresh token in your requests. The use of an invalid refresh token will indeed invalidate all of the refresh tokens in the user session, including the valid ones which will force you to ask your customer to execute the user linking again.

![Diagram of linking your user to access their accounts with Isabel 6](/img/docs/sequence_diagrams_user_linking.2-QsSCfp-G.svg)
