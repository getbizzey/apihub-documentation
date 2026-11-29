/**
 * Client-side redirects from documentation.isabel.eu (Vue site) URLs to the new structure,
 * so existing bookmarks and external links keep working.
 */
import { apiReferencePath, products } from "./products";

type Redirect = { from: string | string[]; to: string };

/** API versions that the old site exposed in its URLs (/<product>/<version>/...). */
const legacyVersions: Record<string, number[]> = {
  xs2a: [1],
  "isabel-connect": [2],
  "ponto-connect": [1, 2],
  checkr: [1],
  "kube-kyc-consumer": [1],
  "fi-interface": [1],
};

const fundamentals = ["getting-started", "go-live", "security", "versioning", "webhooks"];

const redirects: Redirect[] = [
  ...fundamentals.map((slug) => ({ from: `/${slug}`, to: `/fundamentals/${slug}` })),
  { from: "/http-signature", to: "/fundamentals/security" },
  { from: ["/webhooks/api", "/webhooks/1/api", "/webhooks/api/curl", "/webhooks/1/api/curl"], to: "/fundamentals/webhook-keys" },

  ...products.flatMap((p) => {
    const versions = legacyVersions[p.id] ?? [];
    const v = (suffix: string) => versions.map((n) => `/${p.id}/${n}/${suffix}`);
    const langs = ["curl", "ruby", "java", "elixir"];
    return [
      {
        from: [`/${p.id}`, `/${p.id}/products`, `/${p.id}/services`, `/products/${p.id}`, ...v("products"), ...v("services")],
        to: `/${p.id}/overview`,
      },
      { from: v("getting-started"), to: `/${p.id}/getting-started` },
      { from: v("go-live"), to: `/${p.id}/go-live` },
      {
        from: [
          `/${p.id}/api`,
          ...langs.map((l) => `/${p.id}/api/${l}`),
          ...v("api"),
          ...langs.flatMap((l) => v(`api/${l}`)),
        ],
        to: apiReferencePath(p),
      },
    ].filter((r) => r.from.length > 0);
  }),
];

export default redirects;
