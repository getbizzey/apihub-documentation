import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import React from "react";

import { apiReferencePath, products } from "../../products";
import styles from "./index.module.css";

const productLinks = (p: (typeof products)[number]) => [
  { label: "Overview", to: `/${p.id}/overview` },
  { label: "Getting Started", to: `/${p.id}/getting-started` },
  { label: "Go Live", to: `/${p.id}/go-live` },
  { label: "API Reference", to: apiReferencePath(p) },
];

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
                    <Link to={l.to}>{l.label}</Link>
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
