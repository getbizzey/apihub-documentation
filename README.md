# Isabel API Hub Documentation

Docusaurus site for the Isabel API Hub, migrated from https://documentation.isabel.eu.

Requires Node.js 22 or newer and the pnpm version pinned in `package.json`.

```bash
pnpm install
pnpm start        # regenerates the API reference, then starts the dev server
pnpm build        # regenerates the API reference, builds to ./build, and verifies MCP coverage
```

## Structure

| Path | Content |
|---|---|
| `docs/fundamentals/` | Cross-product guides: Getting Started, Go Live, Security, Versioning, Webhooks |
| `docs/<product>/` | Functional docs per product: Overview, Getting Started, Workflows, Go Live, FAQ, Glossary, Changelog |
| `docs/<product>/api/` | **Generated** API reference (git-ignored; do not edit) |
| `docs/support/` | Support pages, incl. the HTTP Signature Generator (`src/components/HttpSignatureGenerator`) |
| `static/openapi/<product>.json` | Curated OpenAPI specs; also served as downloads |
| `products.ts` | Product list used by the navbar, footer, homepage and API config |
| `sidebars.ts` | Sidebar per section/product; each product sidebar ends with its API reference |
| `redirects.ts` | Redirects from old documentation.isabel.eu URLs |

## Documentation MCP server

[`docusaurus-plugin-mcp-server`](https://github.com/scalvert/docusaurus-plugin-mcp-server)
builds the searchable bundle at `build/mcp/bundle.json`. It exposes `docs_search` and
`docs_fetch` for guides and the API reference, including individual page sections.

The navbar's **Install MCP** button lets readers copy installation commands or
configuration for their AI tool. It uses the MCP plugin's server name and endpoint
URL and is also available in the mobile navigation menu.
The reader-facing guide is `docs/fundamentals/integrate-with-ai.mdx`, promoted on the
homepage. Update its commands if the server name or endpoint URL changes.
Preferred clients are ordered in `src/theme/NavbarItem/ComponentTypes.tsx`; the
remaining clients follow alphabetically. The pnpm patch in `patches/` makes the
plugin preserve that explicit order. Revisit the patch when upgrading the plugin.

All six OpenAPI specs in `static/openapi/` are included: XS2A, Isabel Connect, Ponto
Connect, Checkr, Kube KYC Consumer, and FI Interface. The API theme renders some
details dynamically, so `scripts/openapi-mcp.ts` adds server-rendered, agent-only
definitions to each generated operation and schema page. These include parameters,
request bodies, response schemas and examples, servers, and security requirements,
with schema references resolved by the OpenAPI plugin. They are available in MCP
without adding duplicate content to the visible API pages.

Every production build checks the indexed definitions against the prepared specs,
including nested schema fields. Missing operations, schemas, or changed values fail
the build. Counts are discovered from the specs rather than fixed in the check.

Build and run the endpoint locally:

```bash
pnpm build
pnpm start       # website and MCP at http://localhost:3000/mcp
```

In another terminal:

```bash
curl http://localhost:3000/mcp  # status JSON with initialized: true
pnpm verify:mcp               # rerun bundle and OpenAPI coverage checks
codex mcp add --url http://localhost:3000/mcp isabel-api-hub-docs
```

The development server mounts the MCP handler at `/mcp`, and the Install MCP button
uses the current local origin in development. MCP reads the last production build;
after changing documentation, run `pnpm build` and restart `pnpm start` to refresh
the indexed content. Normal website edits still update through hot reloading.

`pnpm serve:mcp` runs an endpoint-only process on port 3456 (override with `PORT`).
`pnpm serve` previews the static website and needs that separate MCP process.

### Publishing the endpoint

Deploy `build/` to the documentation host and run `pnpm serve:mcp` with Node.js 22+
from the same checkout and build. Route `/mcp` on `documentation.isabel.eu` to this
process. For example, if nginx already serves the static site:

```nginx
location = /mcp {
    proxy_pass http://127.0.0.1:3456;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_buffering off;
}
```

The target public endpoint is `https://documentation.isabel.eu/mcp`. Forward all
HTTP methods: MCP uses POST, the status check uses GET, and CORS preflight uses
OPTIONS. Check the public URL returns status JSON before connecting clients:

```json
{
  "mcpServers": {
    "isabel-api-hub-docs": {
      "url": "https://documentation.isabel.eu/mcp"
    }
  }
}
```

Uploading the static build alone does not run an MCP endpoint. For a serverless
host, deploy the bundle with a handler using the plugin's
[`platform deployment guide`](https://docusaurus-plugin-mcp-server.vercel.app/docs/deploy).
If the endpoint is hosted on a separate domain, set `server.url` in the MCP plugin
configuration to that URL; documentation links still use the site's `url`.

## Updating the API reference

Replace the spec in `static/openapi/<product>.json` and run `pnpm gen-api` (also run by `start`/`build`).
`scripts/prepare-specs.mjs` first writes a normalised copy to `.openapi/`: it rewrites links to the old
site, fixes unbalanced HTML in descriptions (MDX is strict) and resolves operationId/tag doc-id collisions.

To add a product: add the spec, an entry in `products.ts` and a sidebar in `sidebars.ts`.

## Migration scripts

`scripts/migration/` holds the one-off scripts used to crawl the old Vue site with headless Chrome
(`crawl.py`) and convert it to Markdown with pandoc (`convert.py`). The Markdown in `docs/` is now the
source of truth and has been edited since, so re-running `convert.py` will overwrite those edits.

## Local documentation search

The site uses `@easyops-cn/docusaurus-search-local`, following the Docusaurus
[local-search integration](https://docusaurus.io/docs/search#using-local-search).
The production build writes hashed search indexes into `build/`. No hosted search
service or API key is needed. Command+K / Ctrl+K focuses the search field.
Product contexts narrow results; the homepage searches all contexts. The search
page also lets readers select contexts. Agent-only OpenAPI definitions are excluded
from the human search index to avoid duplicate results.

Search indexes are produced by `pnpm build`. Preview with `pnpm serve` to test
search against the current content; `pnpm start` does not rebuild those indexes.

## Documentation quality checks

`pnpm build` also runs `pnpm verify:docs`: it checks JSON examples against their
request/response schemas, the security guide's digest and RSA-PSS signature, empty
Markdown navigation links, rendered links and anchors (including absolute URLs to
this documentation host), image assets and local-search artifacts. Unmapped legacy
API anchors fail during spec preparation rather than silently landing on an API
introduction. `pnpm test` exercises signature verification and concurrent duplicate
receipt in the downloadable webhook receiver.

Update `static/openapi/` rather than generated files under `docs/*/api/`. These
specs are curated documentation sources: keep the downloads and rendered reference
consistent. The documentation review restored missing OAuth and XML operations
from the original public site's definitions and checked OAuth/upload behavior
against the official `ibanity-ruby` source. Nested fields previously exported as
opaque objects were expanded from published response examples; they do not claim
that every optional field is always returned.

### Information requiring product-owner follow-up

The guides explicitly identify these dependencies instead of inventing defaults:

- Stable self-service Kube sandbox fixtures and FI Interface exchange fixtures.
- PSP-side FI initiation/report-retrieval contracts, acceptance criteria and scope
  assignments, which are agreed during onboarding.
- Ponto background synchronization timezone; the guide avoids assuming one.
- A guaranteed webhook retry schedule, maximum attempts and idempotency retention
  windows, which the supplied product documentation does not define.
- Complete endpoint-specific error payload contracts and optional-field guarantees.
  Error descriptions are documented without inventing a shared response schema.
- Current commercial, eligibility, certificate-policy and data-retention terms.
  Review those with the product owners before changing the corresponding promises.

When updating a guide, verify its quickstart, links, API version and sandbox/live
behavior. Record the evidence for contract changes in the PR description. Screenshots
must supplement written steps, and historical migrations belong on migration pages.
