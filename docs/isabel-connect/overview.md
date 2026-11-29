---
title: "Isabel Connect Overview"
sidebar_label: "Overview"
sidebar_position: 1
---

## Setting the scene {#scene}

The Isabel 6 multi-banking application allows companies to easily aggregate business bank accounts so end users can access, monitor and manage all of their company’s accounts with a single login and unified interface.

Thanks to Isabel Connect, Isabel 6 users can now access their Isabel 6 data and initiate payments in Isabel 6 directly from their favorite third-party software (ERP system, accounting package, cash management systems…), through an easy and secure API.

As a third-party software developer, you can leverage Isabel Connect to help your customers become more efficient by allowing them to better integrate Isabel 6 account information and payment initiation flows in their business processes. In addition, by becoming a partner of Isabel, you have direct access to all of our banks and prepare for a deeper integration with the other value-added services on our road map.

You are not bound to limit your integration to one customer user. Several Isabel 6 users can perform a user linking with your application (i.e. have multiple users linked in parallel), each of them getting access to their own bank accounts and each of them being able to send payments in their name from within your application.

![Isabel Connect API diagram](/img/docs/isabel-connect-scene-Cq-qRJ96.svg)

## Services

### Bulk Payment Initiation

Isabel Connect allows you to initiate payment transactions in bulk on behalf of your customer users via payment files. It is important to understand that your payment initiation requests are not sent directly to the banks via Isabel Connect.

Instead, the payment initiation requests are sent to Isabel 6 and your customer must log into Isabel 6 in order to sign the payments, in accordance with their usual authorization flow. With Isabel Connect, you can also check the upload status of the payment transactions that you initiated in the name of the user.

The following payment instruments are supported by Isabel Connect. More formats might be supported in the future:

- Customer Credit Transfer Initiation (pain.001.001.03, pain.001.001.02, pain.001.001.09)
- ­Customer Direct Debit Initiation (pain.008.001.02, pain.008.001.01, pain.008.001.08)

Additional details on these formats can be found on Isabel 6 web page: [supported banking file formats and their corresponding specifications](https://www.isabel.eu/knowledge_base_ibs6/en/03_client_solutions/04_ebanking/02_transactions/01_creating_transactions/isabel-6-supported-banking-file-formats.html).

You can upload payment files of up to 100 MB through Isabel Connect. Tip: we recommend flattening large XML files by removing all whitespaces and carriage returns between tags, to produce a document on a single line. This should reduce the file size up to about 30% without any loss of payment data.

For a more detailed description of the payment initiation services of Isabel Connect, please refer to the [workflow documentation](/isabel-connect/workflows/payment-initiation).

### Account Information

Isabel Connect allows you to collect the account information from Isabel 6 in the name of the linked user. You can retrieve the list of accounts, the details of a specific account, the account balances and transaction history of the linked user.

For a more detailed description of the account information services of Isabel Connect, please refer to the [workflow documentation](/isabel-connect/workflows/account-information).

### Account Reports

Isabel Connect allows you to collect the reporting files from Isabel 6 in the name of the linked user. You can access the list of reporting files that are available for download for the linked user and individually download the files of your choice.

The reporting files are provided by Isabel Connect in the same formats as in Isabel 6. The following formats are supported by Isabel Connect. More formats might be supported in the future:

- CODA (all versions \> 2.1) (end-of-day statements)
- Camt.053.001.02 / camt.053.001.03 / CAMT.053.001.08 (end-of-day statements)
- Camt.052.001.02 / camt.052.001.03 / CAMT.052.001.08 (Intraday account reports)
- Camt.054.001.02 / camt.054.001.03 (credit and debit notifications)
- MT940 (end-of-day statements)
- MT941 (intraday balance statement)
- MT942 (intraday transaction report)
- UNKNOWN: Files which are not one of the “known” formats (usually country specific formats or bank specific files). Contact your bank for a list of available options.

Additional details on these formats can be found on Isabel 6 web page: [supported banking file formats and their corresponding specifications](https://www.isabel.eu/knowledge_base_ibs6/en/03_client_solutions/04_ebanking/02_transactions/01_creating_transactions/isabel-6-supported-banking-file-formats.html).

You can download reporting files of up to 200 MB through Isabel Connect.

**Tips:**

- We recommend spreading (randomly) your download activities between 1 am and 7 am, if you are a large consumer of the Account Reports API. This approach allows our partners to be better in sync with our processing of their customers’ end of day account information, since these files are usually made available to Isabel by the banks during the night. By spreading your API calls over the night, you contribute to moderating the risk of API responsiveness reduction, and you help us maximizing the API throughput for all Isabel Connect partners.

- Isabel 6 processes most of your customers’ end of day account information before 6 am. However, it happens that some files could not be processed in time for technical reasons. Make sure to recuperate these leftovers by scheduling download activities after 7 am as well, for example every 15 or 30 minutes.

For a more detailed description of the account reports services of Isabel Connect, please refer to the [workflow documentation](/isabel-connect/workflows/account-reports).

## Development Resources

Isabel API Hub offers a series of assets that you can leverage during the development of the application that you want to integrate with Isabel Connect. To benefit from these services, you just need to create an account on our [developer portal](https://developer.isabel.eu).

Isabel API Hub development assets:

- [Developer portal](https://developer.isabel.eu)

- Sandbox:

  Our Isabel Connect sandbox contains hard-coded fake data that you can leverage to test your implementation. The Isabel Connect sandbox interface is identical to the live interface (Beta and Production), with the exception of the [user linking flow](/isabel-connect/workflows/user-linking).

  Although it is not currently possible to test the end-to-end user linking flow in the sandbox environment, you can nevertheless test the [refresh token](/isabel-connect/api/isabel-connect) and [access token](/isabel-connect/api/isabel-connect) endpoints using the following fake OAuth2 credentials:

  - ­client_id = “valid_client_id”
  - ­client_secret = “valid_client_secret”
  - authorization_code = “valid_authorization_code”
  - refresh_token = “valid_refresh_token”

  Note that the use of a valid access token is mandatory in the sandbox.

- [Comprehensive documentation](/)

- [Service Desk](/support/service-desk)

- [Open-source client libraries](https://github.com/ibanity)
