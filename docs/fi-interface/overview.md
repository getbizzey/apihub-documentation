---
title: "FI Interface Overview"
sidebar_label: "Overview"
sidebar_position: 1
---

The **Financial Institution Interface** lets payment service providers (PSPs) exchange payment data with the Isabel 6 eBanking system through Isabel API Hub.

:::note
The original documentation site does not (yet) publish a Services page for this product. This overview summarises the capabilities described in the [API reference](/fi-interface/api/fi-interface).
:::

## Services

| Service | What it does |
|----|----|
| [Content](/fi-interface/api/content) | When a banking file is not included in the Payment Initiation request, download the banking file using its banking file id. For an instant payment, the banking file is a `pain.001.001.09` file. |
| [Signatures](/fi-interface/api/signatures) | When the signature(s) of a banking file are not included in the Payment Initiation request, download the signature data using the banking file id. |
| [Verification of Payee (VoP)](/fi-interface/api/vop) | When the VoP result(s) of a banking file are not included in the Payment Initiation request, download them using the banking file id. |
| [Report](/fi-interface/api/report) | Send a payment status notification for a payment file back to the eBanking system after execution. The eBanking system can then request the full payment status report (`pain.002.001.10`). You may include the full report in the request body, though this is not recommended for large files. |

## Next steps

- [Getting Started](/fi-interface/getting-started): set up your sandbox application.
- [Go Live](/fi-interface/go-live): move to the Beta and Production environments.
