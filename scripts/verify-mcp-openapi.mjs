import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const readJson = async (path) => JSON.parse(await readFile(new URL(path, root), "utf8"));
const bundle = await readJson("build/mcp/bundle.json");
const docs = Object.values(bundle.docs);
const methods = new Set(["get", "put", "post", "delete", "options", "head", "patch", "trace"]);

function definition(doc, heading) {
  const section = doc.markdown.split(`## ${heading}\n`)[1];
  const json = section?.match(/```(?:json)?\n([\s\S]*?)\n```/);
  return json ? JSON.parse(json[1]) : undefined;
}

// Compare all source fields, resolving references against the prepared spec.
// The generator may add metadata (e.g. schema titles), so extra fields are fine.
function includes(actual, expected, spec, label) {
  if (expected && typeof expected === "object") {
    if (expected.$ref) {
      assert.ok(expected.$ref.startsWith("#/"), `${label}: unsupported reference ${expected.$ref}`);
      const target = expected.$ref.slice(2).split("/").reduce(
        (node, key) => node[key.replace(/~1/g, "/").replace(/~0/g, "~")], spec,
      );
      assert.ok(target, `${label}: unresolved reference ${expected.$ref}`);
      includes(actual, target, spec, label);
    }
    assert.ok(actual && typeof actual === "object", `${label}: missing object`);
    for (const [key, value] of Object.entries(expected)) {
      if (key !== "$ref") includes(actual[key], value, spec, `${label}.${key}`);
    }
  } else {
    assert.deepEqual(actual, expected, `${label}: OpenAPI value missing or changed`);
  }
}

let totalOperations = 0;
let totalSchemas = 0;
const files = (await readdir(new URL("static/openapi/", root))).filter((file) => file.endsWith(".json")).sort();
for (const file of files) {
  const product = file.slice(0, -5);
  const spec = await readJson(`.openapi/${file}`);
  const productDocs = docs.filter((doc) => doc.route.startsWith(`/${product}/api/`));
  const operations = new Map(productDocs.flatMap((doc) => {
    const api = definition(doc, "OpenAPI definition");
    return api ? [[`${api.method} ${api.path}`, api]] : [];
  }));
  const schemas = new Map(productDocs.flatMap((doc) => {
    const schema = definition(doc, "OpenAPI schema");
    return schema ? [[doc.title, schema]] : [];
  }));

  let count = 0;
  for (const [path, item] of Object.entries(spec.paths ?? {})) {
    for (const [method, operation] of Object.entries(item)) {
      if (!methods.has(method)) continue;
      const label = `${product}: ${method.toUpperCase()} ${path}`;
      const actual = operations.get(`${method} ${path}`);
      assert.ok(actual, `${label}: not indexed`);
      includes(actual, operation, spec, label);
      for (const parameter of item.parameters ?? []) {
        const indexed = actual.parameters?.find((p) => p.name === parameter.name && p.in === parameter.in);
        const override = operation.parameters?.some((p) => p.name === parameter.name && p.in === parameter.in);
        if (!override) includes(indexed, parameter, spec, `${label}: path parameter ${parameter.name}`);
      }
      includes(actual.servers, operation.servers ?? item.servers ?? spec.servers, spec, `${label}.servers`);
      includes(actual.security, operation.security ?? spec.security, spec, `${label}.security`);
      includes(actual.securitySchemes, spec.components?.securitySchemes ?? {}, spec, `${label}.securitySchemes`);
      count++;
    }
  }
  for (const [name, schema] of Object.entries(spec.components?.schemas ?? {})) {
    assert.ok(schemas.has(name), `${product}: schema ${name} not indexed`);
    includes(schemas.get(name), schema, spec, `${product}: schema ${name}`);
  }
  assert.equal(operations.size, count, `${product}: unexpected operation count`);
  console.log(`MCP OpenAPI coverage: ${product}: ${count} operations, ${schemas.size} schemas`);
  totalOperations += count;
  totalSchemas += schemas.size;
}
console.log(`MCP OpenAPI coverage passed: ${files.length} specs, ${totalOperations} operations, ${totalSchemas} schemas`);
