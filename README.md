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
| `static/openapi/<product>.json` | OpenAPI specs as delivered; also served as downloads |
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
the build. The current specs contain 128 operations and 166 schemas; the check
discovers these from the specs rather than relying on fixed counts.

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
