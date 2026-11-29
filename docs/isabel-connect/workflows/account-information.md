---
title: "Account Information"
sidebar_position: 4
---

All API calls to Isabel Connect require a valid access token. You can create an access token through the [dedicated endpoint](/isabel-connect/api/request-tokens). The `client_id` and the `client_secret` are provided to you during the activation process of your Isabel Connect application. The refresh token is the one you obtained during the [user linking process](/isabel-connect/workflows/user-linking).

With this access token, you can then address the following endpoints of our API for account information:

- [List Accounts](/isabel-connect/api/list-accounts)

- [Get Account](/isabel-connect/api/get-account)

- [List Balances](/isabel-connect/api/list-balances)

  If neither `from` nor `to` pagination parameters are specified, then you get the most recent balances; otherwise you get the balances from the requested period. If the `from` parameter is present, the `to` parameter defaults to today. If `to` is present, `from` must be present and no later than `to`.

- [List Transactions](/isabel-connect/api/list-transactions)

  By default the `from` parameter is set to today, meaning only the transactions with `valueDate` matching today’s date or later are returned (requests made after the bank’s close of day may have a `valueDate` of the next business day). Note that there is no equivalent of retrieving the most recent transactions as there is for balances.
