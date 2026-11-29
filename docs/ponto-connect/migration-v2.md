---
title: Migrate Ponto Connect to version 2
sidebar_label: Version 2 migration
---

Version 1 reached its documented end of life on 15 June 2023. This page describes the migration for maintainers of existing integrations. New integrations should use the current quickstart.

## Migration steps

In this guide we describe the important steps to migrate from Ponto Connect version 1 to version 2.

### Version management

First of all, you can manage the version used by default via our developer portal or override this default for a specific call via the `Accept` HTTP header.

The transition period described in the original announcement has ended.

For more details on how versioning works on Isabel API Hub, [click here](/fundamentals/versioning#non-breaking-changes)

### Step 1 - Update your account information implementation.

With V2, **you are not allowed to create account information synchronizations in the background anymore** (i.e., when your customer is not actively requesting it). Ponto is now [synchronizing account information 4 times a day automatically](/ponto-connect/workflows/account-information).

For most use cases, this means that you can simplify your implementation by removing the code that was creating the synchronizations in the background and only keep the part that is listing the account details and transactions.

We advise you to implement our [webhooks](/ponto-connect/workflows/account-information#webhooks) feature to be notified of the output when a synchronization finished.

When the user is [actively requesting it](/ponto-connect/workflows/account-information#initiating-synchronization-requests), you *may* still trigger a synchronization yourself. In that case the new `customerIpAddress` attribute is now mandatory when creating a [synchronization](/ponto-connect/api/create-synchronization). You can create a maximum of **50 synchronizations** per day per account, the limit between two **attended** synchronizations was reduced from 30 minutes in V1 to 5 minutes in V2.

### Step 2 - Migrate your HTTP signature implementation

The deprecated `rsa-sha256` signature scheme isn’t supported anymore. If you are still signing your requests with this scheme you should migrate to [hs2019](/fundamentals/security#http-signature) instead

### Step 3 - Deploy your new implementation

Once ready, you should deploy your new implementation and start using version 2 by updating it on the developer portal (in the settings tab of the Ponto Connect product).
