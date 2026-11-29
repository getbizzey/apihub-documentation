---
title: "Access Revocation"
sidebar_position: 2
---

From your application domain, you can revoke a refresh token via our [dedicated endpoint](/ponto-connect/api/ponto-connect), provided that this refresh token [**is not expired**](/ponto-connect/faq#how-can-i-revoke-an-integration).

Your customer can also manage the bank accounts that you can access via Ponto Connect directly from Ponto. If a Ponto user withdraws your access to a specific account of the organization, you can still access the other authorized accounts with your OAuth tokens. However, if your customer withdraws the complete authorization consent, Ponto revokes the corresponding refresh and access tokens and you will not be able to access this Ponto organization anymore without a new access authorization flow.
