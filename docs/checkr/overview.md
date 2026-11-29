---
title: "Checkr Overview"
sidebar_label: "Overview"
sidebar_position: 1
---

## Setting the scene {#scene}

Fraud is not only a document problem; it is usually a process problem. It enters at invoice reception, lives inside counterparty and supplier management, and cashes out at the moment of payment. Three gates have to hold, and a weakness at any one of them turns the other two into theatre: screening at reception (forged supplier identities, manipulated amounts, mismatched references), discipline in counterparty management (fictitious vendors, silent IBAN changes, duplicate or split invoices), and rigour at payment execution (three-way matching, dual approval, out-of-band callbacks).

The most damaging schemes of 2026 don’t break any of these gates head-on — they exploit the human seams between them. Insider fraud is quiet and costly: roughly 40% of occupational fraud involves internal collusion (ACFE), typically a clerk who can both create a vendor and approve its invoices. Social engineering weaponises trust from the outside: Vendor Email Compromise now arrives from a genuinely authenticated supplier inbox, often grafted onto a real email thread; deepfake voice calls impersonate executives; AI-generated lures are flawless. The losses surfacing the last years throughout Europe are not anomalies — they are the new baseline.

The hardest schemes combine everything: a hijacked Peppol ID issues a structurally perfect invoice, a compromised vendor inbox confirms a “routine IBAN update,” a colluding insider waves it through, and the payment clears before anyone calls back. Each step looks legitimate in isolation. Only an end-to-end view catches the pattern.

## Invoice check and the Limits of Peppol {#invoice-check}

From **1 January 2026**, Belgium mandates structured e-invoicing in **Peppol BIS** format (**EN 16931**) for all B2B VAT-registered transactions. The aim is transparency, less VAT fraud, and consistent data. But Peppol is a transport layer: it secures how an invoice travels, not what it contains or who really sent it. A compliant invoice can still carry a forged supplier identity, an invalid VAT number, a manipulated amount, or a swapped IBAN — and Belgian researchers (SalesBridge, SafeByte) have already demonstrated fraudulent invoices flowing cleanly through the network via unclaimed Peppol IDs and uneven Access Point KYC. As Innovate Tax puts it: “fraud does not disappear — it evolves.”

This is exactly the gap a content-screening service must close: validating invoices at or before ingestion by Access Point providers, beyond structural compliance. Checking supplier data against authoritative registries, flagging suspicious amounts, mismatched PO references, anomalous descriptions, and IBANs that diverge from historical baselines — turning every incoming Peppol message into a verified, risk-scored event rather than a blindly trusted one.

### What the Service Provides

We offer a service via an **API endpoint** that allows access point providers to submit an invoice and receive back a screening result indicating whether the invoice is likely to be genuine, or whether there are red flags suggesting fraud or risk. The service is designed to be fairly easy to integrate – more about how below, less about implementation internals.

- **IBAN Name Check** Screen invoices for mismatches between the IBAN and the company name, which could suggest that the invoice was forged or manipulated.

- **Fraud / Threat Detection** Looks for signs of malicious or forged content or attachment — spoofed supplier names or addresses, invalid VAT numbers, suspicious rounding.

- **Metadata Feedback** Checks if there is suspicion of supplier PEPPOL address hijacking or if there are signs of the supplier company being in a problematic state (e.g. bankruptcy, liquidation, or cessation of activities).

- **Risk Scoring / Flagging** Returns a risk level or score, plus specific flags or warnings that indicate which parts of the invoice are problematic. Optionally returns suggestions or metadata about which checks passed, which failed, and what data might be malformed or suspect.

## Counterparty Validation: Where Trust Is Actually Earned {#counterparty-validation}

Most invoice fraud is, at its root, a vendor master problem. If the supplier file is wrong, every downstream control inherits the lie. Counterparty validation must therefore be continuous, not a one-shot onboarding check: KYC/KYB and tax ID validation at creation, identity verification of the Peppol participant (claimed ID, certified Access Point, digital signature where available), and ongoing re-verification of bank details through out-of-band channels every time they change.

Add strict segregation of duties between whoever creates a vendor, approves an invoice, and releases a payment, and audit trails on every master-data change, and the attack surface for both insiders and impersonators collapses dramatically. Peppol secures the pipe. Invoice screening secures what flows through it. Counterparty validation secures who sits at the other end. Take any one of the three away and the chain breaks — exactly where the money is.

### What the Service Provides

We offer a service via an **API endpoint** that allows access point providers to submit counterparty information and receive back a screening result indicating whether the counterparty’s IBAN and metadata are consistent and trustworthy, or whether there are red flags suggesting risk. The service is designed to be fairly easy to integrate — more about how below, less about implementation internals.

- **IBAN Name Check** Screens the submitted counterparty data for mismatches between the IBAN and the company name, which could suggest forged or manipulated payment details.

- **Metadata Feedback** Checks if there is suspicion of counterparty PEPPOL address hijacking or if there are signs of the counterparty company being in a problematic state (e.g. bankruptcy, liquidation, or cessation of activities).

- **Verification Result / Flagging** Returns specific flags or warnings indicating which counterparty checks passed and which failed, along with metadata about the IBAN-name match outcome and the current status of the counterparty entity. Optionally returns suggestions about what data might be malformed, outdated, or suspect.

## Withholding Check: Paying the Right Party the Right Amount {#withholding-check}

Fraud is not the only way a payment can go wrong. Under Belgian law a supplier can be subject to an **invoice withholding obligation**: when it carries outstanding fiscal or social debt, the customer must withhold part of the invoice amount and pay it to the competent authority rather than to the supplier. The obligation attaches to the payment, not to the invoice — a customer who pays the supplier in full while an obligation is in force can be held liable for the amount that should have been withheld.

Because the obligation can appear and disappear between the moment an invoice is received and the moment it is paid, it has to be checked at payment time, not at onboarding. Doing that by hand does not scale: the status has to be looked up per supplier, per payment run, and the result has to be retained as evidence that the check took place.

### The Legal Background

The obligation follows from **articles 30bis and 30ter of the law of 27 June 1969**. Four categories of work fall within its scope: immovable works, with the exception of certain activities of the agriculture, horticulture and forestry sectors that are explicitly excluded; the delivery of ready-mixed concrete referred to in article 1a, paragraph 5, twenty-eighth indent of the royal decree of 4 March 1975 establishing the Joint Committee for the Construction Industry; work falling under the joint committee for guarding and/or surveillance services; and work in the meat sector. Principals, contractors and subcontractors who have such work carried out must verify whether their contractor or subcontractor has social debts (towards the NSSO, the OPOC or FSEG funds, or INASTI) or tax debts (towards the FPS Finance). When a debt exists, they must withhold a percentage of each invoice excluding VAT and pay it to the competent authority instead of to the supplier: 35% for social debts towards the NSSO and the funds, 15% for INASTI debts and 15% for tax debts, with the combined withholding on a single invoice capped at 50%. Individuals having work carried out for strictly private purposes are out of scope, and a supplier that has obtained a payment plan or strictly respects a court-ordered schedule can be exempted. A party that fails to withhold owes an administrative fine — equal to the amount that should have been withheld on the social side, double that amount on the tax side — and becomes jointly and severally liable for its counterparty’s debts, up to the total price of the works excluding VAT. The authoritative description of the regime is published by the Belgian social security administration on its [Article 30bis — withholding obligation](https://www.socialsecurity.be/site_fr/employer/applics/30bis/index.htm) page.

### What the Service Provides

Detecting the obligation is part of the checks you already use, so there is nothing extra to integrate. A dedicated endpoint is available for the step that follows: computing what to withhold and where to pay it.

- **Included in Invoice Check** Every invoice you submit is screened for a withholding obligation automatically. When one applies it is reported among the invoice’s other findings, and you are told explicitly when the supplier’s status could not be established rather than being left to assume that all is well.

- **Included in Beneficiary Check** When you verify a supplier’s payment details, you can ask at the same time whether that supplier currently carries an obligation towards you, and receive the answer in the same response.

- **An Answer for the Payment in Front of You** The status is established at the moment you ask rather than taken from a periodic extract, so it reflects the situation for the payment run you are about to release.

### Withholding Payments Details

Knowing that an obligation applies is not enough to release a payment: you still need the amount to withhold, the account it goes to and the structured communication that lets the authority reconcile it. The **withholding-payments-details** endpoint produces exactly that. You post the supplier’s enterprise number, your own enterprise identifier and the list of invoices you are about to settle — each with its number, its date and its amount excluding VAT in eurocents — and receive the payment instructions for both sides of the regime.

- **Social and Fiscal, Side by Side** The response reports the social and the fiscal obligation separately, each with whether it applies, the applicable withholding percentage, the date its status expires and a reference identifying the check that was performed. Keep that reference: it is the evidence that the status was established for this payment run.

- **One Social Payment for the Whole Batch** The social side returns a single amount and a single structured communication covering all the invoices in the request, payable to the NSSO. You do not split it per invoice.

- **One Fiscal Entry per Invoice** The fiscal side returns one entry per submitted invoice, each with its own amount and communication. Above a threshold of 714300 eurocents excluding VAT the entry is flagged as requiring an attestation, and the amount and communication are deliberately omitted — for those invoices the figures must be taken from the withholding attestation issued by the FPS Finance rather than computed.

- **Ready to Execute** Each amount comes with the account to pay it to and the structured communication to quote, so the withholding can be written straight into your payment file. You prepare it in the same run as the invoice it belongs to, with no manual lookup in the authorities’ web applications.

## Who is this Service For {#audience}

- **Peppol access point providers** who want to offer added invoice screening to improve their customer security.
- **Businesses** (suppliers or buyers) who want protection against invoice fraud or master-vendor database updates.
- **Businesses paying Belgian suppliers** who have to establish, at payment time, whether an invoice withholding obligation applies.

## Benefits

- Reduce risk of fraudulent invoices entering systems.
- Decrease risk of ERP system takeover by malicious senders.
- Save time and costs in manual review processes.
- Increase trust in invoice interchange and reduce disputes.
- Decrease likelihood of master-vendor database malicious updates.
- Decrease the burden of managing VoP answers at payment time.
- Avoid liability for a supplier’s outstanding fiscal and social debt by withholding when the law requires it.

## Development Resources

Ibanity offers a series of assets that you can leverage during the development of the application that you want to integrate with Checkr. To benefit from these services, you just need to create an account on our [developer portal](https://developer.isabel.eu).

Ibanity development assets:

- [Developer portal](https://developer.isabel.eu)

- Sandbox

  To support developers and integrators, we provide a **sandbox environment** where the API can be tested using real invoice data in a safe and controlled way. The sandbox is designed to replicate the behavior of the production service as closely as possible, while applying certain [usage limits](/checkr/api/checkr) to ensure fair access.

### Key Features of the sandbox

- **Realistic Testing** Submit actual invoice files (in JSON or XML) and receive back screening results including status, risk score, and flags.

- **Full Functionality** All validation, fraud detection, and compliance checks are performed in the same way as in production.

- **Safe Environment** No data is persisted or used outside the sandbox; all invoices are discarded after processing.

### Purpose of the sandbox

The sandbox is intended for:

- Initial integration and testing by access point providers.
- Demonstrations and proof-of-concepts.
- Training and familiarization with the API before moving to production.

When you are ready to go live, you can switch to the production endpoint using the same API structure with higher throughput and SLA guarantees.
