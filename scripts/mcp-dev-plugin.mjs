import path from "node:path";

/** Serve MCP before the development server's HTML fallback. */
export default function mcpDevPlugin({ siteDir }) {
  let handlerPromise;

  return {
    name: "local-documentation-mcp",
    configureWebpack(config, isServer) {
      if (isServer || config.mode !== "development") return {};

      return {
        devServer: {
          setupMiddlewares(middlewares) {
            middlewares.unshift({
              name: "documentation-mcp",
              middleware(req, res, next) {
                const pathname = req.url?.split("?")[0];
                if (pathname !== "/mcp" && pathname !== "/mcp/") return next();

                handlerPromise ??= import("docusaurus-plugin-mcp-server/adapters/node")
                  .then(({ createNodeHandler }) => createNodeHandler({
                    artifactsDir: path.join(siteDir, "build/mcp"),
                  }));
                handlerPromise.then((handler) => handler(req, res)).catch(next);
              },
            });
            return middlewares;
          },
        },
      };
    },
  };
}
