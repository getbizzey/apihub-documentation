import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import type * as Plugin from "@docusaurus/types/src/plugin";
import type { McpServerPluginOptions } from "docusaurus-plugin-mcp-server";
import type * as OpenApiPlugin from "docusaurus-plugin-openapi-docs";

import { apiReferencePath, products } from "./products";
import redirects from "./redirects";
import { createMcpApiPageMD, createMcpSchemaPageMD } from "./scripts/openapi-mcp";

/**
 * One OpenAPI config per product. Source specs live in static/openapi (also served
 * as downloads); `pnpm gen-api` prepares them into .openapi/ and generates the API
 * reference into docs/<product>/api.
 */
const openApiConfig = Object.fromEntries(
  products.map((p) => [
    p.id,
    {
      specPath: `.openapi/${p.id}.json`, // prepared copy, see scripts/prepare-specs.mjs
      outputDir: `docs/${p.id}/api`,
      downloadUrl: `/openapi/${p.id}.json`,
      ...(p.apiInfoSlug ? { infoTemplate: `scripts/templates/${p.id}-info.mdx` } : {}),
      hideSendButton: true, // API Hub requires mTLS + HTTP signatures; browser calls cannot work
      showSchemas: true,
      markdownGenerators: {
        createApiPageMD: createMcpApiPageMD,
        createSchemaPageMD: createMcpSchemaPageMD,
      },
      sidebarOptions: {
        groupPathsBy: "tag",
        categoryLinkSource: "tag",
      },
    } satisfies OpenApiPlugin.Options,
  ]),
);

const config: Config = {
  future: {
    faster: true,
    v4: true,
  },
  title: "Isabel API Hub Documentation",
  tagline: "Your single point of entry to all the APIs exposed by Isabel",
  url: "https://documentation.isabel.eu",
  baseUrl: "/",
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  favicon: "img/favicon.png",

  markdown: {
    // .md files are parsed as CommonMark (safe for converted HTML), .mdx as MDX
    format: "detect",
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
          docItemComponent: "@theme/ApiItem", // Derived from docusaurus-theme-openapi
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/social-card.png",
    colorMode: {
      disableSwitch: true,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: "",
      style: "dark",
      logo: {
        alt: "Isabel API Hub",
        src: "img/logo-negative.svg",
        height: 48,
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "fundamentals",
          position: "left",
          label: "Get started",
        },
        {
          type: "dropdown",
          label: "Products",
          position: "left",
          items: products.map((p) => ({
            type: "docSidebar",
            sidebarId: p.id,
            label: p.name,
          })),
        },
        {
          type: "dropdown",
          label: "API Reference",
          position: "left",
          items: products.map((p) => ({
            to: apiReferencePath(p),
            label: p.name,
          })),
        },
        {
          type: "docSidebar",
          sidebarId: "support",
          position: "left",
          label: "Support",
        },
        {
          type: "custom-mcpInstall",
          label: "Install MCP",
          position: "right",
        },
        {
          href: "https://developer.isabel.eu/sign-up",
          label: "Create account",
          position: "right",
        },
        {
          href: "https://developer.isabel.eu",
          label: "Sign In",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Documentation",
          items: [
            { label: "Getting Started", to: "/fundamentals/getting-started" },
            { label: "Integrate with AI (MCP)", to: "/fundamentals/integrate-with-ai" },
            { label: "Go Live", to: "/fundamentals/go-live" },
            { label: "Security", to: "/fundamentals/security" },
            { label: "Webhooks", to: "/fundamentals/webhooks" },
          ],
        },
        {
          title: "Products",
          items: products.map((p) => ({ label: p.name, to: `/${p.id}/overview` })),
        },
        {
          title: "Isabel API Hub",
          items: [
            { label: "api.hub", href: "https://apihub.isabel.eu" },
            { label: "Developer Portal", href: "https://developer.isabel.eu" },
            { label: "Support", to: "/support" },
            { label: "Privacy", href: "https://apihub.isabel.eu/privacy-notice" },
            {
              label: "Terms & Conditions",
              href: "https://apihub.isabel.eu/terms-and-conditions",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Isabel nv/sa`,
    },
    prism: {
      additionalLanguages: ["ruby", "java", "json", "bash", "http", "php", "csharp", "elixir"],
    },
    languageTabs: [
      { highlight: "bash", language: "curl", logoClass: "curl" },
      { highlight: "javascript", language: "nodejs", logoClass: "nodejs" },
      { highlight: "python", language: "python", logoClass: "python" },
      { highlight: "java", language: "java", logoClass: "java", variant: "unirest" },
      { highlight: "ruby", language: "ruby", logoClass: "ruby" },
      { highlight: "csharp", language: "csharp", logoClass: "csharp" },
      { highlight: "php", language: "php", logoClass: "php" },
      { highlight: "go", language: "go", logoClass: "go" },
    ],
  } satisfies Preset.ThemeConfig,

  plugins: [
    "./scripts/mcp-dev-plugin.mjs",
    [
      "docusaurus-plugin-openapi-docs",
      {
        id: "openapi",
        docsPluginId: "classic",
        config: openApiConfig,
      } satisfies Plugin.PluginOptions,
    ],
    ["@docusaurus/plugin-client-redirects", { redirects }],
    [
      "docusaurus-plugin-mcp-server",
      {
        server: {
          name: "isabel-api-hub-docs",
          version: "1.0.0",
        },
        // Integration guidance served as Agent Skills next to the built-in docs-research skill.
        skills: { dir: "mcp-skills" },
      } satisfies McpServerPluginOptions,
    ],
  ],

  themes: [
    "docusaurus-theme-openapi-docs",
    ["@easyops-cn/docusaurus-search-local", {
      hashed: "filename",
      docsRouteBasePath: "/",
      indexBlog: false,
      highlightSearchTermsOnTargetPage: true,
      explicitSearchResultPath: true,
      searchBarPosition: "right",
      searchResultLimits: 10,
      ignoreCssSelectors: ["[data-mcp-audience='agents']", ".theme-doc-version-badge", "textarea", "input", "select", "button", ".card"],
      searchContextByPaths: [
        { label: "Platform guides", path: "fundamentals" },
        ...products.map((p) => ({ label: p.name, path: p.id })),
        { label: "Support", path: "support" },
      ],
      useAllContextsWithNoSearchContext: true,
    }],
  ],
};

export default async function createConfig() {
  return config;
}
