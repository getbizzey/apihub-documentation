import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import React from "react";

import { apiReferencePath, products } from "../../products";
import styles from "./index.module.css";

const productLinks = (p: (typeof products)[number]) => [
  { label: "Overview", to: `/${p.id}/overview`, icon: "overview" },
  { label: "Getting Started", to: `/${p.id}/getting-started`, icon: "start" },
  { label: "Go Live", to: `/${p.id}/go-live`, icon: "launch" },
  { label: "API Reference", to: apiReferencePath(p), icon: "reference" },
] as const;

const iconPaths = {
  overview: <path d="M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z" />,
  start: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8z" />,
  launch: (
    <>
      <path d="M12 8c3-4 6-5 9-5 0 3-1 6-5 9l-5 4-5-5 6-3z M7 10H4l-2 5 5-1 M14 17v3l-5 2 1-5 M6 18l-3 3" />
      <circle cx="16" cy="8" r="1" />
    </>
  ),
  reference: <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M3 9h18 M7 6h.01 M11 6h.01 M15 6h.01" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
};

function ProductLinkIcon({ name }: { name: keyof typeof iconPaths }): React.JSX.Element {
  return (
    <svg
      className={name === "arrow" ? styles.cardLinkArrow : styles.cardLinkIcon}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false">
      {iconPaths[name]}
    </svg>
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Home"
      description="Isabel API Hub is your single point of entry to all the APIs exposed by Isabel.">
      <header className={styles.hero}>
        <div className="container">
          <Heading as="h1" className={styles.heroTitle}>
            Build with Isabel API Hub
          </Heading>
          <p className={styles.heroLead}>
            Connect bank accounts, initiate payments, verify invoices and retrieve KYC data.
            Choose a service and build your first sandbox integration.
          </p>
          <div className={styles.heroButtons}>
            <Link className="button button--primary button--lg" to="/fundamentals/choose-a-product">
              Choose your integration
            </Link>
            <Link className={`button button--outline button--lg ${styles.heroSecondary}`} to="https://developer.isabel.eu">
              Developer Portal
            </Link>
          </div>
        </div>
      </header>

      <main className="container margin-vert--xl">
        <section className={styles.mcp} aria-labelledby="mcp-title">
          <div className={styles.mcpContent}>
            <p className={styles.mcpLabel}>Recommended for AI-assisted development</p>
            <Heading as="h2" id="mcp-title">Let your AI assistant guide your integration</Heading>
            <p>
              Install the Isabel API Hub MCP server in Claude Code, Codex, Cursor, VS Code and
              other AI tools. Your assistant gets these guides, the API definitions and
              step-by-step skills for every product, from sandbox setup to going live.
            </p>
          </div>
          <Link className="button button--primary button--lg" to="/fundamentals/integrate-with-ai">
            Install the MCP server
          </Link>
        </section>

        <section className="margin-bottom--xl">
          <Heading as="h2">What do you want to build?</Heading>
          <div className={styles.grid}>
            {[
              ["Retrieve bank transactions", "Compare XS2A, Isabel Connect and Ponto Connect.", "/fundamentals/choose-a-product#bank-data-and-payments"],
              ["Initiate payments", "Choose direct bank payments or an Isabel 6 payment-file integration.", "/fundamentals/choose-a-product#bank-data-and-payments"],
              ["Check invoices and beneficiaries", "Screen invoices and verify beneficiary details with Checkr.", "/checkr/getting-started"],
              ["Retrieve company KYC data", "Request access to verified company data and evidence documents.", "/kube-kyc-consumer/getting-started"],
            ].map(([title, description, to]) => (
              <Link key={title} className={styles.taskCard} to={to}>
                <Heading as="h3">{title}</Heading><p>{description}</p>
              </Link>
            ))}
          </div>
          <p>Already chosen a product? <Link to="/fundamentals/getting-started">Set up your sandbox</Link>, then follow its quickstart below.</p>
        </section>

        <Heading as="h2">Our Products</Heading>
        <div className={styles.grid}>
          {products.map((p) => (
            <div key={p.id} className={styles.card}>
              <Heading as="h3">
                <Link to={`/${p.id}/overview`}>{p.name}</Link>
              </Heading>
              <p>{p.description}</p>
              <ul className={styles.cardLinks}>
                {productLinks(p).map((l) => (
                  <li key={l.to}>
                    <Link className={styles.cardLink} to={l.to}>
                      <ProductLinkIcon name={l.icon} />
                      <span>{l.label}</span>
                      <ProductLinkIcon name="arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <section className={styles.support}>
          <Heading as="h2">Need some help?</Heading>
          <p>Find troubleshooting steps and contact details for the developer support team.</p>
          <Link className="button button--primary" to="/support">
            Support
          </Link>
        </section>
      </main>
    </Layout>
  );
}
