import { readFile, readdir, writeFile, lstat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { scriptHashes, hashPolicy } from "./csp-hashes.mjs";

// Explicit offline prebuilt-preview experiment; never called by npm build.
if (process.env.VERCEL_ENV !== "preview" || process.env.PORTFOLIO_PREBUILT_PREVIEW !== "1") throw new Error("Explicit preview opt-in required");
const root = resolve(process.argv[2] ?? ".vercel/output");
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
      inventory["static/" + path.slice(staticRoot.length + 1).replaceAll("\\", "/")] = scriptHashes(await readFile(path, "utf8"));
    }
  }
}
await scan(staticRoot);
// Next.js on Vercel stores prerendered pages alongside functions.
// Only accept the known page artifacts, not arbitrary HTML embedded in function bundles.
for (const name of ["index", "_not-found", "_global-error"]) {
  const relative = "functions/" + name + ".prerender-fallback.html";
  const path = join(root, relative);
  const info = await lstat(path).catch(error => { if (error.code === "ENOENT") return null; throw error; });
  if (!info) continue;
  if (!info.isFile() || info.isSymbolicLink()) throw new Error("Unexpected prerender artifact: " + relative);
  inventory[relative] = scriptHashes(await readFile(path, "utf8"));
}
if (!inventory["static/index.html"]?.length && !inventory["functions/index.prerender-fallback.html"]?.length) throw new Error("No trusted homepage HTML; do not deploy");
for (const [staticPage, fallbackPage] of [["404", "_not-found"], ["500", "_global-error"]]) {
  const a = inventory["static/" + staticPage + ".html"];
  const b = inventory["functions/" + fallbackPage + ".prerender-fallback.html"];
  if (!a?.length && !b?.length) throw new Error("Missing trusted error page: " + staticPage);
  if (a && b && JSON.stringify(a) !== JSON.stringify(b)) throw new Error("Error page hash mismatch: " + staticPage);
}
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
