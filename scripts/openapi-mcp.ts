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

const SUMMARY_LENGTH = 240;

/** Plain-text summary of an HTML/Markdown description, safe inside a double-quoted YAML string. */
function plainSummary(description: string): string {
  const text = description
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // Markdown links
    .replace(/<\/?(?:a|b|code|em|i|span|strong)\b[^>]*>/gi, "") // inline tags join words
    .replace(/<\/?[a-z][^>]*>/gi, " ") // block tags separate words
    .replace(/[`\\]|\*\*/g, "")
    .replace(/"/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= SUMMARY_LENGTH) return text;
  return `${text.slice(0, SUMMARY_LENGTH).replace(/\s+\S*$/, "")}…`;
}

export function createMcpApiPageMD(page: ApiPageMetadata): string {
  // The OpenAPI plugin has already resolved references, inherited servers and
  // security, and merged path-level parameters into this operation.
  const { postman, proxy, jsonRequestBodyExample, info, ...operation } = page.api;
  const markdown = createApiPageMD(page).replace(
    '<Heading\n  id={"request"}',
    ':::note[Before sending a request]\nRun requests from your server with the client TLS certificate. Add the token and any required HTTP signature for this product; see [authentication](/fundamentals/authentication) and the product quickstart. Generic HTTP code snippets do not configure your client certificate.\n:::\n\n<Heading\n  id={"request"}',
  );
  // Category cards, meta tags and search snippets show the frontmatter description as plain
  // text. The plugin renders frontmatter from this object after the generator returns.
  page.frontMatter.description = plainSummary(String(page.api.description ?? page.title));
  return markdown + forAgents("OpenAPI definition", {
    ...operation,
    summary: page.title,
  });
}

export function createMcpSchemaPageMD(page: SchemaPageMetadata): string {
  return createSchemaPageMD(page) + forAgents("OpenAPI schema", page.schema);
}
