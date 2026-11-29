---
title: "Domain Preview & Retrieval"
sidebar_position: 2
---

Once you hold a kyc dataset id for a main legal entity, this workflow covers previewing which of the four domains have relevant, verified data, and then retrieving the data of the domain(s) you actually need.

![Kube KYC Domain Retrieval Flow Diagram](/img/docs/inline-a6c8a6b9f6.svg)

## Preview the four domains and the verifiedAt values of the sections in their respective domains

KUBE allows you to preview the four domains of a main legal entity, paired with the verifiedAt values for each of the sections relevant to the domain, via [GET /datasets/{id}/domains](/kube-kyc-consumer/api/domain). KUBE will respond with the name of the domains, its nested sections and the verifiedAt value for each of the sections.

As a consumer, this will allow you to determine whether the data in the domain sections is relevant to you, based on the verifiedAt value. The published response examples express `verifiedAt` as milliseconds since the Unix epoch (for example `1601360975679`). Convert that value before comparing it with timestamps in seconds.

## Retrieve the data of each domain separately

KUBE allows you to read the data of each domain individually, instead of the summarized preview above. For each domain, KUBE offers a specified endpoint. The four domains are named core, extended, tax and stock, and each covers a distinct business area:

| Domain | Endpoint | Business content |
|----|----|----|
| [Core Domain](/kube-kyc-consumer/api/core-domain) | `GET /datasets/{id}/domains/core` | Incorporation status, company identification data, incorporation information, official address, company contact details, statutes, principal and secondary activity, and foreign revenues. This is the base domain available for every legal entity on KUBE. |
| [Extended Domain](/kube-kyc-consumer/api/extended-domain) | `GET /datasets/{id}/domains/extended` | Ultimate beneficial owners (UBOs), legal representatives, and the UBO organisational chart — the people and structures behind the legal entity. |
| [Tax Domain](/kube-kyc-consumer/api/tax-domain) | `GET /datasets/{id}/domains/tax` | The legal entity’s tax situation, including FATCA/CRS status and Legal Entity Identifier (LEI) information. |
| [Stock Domain](/kube-kyc-consumer/api/stock-domain) | `GET /datasets/{id}/domains/stock` | Whether the legal entity is listed on a stock exchange, or affiliated with a company that is, and the related stock exchange information. |

Not every legal entity has data in every domain — use the preview (above) to check `verifiedAt` per section before deciding which domain(s) are worth retrieving.

## Retrieve an evidence document

Some data points in a domain response represent a document — an “evidence” in KUBE terminology. Evidence fields carry the UUID of the referenced document rather than the document itself; you retrieve the actual file (always a PDF) via a dedicated evidence endpoint.

There are two evidence endpoints, depending on whether the evidence belongs to the main legal entity or to a natural person nested within it (e.g. a legal representative or an ultimate beneficial owner):

| Evidence owner | Endpoint |
|----|----|
| Legal entity | [`GET /datasets/{id}/evidences/{evidenceId}`](/kube-kyc-consumer/api/evidence) |
| Natural person | [`GET /datasets/{id}/naturalPersons/{naturalPersonId}/evidences/{evidenceId}`](/kube-kyc-consumer/api/evidence) |

In both cases, `{id}` is the kyc dataset id of the main legal entity. For the natural person variant, `{naturalPersonId}` is the `naturalPersonId` found on the natural person object nested in the [extended domain](/kube-kyc-consumer/api/extended-domain) response (e.g. under `legalRepresentatives[].naturalPerson.naturalPersonId` or `ultimateBeneficialOwners[].naturalPerson.naturalPersonId`). The `{evidenceId}` is the UUID found on the relevant evidence field — for example `proofOfId.proofOfIdentity` on a natural person, or `fatcaCrsSelfCertifyList[].evidence.id` in the tax domain.

Both endpoints return the raw document as `application/pdf`; there is no JSON:API envelope on the response. Both may return a `404 Not Found` status code if the dataset, natural person, or evidence does not exist, a `401 Unauthorized` status code if the request is not authenticated, and a `500 Internal Server Error` status code in case of an unexpected error.

![Kube KYC Evidence Retrieval Flow Diagram](/img/docs/inline-b77d9c3681.svg)
