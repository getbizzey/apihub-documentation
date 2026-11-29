---
title: "Kube KYC Consumer Overview"
sidebar_label: "Overview"
sidebar_position: 1
---

## Glossary

| Term | Description |
|----|----|
| Consumer | A platform user that is only able to consume data |
| Contributor | A platform user that is able to consume and provide data |
| KYC dataset | A dataset within KUBE that holds data about the legal entity |
| Legal entity | A kyc dataset within KUBE |
| Main legal entity | A stand-alone kyc dataset that is not referenced by another kyc dataset |
| Related legal entity | A kyc dataset that is known in the context of, and as such, is referenced by another kyc dataset |
| Natural person, natural person dataset | A resource within KUBE that holds data relevant to the natural person |
| Evidence | A file, document |
| Grant | An access grant that represents a legitimate interest in the dataset and its data relevant to the legal entities and natural persons |
| Domain | A collection of sections of a kyc dataset that have business value |

## Setting the scene

As a bank, financial institution or any other company required to apply AML/KYC processes for your customers, Kube can help make your processes more efficient by providing verified customer data on your clients.

Kube KYC provides a secure and easy-to-use API that allows you to access relevant customer data, verified by contributing partners in the Kube ecosystem.

The diagram below visualizes the overall lifecycle of KYC data in the Kube ecosystem, end to end. Steps 1 and 2 — a contributing partner verifying data and KUBE storing it — happen before you, as a consumer, are involved at all, and are **not** part of the Kube KYC Consumer API; they’re shown here purely for context on where the data you consume comes from and why it keeps being refreshed.

![Kube KYC Data Lifecycle Diagram](/img/docs/kube_kyc_data_lifecycle.svg)

## Concepts

### Main legal entity

A main legal entity is a kyc dataset that is not referenced by another kyc dataset. Whether a kyc dataset is a main legal entity or a related legal entity is determined by the context. A related legal entity is always referenced by a main legal entity. A main legal entity does not always have to reference a related legal entity. This is dependant on the business data.

As a KUBE consumer, you will only request grants to access main legal entities, and as such, you will only read main legal entities, paired with the nested objects in the same response that KUBE provides to your read request.

### Related legal entity

A related legal entity is a kyc dataset that is referenced by another kyc dataset. Whether a kyc dataset is a main legal entity or a related legal entity is determined by the context. A related legal entity is always referenced by a main legal entity. A main legal entity does not always have to reference a related legal entity. This is dependant on the business data. A related legal entity is, in essence, a legal representative that is ultimately represented by a permanent representative, being a natural person.

The data for a related legal entity is limited to the sections companyCd and AddressOfficial. In essence, it is a very limited kyc dataset.

The legal entities remain unique in the KUBE ecosystem. This means that a kyc dataset can be a main legal entity and a related legal entity at the same time, depending on the different contexts the kyc dataset is known in.

As a KUBE consumer, you will never request a grant for a related legal entity. The data of the related legal entity will be nested in the responses to your read requests performed on the main legal entity.

### Natural person

A Natural person within KUBE is a physical person and always exists in a specific context. They can have different roles in one or more legal entities and are an indispensable part of KYC. In the context of a legal entity, i.e. a kyc dataset, a natural person can be an ultimate beneficial owner or a legal representative. A natural person can also be a permanent representative, when it is represented through a related legal entity towards the main legal entity. Without any of these roles in KUBE, a natural person cannot remain in existence in the KUBE ecosystem.

Every natural person is, technically, a separate entity within Kube. The link between a natural person and a main legal entity is determined by the reference from the main legal entity to the natural person. This is based on a universally unique identifier. A consumer will always read a main legal entity and therefore, will read a natural person in the specific context that is relevant to the main legal entity. KUBE will nest the data of the natural person in the response towards the consumer.

### Evidences

Some of the data points available via KUBE represent a document. Within the KUBE ecosystem, these documents are called “evidences”. These evidences are stored separately and are referenced through a UUID. In the domain responses to the consumer, KUBE provides the UUID of the evidence. At the moment, KUBE only exchanges PDF files.

#### Legal entity evidences

The evidences that are relevant to the legal entity. These are referenced by UUID from the respective evidence fields in the kyc dataset object, i.e. the legal entity object.

#### Natural person evidences

The evidences that are relevant to the natural person. These are referenced by UUID from the respective evidence fields in the natural person object.
