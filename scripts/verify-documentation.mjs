#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { createHash, createPublicKey, constants, verify } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (message) => errors.push(message);
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? files(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function validate(spec, schema, value, location) {
  if (!schema) return;
  if (typeof schema !== 'object') { fail(`${location}: invalid schema descriptor`); return; }
  if (schema.$ref) {
    if (!schema.$ref.startsWith('#/')) { fail(`${location}: external schema reference needs explicit validation`); return; }
    const resolved = schema.$ref.slice(2).split('/').reduce((n, key) => n?.[key.replaceAll('~1', '/').replaceAll('~0', '~')], spec);
    if (!resolved) { fail(`${location}: unresolved ${schema.$ref}`); return; }
    return validate(spec, resolved, value, location);
  }
  if (value === null && schema.nullable) return;
  if (schema.oneOf) {
    const before = errors.length;
    let matches = 0;
    for (const alternative of schema.oneOf) {
      validate(spec, alternative, value, location);
      if (errors.length === before) matches++;
      errors.length = before;
    }
    if (matches !== 1) fail(`${location}: example must match exactly one request variant`);
    return;
  }
  const matches = {
    object: value !== null && typeof value === 'object' && !Array.isArray(value),
    array: Array.isArray(value), string: typeof value === 'string',
    number: typeof value === 'number', integer: Number.isInteger(value), boolean: typeof value === 'boolean',
  };
  if (schema.type && !matches[schema.type]) { fail(`${location}: expected ${schema.type}, got ${JSON.stringify(value)?.slice(0, 80)}`); return; }
  if (schema.enum && !schema.enum.includes(value)) fail(`${location}: value is outside enum`);
  if (matches.object) {
    for (const key of schema.required ?? []) if (!(key in value)) fail(`${location}: missing required ${key}`);
    for (const [key, item] of Object.entries(value)) if (schema.properties?.[key]) validate(spec, schema.properties[key], item, `${location}.${key}`);
  }
  if (matches.array) {
    if (schema.minItems !== undefined && value.length < schema.minItems) fail(`${location}: too few entries`);
    value.forEach((item, index) => validate(spec, schema.items, item, `${location}[${index}]`));
  }
}

let operations = 0, examples = 0;
for (const file of files(path.join(root, 'static/openapi')).filter((file) => file.endsWith('.json'))) {
  const spec = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [endpoint, entry] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(entry)) {
      if (!['get', 'post', 'patch', 'put', 'delete'].includes(method)) continue;
      operations++;
      const location = `${path.basename(file)} ${method.toUpperCase()} ${endpoint}`;
      if (!operation.description) fail(`${location}: missing purpose`);
      if (!Object.keys(operation.responses).some((status) => /^[45]/.test(status) || status === 'default')) fail(`${location}: missing error guidance`);
      for (const definition of [operation.requestBody, ...Object.values(operation.responses)]) {
        for (const [mediaType, media] of Object.entries(definition?.content ?? {})) {
          if (!('example' in media)) continue;
          examples++;
          if (mediaType.includes('json') && typeof media.example === 'string') fail(`${location}: JSON example is an encoded string`);
          validate(spec, media.schema, media.example, `${location} ${mediaType}`);
        }
      }
    }
  }
}

for (const file of files(path.join(root, 'docs')).filter((file) => /\.mdx?$/.test(file) && !file.includes(`${path.sep}api${path.sep}`))) {
  const content = fs.readFileSync(file, 'utf8');
  if (/(?<!!)\[\]\(/.test(content)) fail(`${path.relative(root, file)}: empty navigation link`);
}

// Cards and search snippets show generated frontmatter as plain text.
for (const file of files(path.join(root, 'docs')).filter((file) => file.endsWith('.mdx') && file.includes(`${path.sep}api${path.sep}`))) {
  const description = fs.readFileSync(file, 'utf8').match(/^description: .*$/m)?.[0] ?? '';
  if (/<\/?[a-z][^>]*>?/i.test(description)) fail(`${path.relative(root, file)}: HTML in frontmatter description`);
}

// Verify the canonical digest and signature against the public sample key.
const security = read('docs/fundamentals/security.md');
const example = security.match(/```http\n([\s\S]*?)```/)?.[1];
if (!example) fail('Security guide: missing signed request example');
else {
  const lines = example.trimEnd().split('\n');
  const payload = lines.at(-1);
  const digest = `SHA-512=${createHash('sha512').update(payload).digest('base64')}`;
  if (!lines.includes(`Digest: ${digest}`)) fail('Security guide: digest does not match exact payload bytes');
  const fields = Object.fromEntries([...lines.find((line) => line.startsWith('Signature:')).matchAll(/(\w+)=(?:"([^"]*)"|(\d+))/g)].map((m) => [m[1], m[2] ?? m[3]]));
  const headers = Object.fromEntries(lines.filter((line) => line.includes(': ')).map((line) => [line.slice(0, line.indexOf(':')).toLowerCase(), line.slice(line.indexOf(':') + 2)]));
  const signing = fields.headers.split(' ').map((name) => `${name}: ${name === '(request-target)' ? 'post /xs2a/customer-access-tokens' : name === '(created)' ? fields.created : headers[name]}`).join('\n');
  const key = read('src/components/HttpSignatureGenerator/sampleKey.ts').match(/`([\s\S]*?)`/)[1];
  if (!verify('sha256', Buffer.from(signing), { key: createPublicKey(key), padding: constants.RSA_PKCS1_PSS_PADDING, saltLength: 32 }, Buffer.from(fields.signature, 'base64'))) fail('Security guide: sample RSA-PSS signature does not verify');
}

// Check the complete generated site, including same-host URLs that Docusaurus treats as external.
const build = path.join(root, 'build');
if (!fs.existsSync(build)) fail('Build the site before verifying rendered links');
else {
  const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
  // Production HTML also contains unquoted attributes after minification.
  const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)].map((m) => [m[1], decode(m[2] ?? m[3] ?? m[4])]));
  const tags = (html) => [...html.matchAll(/<[A-Za-z](?:[^"'<>]|"[^"]*"|'[^']*')*>/g)].map((match) => match[0]);
  const pages = new Map();
  for (const file of files(build).filter((file) => file.endsWith('.html'))) {
    const html = fs.readFileSync(file, 'utf8');
    const elements = tags(html);
    const ids = new Set(elements.map((tag) => attributes(tag).id).filter(Boolean));
    const redirect = elements.some((tag) => /^<meta\b/i.test(tag) && attributes(tag)['http-equiv']?.toLowerCase() === 'refresh');
    pages.set(file, { ids, html, redirect });
  }
  for (const [file, page] of pages) {
    if (page.redirect) continue;
    if (/:::(?:note|tip|info|warning|danger|caution)\b/.test(page.html)) fail(`/${path.relative(build, file)}: unrendered admonition (use :::note[Title])`);
    const route = '/' + path.relative(build, file).replace(/index\.html$/, '');
    for (const tag of tags(page.html).filter((tag) => /^<(?:a|img)\b/.test(tag))) {
      const attr = attributes(tag), href = attr.href ?? attr.src;
      if (!href || /^(?:mailto:|tel:|data:|javascript:)/i.test(href)) continue;
      const url = new URL(href, `https://documentation.isabel.eu${route}`);
      if (url.host !== 'documentation.isabel.eu') continue;
      let target = path.join(build, decodeURIComponent(url.pathname));
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
      else if (!path.extname(target)) target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) fail(`${route}: missing ${url.pathname}`);
      else if (url.hash && pages.has(target) && !pages.get(target).redirect && !pages.get(target).ids.has(decodeURIComponent(url.hash.slice(1)))) fail(`${route}: missing ${url.pathname}${url.hash}`);
    }
  }
  const indexes = files(build).filter((file) => /search-index.*\.json$/.test(path.basename(file)));
  if (!indexes.length) fail('Local search index was not generated');
}

if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else console.log(`Documentation checks passed: ${operations} operations, ${examples} schema examples, signed request, rendered links/assets and local search indexes.`);
