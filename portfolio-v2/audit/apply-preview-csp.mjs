import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { scriptHashes, hashPolicy } from "./csp-hashes.mjs";

// Preview only. Never alter a production build, even if CI flags are present.
if (process.env.VERCEL || process.env.VERCEL_ENV || process.env.PORTFOLIO_CSP_AUDIT !== "1") {
  console.log("CSP LOCAL AUDIT skipped");
  process.exit(0);
}
const root = ".next/server/app";
const all = new Set();
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await scan(path);
    else if (entry.isFile() && entry.name.endsWith(".html")) {
      for (const hash of scriptHashes(await readFile(path, "utf8"))) all.add(hash);
    }
  }
}
await scan(root);
const manifestPath = ".next/routes-manifest.json";
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
let updated = 0;
for (const route of manifest.headers) {
  const report = route.headers.find(h => h.key.toLowerCase() === "content-security-policy-report-only");
  const enforced = route.headers.find(h => h.key.toLowerCase() === "content-security-policy");
  if (!report || !enforced) continue;
  const policy = hashPolicy(report.value, [...all].sort());
  if (Buffer.byteLength(policy) > 6000) throw new Error("Preview CSP header exceeds experimental size budget");
  enforced.value = policy;
  route.headers = route.headers.filter(h => h !== report);
  updated++;
}
if (updated !== 1) throw new Error("Expected exactly one preview CSP route");
await writeFile(manifestPath, JSON.stringify(manifest));
console.log("CSP PREVIEW applied " + all.size + " unique trusted build hashes");
