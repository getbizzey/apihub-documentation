---
title: "User Unlinking"
sidebar_position: 2
---

From your application domain, you can revoke a refresh token via our [dedicated endpoint](/isabel-connect/api/isabel-connect). This will invalidate the refresh token and you will not be able to access your user’s Isabel 6 account. However, this will not revoke the user consent and the integration will still be shown in Isabel 6.

Note that your customer can also manage the authorized third parties directly from Isabel 6. If an Isabel 6 user withdraws consent for your software, Isabel 6 revokes the corresponding refresh token, and you will not be able to access this Isabel 6 account anymore without a new user linking flow. For information, we have described the steps of this consent withdrawal process [in this FAQ item](/isabel-connect/faq#as-of-version-2-how-will-my-users-withdraw-consent-and-unlink-my-software).
