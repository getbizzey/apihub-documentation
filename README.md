# Isabel API Hub Documentation

Docusaurus site for the Isabel API Hub, migrated from https://documentation.isabel.eu.

```bash
pnpm install
pnpm start        # regenerates the API reference, then starts the dev server
pnpm build        # regenerates the API reference, then builds to ./build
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

## Updating the API reference

Replace the spec in `static/openapi/<product>.json` and run `pnpm gen-api` (also run by `start`/`build`).
`scripts/prepare-specs.mjs` first writes a normalised copy to `.openapi/`: it rewrites links to the old
site, fixes unbalanced HTML in descriptions (MDX is strict) and resolves operationId/tag doc-id collisions.

To add a product: add the spec, an entry in `products.ts` and a sidebar in `sidebars.ts`.

## Migration scripts

`scripts/migration/` holds the one-off scripts used to crawl the old Vue site with headless Chrome
(`crawl.py`) and convert it to Markdown with pandoc (`convert.py`). The Markdown in `docs/` is now the
source of truth and has been edited since, so re-running `convert.py` will overwrite those edits.
