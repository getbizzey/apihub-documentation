import { fileURLToPath } from "node:url";
import { createNodeServer } from "docusaurus-plugin-mcp-server/adapters/node";

const artifactsDir = fileURLToPath(new URL("../build/mcp/", import.meta.url));
const port = Number(process.env.PORT ?? 3456);

const server = createNodeServer({ artifactsDir });
server.listen(port, () => {
  console.log(`Isabel API Hub documentation MCP server: http://localhost:${port}/mcp`);
});
