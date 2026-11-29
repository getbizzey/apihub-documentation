---
title: "Account Reports"
sidebar_position: 5
---

All API calls to Isabel Connect require a valid access token. You can create an access token through the [dedicated endpoint](/isabel-connect/api/request-tokens). The `client_id` and the `client_secret` are provided to you during the activation process of your Isabel Connect application. The refresh token is the one you obtained during the [user linking process](/isabel-connect/workflows/user-linking).

With this access token, you can then address the following endpoints of our API for account reports:

- [List Account Reports](/isabel-connect/api/list-account-reports)
- [Get Account Report](/isabel-connect/api/get-account-report)

## Important remark concerning the `after` query parameter:

In addition to your monthly product subscription fee, your Isabel Connect invoice is affected by the number of reporting accounts that you actively consult during the reference billing period. In order to optimize your consumption of our API (throughput and incurred costs), you should therefore carefully implement the `after` query parameter when addressing our [List Account Reports endpoint](/isabel-connect/api/list-account-reports).

The purpose of the `after` parameter is to prevent you from downloading the same account report several times, generating an unexpected activity on dormant or closed accounts.

Here is an example of an optimal implementation:

1.  The first time you access your account reports (run 1):

    - Use the [List Account Reports endpoint](/isabel-connect/api/list-account-reports) without setting the `after` query parameter. The response contains a list of account report resources.
    - Use the [Get Account Report endpoint](/isabel-connect/api/get-account-report) to recuperate each account report in the list.
    - Upon successful processing of the entire list, store the `id` of the last account report you recuperated as the reference cursor for this user.

2.  The second time you access your account reports (run 2):

    - Use the [List Account Reports endpoint](/isabel-connect/api/list-account-reports) while specifying, in the `after` query parameter, the `id` of the last account report you recuperated in Step 1. The response contains a list of new account report resources.
    - Use the [Get Account Report endpoint](/isabel-connect/api/get-account-report) to recuperate each account report in the list.
    - Upon successful processing of the entire list, store the `id` of the last account report you recuperated as the new reference cursor for this user.

3.  Repeat Step 2 each time you access your account reports (run 3 and others), always using the latest stored `id` in the `after` query parameter. This way you will not miss any account reports, and will only access each account report once.

**Note**: the `id` is not a sequence number, it is to be considered as random. The `after` parameter must be the `id` of the last report file in the response, as illustrated below. Selecting an `id` for the `after` parameter based on other logics (e.g., sorting by the partner) will result in unexpected behavior of the API. In our illustration:

- Run 1 contains reports 123456, 658, 96
- Run 2 contains reports 12, 78965
- Run 3 contains reports 321654, 987654, 45

| Run   | `after`  | Last account report `id` | Stored account report `id` |
|-------|----------|--------------------------|----------------------------|
| Run 1 | Not used | 96                       | 96                         |
| Run 2 | 96       | 78965                    | 78965                      |
| Run 3 | 78965    | 45                       | 45                         |

## Recover an interrupted import

Process every page returned by the list endpoint. Download and persist each report successfully before advancing the committed cursor. If a run fails, restart from the last committed `after` value and deduplicate previously stored reports by their resource ID. Do not reorder IDs or calculate a cursor numerically. Coordinate workers for the same linked user so that one worker cannot advance the cursor past another worker's unfinished downloads.

Store the account report's ID, format, linked user and processing outcome with the downloaded file. Retain the last cursor when a run returns no new reports.
