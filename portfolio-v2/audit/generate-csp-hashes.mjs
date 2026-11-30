import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { scriptHashes } from "./csp-hashes.mjs";
const root = ".next/server/app";
const routes = {};
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await scan(path);
    else if (entry.isFile() && entry.name.endsWith(".html")) {
      const hashes = scriptHashes(await readFile(path, "utf8"));
      if (hashes.length) routes[path.slice(root.length + 1)] = hashes;
    }
  }
}
await scan(root);
if (!routes["index.html"]?.length) throw new Error("Expected static homepage output missing");
await mkdir("audit-reports", { recursive: true });
await writeFile("audit-reports/csp-hashes.json", JSON.stringify(routes, null, 2) + "\n");
console.log("CSP BUILD HASHES " + Object.entries(routes).map(([route, hashes]) => route + "=" + hashes.length).join(", "));
