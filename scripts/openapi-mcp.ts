import {
  createApiPageMD,
  createSchemaPageMD,
} from "docusaurus-plugin-openapi-docs/lib/markdown";
import type {
  ApiPageMetadata,
  SchemaPageMetadata,
} from "docusaurus-plugin-openapi-docs/src/types";

/** Keep API details in server-rendered HTML so MCP can index the interactive API pages. */
function forAgents(title: string, definition: unknown): string {
  // A JSX string expression safely preserves descriptions containing HTML, braces,
  // or code fences. A plain pre avoids highlighting large schemas during SSR.
  const text = JSON.stringify(JSON.stringify(definition, null, 2));
  return `
import { ForAgents } from "docusaurus-plugin-mcp-server/theme";

<ForAgents>

## ${title}

<pre>{${text}}</pre>

</ForAgents>
`;
}

export function createMcpApiPageMD(page: ApiPageMetadata): string {
  // The OpenAPI plugin has already resolved references, inherited servers and
  // security, and merged path-level parameters into this operation.
  const { postman, proxy, jsonRequestBodyExample, info, ...operation } = page.api;
  const markdown = createApiPageMD(page).replace(
    '<Heading\n  id={"request"}',
    ':::note Before sending a request\nRun requests from your server with the client TLS certificate. Add the token and any required HTTP signature for this product; see [authentication](/fundamentals/authentication) and the product quickstart. Generic HTTP code snippets do not configure your client certificate.\n:::\n\n<Heading\n  id={"request"}',
  );
  // Category cards and search snippets read frontmatter as plain text.
  const summary = String(page.api.description ?? page.title).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 240);
  const readable = markdown.replace(/^description: .*$/m, () => `description: ${JSON.stringify(summary)}`);
  return readable + forAgents("OpenAPI definition", {
    ...operation,
    summary: page.title,
  });
}

export function createMcpSchemaPageMD(page: SchemaPageMetadata): string {
  return createSchemaPageMD(page) + forAgents("OpenAPI schema", page.schema);
}
