#!/usr/bin/env node
/**
 * Normalise the OpenAPI specs in static/openapi/ for docusaurus-plugin-openapi-docs.
 *
 * The curated source specs are also offered as downloads.
 * This script writes adjusted copies to .openapi/ (git-ignored) which the plugin reads:
 *
 *  - Links to the legacy site (https://documentation.isabel.eu/<product>/api#<anchor>,
 *    /<product>/products#<anchor>, ...) are rewritten to pages of this site.
 *  - Line breaks inside HTML descriptions are collapsed: MDX cannot parse an HTML
 *    element that spans several paragraphs.
 *  - operationIds whose doc id would collide with a tag page are renamed.
 *
 * usage: node scripts/prepare-specs.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "static", "openapi");
const outDir = path.join(root, ".openapi");
const legacyAnchors = JSON.parse(fs.readFileSync(path.join(root, "scripts", "legacy-anchors.json"), "utf8"));
const unresolved = new Set();
const specialApiLinks = {
  "list-keys": "/fundamentals/webhook-keys#list-keys",
  "create-access-token": "request-tokens",
  "request-access-token": "request-tokens",
  "request-initial-tokens": "request-tokens",
  "request-client-access-token": "request-tokens",
  "create-refresh-token": "request-tokens",
  "revoke-refresh-token": "revoke-token",
  "access-token": "request-tokens",
  "refresh-token": "request-tokens",
  "token": "request-tokens",
  "sync": "/fundamentals/errors",
};

/** Explicit operationId renames for doc-id collisions (`<product>.<operationId>`). */
const OPERATION_ID_OVERRIDES = {
  "checkr.beneficiaryCheck": "checkBeneficiary", // collides with tag "Beneficiary Check"
};

const FUNCTIONAL_PAGES = new Set(["getting-started", "go-live", "faq", "glossary", "changelog"]);
const FUNDAMENTALS = new Set(["getting-started", "go-live", "security", "versioning", "webhooks"]);

/** Same word splitting as lodash.kebabCase, which the plugin uses for doc ids. */
const kebabCase = (s) =>
  (s.match(/[A-Z]{2,}(?=[A-Z][a-z]+|[^A-Za-z]|$)|[A-Z]?[a-z]+|[A-Z]+|\d+/g) ?? [])
    .map((w) => w.toLowerCase())
    .join("-");

function buildIndex(spec, product) {
  const anchors = new Map(); // legacy anchor -> doc id
  const tagIds = new Set((spec.tags ?? []).map((t) => kebabCase(t.name)));
  for (const t of spec.tags ?? []) {
    // The OpenAPI plugin creates a tag page only when operations use that tag.
    const used = Object.values(spec.paths).some((item) => Object.values(item).some((op) => op?.tags?.includes(t.name)));
    if (used) anchors.set(kebabCase(t.name), kebabCase(t.name));
  }
  for (const name of Object.keys(spec.components?.schemas ?? {})) {
    const target = `schemas/${name.replace(" ", "-").toLowerCase().replaceAll("_", "-")}`;
    if (!anchors.has(kebabCase(name))) anchors.set(kebabCase(name), target);
  }
  for (const item of Object.values(spec.paths ?? {})) {
    for (const op of Object.values(item)) {
      if (!op || typeof op !== "object" || !op.operationId) continue;
      const override = OPERATION_ID_OVERRIDES[`${product}.${op.operationId}`];
      if (override || tagIds.has(kebabCase(op.operationId))) {
        op.operationId = override ?? `${op.operationId}Operation`;
      }
      const id = kebabCase(op.operationId);
      anchors.set(id, id);
      if (op.summary) anchors.set(kebabCase(op.summary), id);
    }
  }
  const infoId = product === "xs2a" ? "xs2a" : kebabCase(spec.info.title);
  return { anchors, infoId };
}

function apiLink(indexes, product, anchor) {
  const idx = indexes[product];
  if (!idx) return null;
  if (anchor) {
    const special = specialApiLinks[anchor];
    if (special?.startsWith("/")) return special;
    if (special && idx.anchors.has(special)) return `/${product}/api/${idx.anchors.get(special)}`;
    const candidates = [anchor, ...["-object", "-attributes", "-relationships", "-links", "-meta"].map((s) => anchor.replace(new RegExp(`${s}$`), ""))];
    for (const a of candidates) if (idx.anchors.has(a)) return `/${product}/api/${idx.anchors.get(a)}`;
    // Field/table anchors resolve to their enclosing resource or operation, never the introduction.
    const parent = [...idx.anchors.keys()].filter((key) => anchor.startsWith(`${key}-`)).sort((a, b) => b.length - a.length)[0];
    if (parent) return `/${product}/api/${idx.anchors.get(parent)}`;
    unresolved.add(`${product}#${anchor}`);
  }
  return `/${product}/api/${idx.infoId}`;
}

function rewriteUrl(url, product, indexes) {
  let p = url;
  if (p.startsWith("#")) return apiLink(indexes, product, p.slice(1)) ?? url;
  const legacy = p.match(/^https?:\/\/documentation\.isabel\.eu(\/[^#]*)?(#.*)?$/);
  if (legacy) p = (legacy[1] ?? "/") + (legacy[2] ?? "");
  else if (!p.startsWith("/")) return url; // external link
  const [pathname, anchor = ""] = p.split("#");
  const seg = pathname.split("/").filter((s) => s && !/^\d+$/.test(s));
  if (seg.length === 0 || (seg[0] === "api" && !indexes[seg[0]])) {
    // "https://documentation.isabel.eu//api#x": product segment missing on the old site
    return seg[0] === "api" ? apiLink(indexes, product, anchor) : "/";
  }
  const [pid, kind = "products"] = seg;
  if (pid === "webhooks" && kind === "api") return "/fundamentals/webhook-keys#list-keys";
  if (FUNDAMENTALS.has(pid) && seg.length === 1) return `/fundamentals/${pid}${anchor ? `#${anchor}` : ""}`;
  if (!indexes[pid]) return url;
  if (kind === "api") {
    // Preserve already migrated endpoint paths; only old /api#anchor links need resolving.
    if (seg.length > 2) return `/${seg.join("/")}${anchor ? `#${anchor}` : ""}`;
    return apiLink(indexes, pid, anchor);
  }
  if (kind === "products" || kind === "services") {
    return (anchor && legacyAnchors[`${pid}#${anchor}`]) || `/${pid}/overview`;
  }
  if (FUNCTIONAL_PAGES.has(kind)) return `/${pid}/${kind}${anchor ? `#${anchor}` : ""}`;
  return url;
}

function fixDescription(text, product, indexes) {
  let out = text.replace(
    /(href=)(['"])([^'"]*)\2/g,
    (_, attr, q, url) => `${attr}${q}${rewriteUrl(url, product, indexes)}${q}`,
  );
  out = out.replace(/\]\(([^)\s]+)\)/g, (_, url) => `](${rewriteUrl(url, product, indexes)})`);
  if (/<[a-z][^>]*>/i.test(out) && !/<pre/i.test(out)) out = out.replace(/\s*\n\s*/g, " ");
  return balanceTags(out);
}

const VOID_TAGS = new Set(["br", "hr", "img", "input", "wbr", "col", "source"]);
/** Elements that implicitly close an open <p> in HTML (a <p> cannot contain them). */
const BLOCK_TAGS = new Set(["p", "ul", "ol", "div", "table", "pre", "blockquote", "h1", "h2", "h3", "h4", "h5", "h6"]);

/** Close unclosed elements and drop stray closing tags: MDX rejects unbalanced HTML. */
function balanceTags(html) {
  const stack = [];
  const out = html.replace(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*?)(\/?)>/g, (tag, closing, name, attrs, selfClosing) => {
    const n = name.toLowerCase();
    if (VOID_TAGS.has(n)) return closing ? "" : `<${name}${attrs} />`;
    if (selfClosing) return tag;
    if (!closing) {
      let prefix = "";
      if (BLOCK_TAGS.has(n) && stack.at(-1) === "p") {
        stack.pop();
        prefix = "</p>";
      }
      stack.push(n);
      return prefix + tag;
    }
    const i = stack.lastIndexOf(n);
    if (i === -1) return ""; // stray closing tag
    const unclosed = stack.splice(i).slice(1).reverse();
    return unclosed.map((t) => `</${t}>`).join("") + tag;
  });
  const balanced = out + stack.reverse().map((t) => `</${t}>`).join("");
  // "<p>…</p> trailing text": wrap the loose text, otherwise MDX nests it as <p><p>…</p>…</p>
  return balanced.replace(/^(<p[\s>][\s\S]*<\/p>)\s*([^<\s](?:(?!<\/?(?:p|ul|ol|div|table)\b)[\s\S])*)$/, "$1<p>$2</p>");
}

function walk(node, fn) {
  if (Array.isArray(node)) node.forEach((n) => walk(n, fn));
  else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k === "description" && typeof v === "string") node[k] = fn(v);
      else walk(v, fn);
    }
  }
}

fs.mkdirSync(outDir, { recursive: true });
const files = fs.readdirSync(srcDir).filter((f) => f.endsWith(".json"));
const specs = Object.fromEntries(
  files.map((f) => [path.basename(f, ".json"), JSON.parse(fs.readFileSync(path.join(srcDir, f), "utf8"))]),
);
const indexes = Object.fromEntries(Object.entries(specs).map(([p, s]) => [p, buildIndex(s, p)]));

for (const [product, spec] of Object.entries(specs)) {
  if (/please refer to the documentation/i.test(spec.info.description ?? "")) {
    spec.info.description = `For functional documentation, see the [${spec.info.title} overview](/${product}/overview).`;
  }
  walk(spec, (d) => fixDescription(d, product, indexes));
  fs.writeFileSync(path.join(outDir, `${product}.json`), JSON.stringify(spec, null, 2));
  console.log(`prepared ${product}`);
}
if (unresolved.size) {
  throw new Error(`Unmapped legacy API links (add an explicit destination):\n${[...unresolved].sort().join("\n")}`);
}
