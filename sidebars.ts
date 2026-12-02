import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";
import type { SidebarItemConfig } from "@docusaurus/plugin-content-docs/src/sidebars/types";

/**
 * Functional docs are grouped per product; each product sidebar ends with its
 * API reference, which is generated from static/openapi/<product>.json into
 * docs/<product>/api (run `pnpm gen-api-docs all` after changing a spec).
 */

const category = (label: string, items: string[]): SidebarItemConfig => ({
  type: "category",
  label,
  collapsed: false,
  items,
});

const apiReference = (product: string, infoDocId: string): SidebarItemConfig => ({
  type: "category",
  label: "API Reference",
  link: { type: "doc", id: `${product}/api/${infoDocId}` },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  items: require(`./docs/${product}/api/sidebar.ts`).default.slice(1), // first item is the info doc
});

const sidebars: SidebarsConfig = {
  fundamentals: [
    "fundamentals/choose-a-product",
    "fundamentals/integrate-with-ai",
    "fundamentals/getting-started",
    "fundamentals/authentication",
    "fundamentals/security",
    "fundamentals/api-conventions",
    "fundamentals/errors",
    "fundamentals/testing",
    "fundamentals/versioning",
    "fundamentals/webhooks",
    "fundamentals/webhook-keys",
    "fundamentals/webhook-events",
    "fundamentals/go-live",
  ],

  xs2a: [
    "xs2a/overview",
    "xs2a/getting-started",
    category("Workflows", ["xs2a/workflows/access-to-accounts", "xs2a/workflows/payments"]),
    category("Security", ["xs2a/security/customer-access-tokens"]),
    "xs2a/go-live",
    "xs2a/faq",
    "xs2a/glossary",
    "xs2a/changelog",
    apiReference("xs2a", "xs-2-a"),
  ],

  "isabel-connect": [
    "isabel-connect/overview",
    "isabel-connect/getting-started",
    category("Workflows", [
      "isabel-connect/workflows/user-linking",
      "isabel-connect/workflows/user-unlinking",
      "isabel-connect/workflows/payment-initiation",
      "isabel-connect/workflows/account-information",
      "isabel-connect/workflows/account-reports",
    ]),
    "isabel-connect/go-live",
    "isabel-connect/faq",
    "isabel-connect/changelog",
    apiReference("isabel-connect", "isabel-connect"),
  ],

  "ponto-connect": [
    "ponto-connect/overview",
    "ponto-connect/getting-started",
    category("Workflows", [
      "ponto-connect/workflows/access-authorization",
      "ponto-connect/workflows/access-revocation",
      "ponto-connect/workflows/account-information",
      "ponto-connect/workflows/account-reauthorization",
      "ponto-connect/workflows/payment-activation",
      "ponto-connect/workflows/payment-request-activation",
      "ponto-connect/workflows/payment-initiation",
      "ponto-connect/workflows/payment-request",
    ]),
    category("Integrations", [
      "ponto-connect/integrations/lifecycle",
      "ponto-connect/integrations/billing",
    ]),
    "ponto-connect/go-live",
    "ponto-connect/faq",
    "ponto-connect/changelog",
    "ponto-connect/migration-v2",
    apiReference("ponto-connect", "ponto-connect"),
  ],

  checkr: [
    "checkr/overview",
    "checkr/getting-started",
    "checkr/limits",
    "checkr/go-live",
    "checkr/faq",
    "checkr/changelog",
    apiReference("checkr", "checkr"),
  ],

  "kube-kyc-consumer": [
    "kube-kyc-consumer/overview",
    "kube-kyc-consumer/getting-started",
    category("Workflows", [
      "kube-kyc-consumer/workflows/check-grant",
      "kube-kyc-consumer/workflows/domain-preview-retrieval",
      "kube-kyc-consumer/workflows/portfolio",
    ]),
    "kube-kyc-consumer/go-live",
    apiReference("kube-kyc-consumer", "kube-kyc-consumer"),
  ],

  "fi-interface": [
    "fi-interface/overview",
    "fi-interface/getting-started",
    "fi-interface/workflow",
    "fi-interface/go-live",
    apiReference("fi-interface", "fi-interface"),
  ],

  support: [
    "support/index",
    "support/developer-portal",
    "support/service-desk",
    "support/http-signature-generator",
  ],
};

export default sidebars;
