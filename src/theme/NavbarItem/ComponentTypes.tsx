import React, { useMemo } from "react";
import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { McpInstallButton, useMcpRegistry } from "docusaurus-plugin-mcp-server/theme";

const preferredClients = [
  "claude-code",
  "codex",
  "antigravity",
  "antigravity-cli",
  "cursor",
  "gemini",
  "vscode",
] as const;

function McpInstallNavbarItem({
  mobile = false,
  label = "Install MCP",
}: {
  mobile?: boolean;
  label?: string;
}): React.JSX.Element {
  const Container = mobile ? "li" : "div";
  const mcp = useMcpRegistry();
  const isBrowser = useIsBrowser();
  const serverUrl = isBrowser && process.env.NODE_ENV === "development"
    ? `${window.location.origin}/mcp`
    : undefined;
  const clients = useMemo(() => {
    if (!mcp) return undefined;

    const available = mcp.registry.getNativeHttpClients();
    const preferred = preferredClients.flatMap((id) =>
      available.filter((client) => client.id === id),
    );
    const remaining = available
      .filter((client) => !preferred.some(({ id }) => id === client.id))
      .sort((a, b) => a.displayName.localeCompare(b.displayName));

    return [...preferred, ...remaining].map(({ id }) => id);
  }, [mcp]);

  return (
    <Container className={mobile ? "menu__list-item" : "navbar__item"}>
      <McpInstallButton
        label={label}
        clients={clients}
        serverUrl={serverUrl}
        serverName={mcp?.config.serverName}
        className="navbar-mcp-install"
      />
    </Container>
  );
}

export default {
  ...ComponentTypes,
  "custom-mcpInstall": McpInstallNavbarItem,
};
