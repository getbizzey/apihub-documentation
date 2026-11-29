/** Single source of truth for the products documented on this site. */
export type Product = {
  /** Folder under docs/, URL segment and spec file name (static/openapi/<id>.json). */
  id: string;
  name: string;
  description: string;
  /** Doc id of the generated API info page (kebab-cased spec title, e.g. "Xs2a" -> "xs-2-a"). */
  apiInfoId: string;
  /** Optional URL slug when it differs from the generated doc id. */
  apiInfoSlug?: string;
};

export const apiReferencePath = (p: Product) => `/${p.id}/api/${p.apiInfoSlug ?? p.apiInfoId}`;

export const products: Product[] = [
  {
    id: "xs2a",
    apiInfoId: "xs-2-a",
    apiInfoSlug: "xs2a",
    name: "XS2A",
    description:
      "Access account data and initiate payments at supported banks using your own regulated payment-service credentials.",
  },
  {
    id: "isabel-connect",
    apiInfoId: "isabel-connect",
    name: "Isabel Connect",
    description:
      "Enable Isabel users to aggregate their data and initiate payments across institutions.",
  },
  {
    id: "ponto-connect",
    apiInfoId: "ponto-connect",
    name: "Ponto Connect",
    description:
      "Enable Ponto users to aggregate their data and initiate payments across institutions.",
  },
  {
    id: "checkr",
    apiInfoId: "checkr",
    name: "Checkr",
    description:
      "Check invoices, verify beneficiary account ownership and detect supplier withholding obligations to help prevent payment fraud.",
  },
  {
    id: "kube-kyc-consumer",
    apiInfoId: "kube-kyc-consumer",
    name: "Kube KYC Consumer",
    description: "Retrieve verified company, representative and beneficial-owner data from Kube for your KYC process.",
  },
  {
    id: "fi-interface",
    apiInfoId: "fi-interface",
    name: "FI Interface",
    description:
      "Exchange banking files, signatures, verification of payee results and payment status reports with the Isabel 6 eBanking system.",
  },
];
