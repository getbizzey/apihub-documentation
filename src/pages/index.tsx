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
            Your API Hub
          </Heading>
          <p className={styles.heroLead}>
            Isabel API Hub is your single point of entry to all the APIs exposed by Isabel. Integrate our extensive set
            of financial services and optimise the execution of critical business processes through a single API
            gateway.
          </p>
          <div className={styles.heroButtons}>
            <Link className="button button--primary button--lg" to="/fundamentals/getting-started">
              Get started
            </Link>
            <Link className={`button button--outline button--lg ${styles.heroSecondary}`} to="https://developer.isabel.eu">
              Developer Portal
            </Link>
          </div>
        </div>
      </header>

      <main className="container margin-vert--xl">
        <section className="margin-bottom--xl">
          <p>
            A cornerstone of Isabel API Hub is the <Link to="https://developer.isabel.eu">developer portal</Link>. It
            offers a private space dedicated to testing your applications (through your personalised sandbox) and a
            one-stop shop where you can subscribe to our different products.
          </p>
          <p>
            Our documentation is structured per product. The <Link to="/fundamentals/getting-started">Fundamentals</Link>{" "}
            section holds information common to all products; any product-specific deviation is mentioned in that
            product's pages.
          </p>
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
          <p>With great APIs comes a great support team. Find support information for all of Isabel API Hub's services.</p>
          <Link className="button button--primary" to="/support">
            Support
          </Link>
        </section>
      </main>
    </Layout>
  );
}
