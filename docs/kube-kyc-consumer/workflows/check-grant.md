---
title: "Check & Grant"
sidebar_position: 1
---

This workflow covers the first part of the KYC data retrieval lifecycle: finding out whether a legal entity is already known to KUBE, and if so, requesting the access grant and kyc dataset id you need before you can read any of its domain data.

![Kube KYC Flow Diagram](/img/docs/flow.jpeg)

## Check if the main legal entity is on KUBE

KUBE allows you to check if a legal entity is known within the KUBE ecosystem as a main legal entity, via [GET /enterprises/{id}](/kube-kyc-consumer/api/enterprise). In this request, you provide the enterprise number of the legal entity that you wish to check the existence of. Kube will provide you with a status code that indicates whether the kyc dataset exists within the KUBE ecosystem.

![Kube KYC End-to-End Initial Check Flow Diagram](/img/docs/inline-1b635960f7.svg)

## Request a grant on the main legal entity

KUBE allows you to request a grant on a main legal entity, via [POST /enterprises/{id}/grant](/kube-kyc-consumer/api/grant). In this request, you provide the enterprise number of the legal entity that you have a legitimate interest in, and as such, for which you wish to receive a grant. Kube will respond with a status code that indicates whether you have received a grant on the relevant kyc dataset, paired with the kyc dataset id.

![Kube KYC End-to-End Grant Request Flow Diagram](/img/docs/inline-67ef243983.svg)

> You only need to provide the enterprise number — the grant request body itself carries no business attributes (just `type: "grant"`), and the response’s `attributes` object is empty too; the `id`, which is the kyc dataset id, is the only data returned. The grant’s presence is the meaningful part of the response: it confirms you now hold legitimate access. Any further context needed to create the grant (e.g. which contributing partner vouches for it) is resolved internally by KUBE, not supplied by you.

## Revoke a grant on the main legal entity

If you no longer have a legitimate interest in a legal entity, KUBE allows you to revoke the grant via [DELETE /enterprises/{id}/grant](/kube-kyc-consumer/api/grant). This removes the entity from your [portfolio](/kube-kyc-consumer/workflows/portfolio) and ends your access to its KYC data. This may return a `404 Not Found` status code if no grant exists to revoke, a `401 Unauthorized` status code if the request is not authenticated, and a `500 Internal Server Error` status code in case of an unexpected error.

![Kube KYC Revoke Grant Flow Diagram](/img/docs/inline-50771d53ad.svg)

## Retrieve the kyc dataset id by providing the enterprise number

KUBE allows you to request the kyc dataset id of a main legal entity, via [GET /enterprises/{id}/kycDatasetId](/kube-kyc-consumer/api/kyc-dataset). In this request, you provide the enterprise number of the legal entity that you have a legitimate interest in. Kube will respond with the kyc dataset id.
