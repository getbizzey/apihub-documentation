---
title: "Portfolio"
sidebar_position: 3
---

A portfolio is the list of main legal entities on KUBE for which you, as a consumer, currently hold an active access grant. Each entry represents a confirmed legitimate business interest that authorizes you to read that legal entity’s KYC data.

![Kube KYC Portfolio Flow Diagram](/img/docs/inline-310adef3ee.svg)

## Retrieve your portfolio of granted legal entities

KUBE allows you to retrieve your portfolio via [GET /grants](/kube-kyc-consumer/api/portfolio), with optional `page` and `pageSize` query parameters. The response is a paginated list, where each entry contains the `enterpriseNumber` and `kycDatasetId` of a legal entity you have been granted access to.

This is typically used to audit or refresh your own records of which legal entities you currently have standing access to, without having to track every individual grant yourself.
