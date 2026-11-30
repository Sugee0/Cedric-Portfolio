import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { scriptHashes, hashPolicy } from "./csp-hashes.mjs";

// Explicit offline prebuilt-preview experiment; never called by npm build.
if (process.env.VERCEL_ENV !== "preview" || process.env.PORTFOLIO_PREBUILT_PREVIEW !== "1") throw new Error("Explicit preview opt-in required");
const root = ".vercel/output";
const configPath = join(root, "config.json");
const config = JSON.parse(await readFile(configPath, "utf8"));
if (config.version !== 3 || !Array.isArray(config.routes)) throw new Error("Unsupported Build Output API configuration");
const staticRoot = join(root, "static");
const inventory = {};
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await scan(path);
    else if (entry.isFile() && entry.name.endsWith(".html")) {
      inventory[path.slice(staticRoot.length + 1)] = scriptHashes(await readFile(path, "utf8"));
    }
  }
}
await scan(staticRoot);
if (!inventory["index.html"]?.length) throw new Error("No trusted static homepage HTML; do not deploy");
const hashes = [...new Set(Object.values(inventory).flat())].sort();
let replaced = 0;
for (const route of config.routes) {
  if (!route.headers) continue;
  const report = Object.keys(route.headers).find(k => k.toLowerCase() === "content-security-policy-report-only");
  const enforced = Object.keys(route.headers).find(k => k.toLowerCase() === "content-security-policy");
  if (!report && !enforced) continue;
  if (!report || !enforced) throw new Error("Ambiguous CSP routes; review output manually");
  const policy = hashPolicy(route.headers[report], hashes);
  if (Buffer.byteLength(policy) > 6000) throw new Error("CSP exceeds experimental size budget");
  route.headers[enforced] = policy;
  delete route.headers[report];
  replaced++;
}
if (replaced !== 1) throw new Error("Expected exactly one combined CSP header route");
await writeFile(configPath, JSON.stringify(config, null, 2) + "\n");
console.log("CSP PREBUILT", JSON.stringify(Object.fromEntries(Object.entries(inventory).map(([k,v])=>[k,v.length]))));
