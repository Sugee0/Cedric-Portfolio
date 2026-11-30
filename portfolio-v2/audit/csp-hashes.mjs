import { createHash } from "node:crypto";

// Restricted to trusted Next.js build output, not arbitrary user HTML.
// Browser HTML parsing normalizes CRLF and CR before script hashing.
export function scriptHashes(html) {
  const hashes = new Set();
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/(?:^|\s)src\s*=/i.test(match[1])) continue;
    if (!match[2]) continue;
    const body = match[2].replace(/\r\n?/g, "\n");
    hashes.add("'sha256-" + createHash("sha256").update(body, "utf8").digest("base64") + "'");
  }
  return [...hashes].sort();
}

export function hashPolicy(candidate, hashes) {
  if (!hashes.length) throw new Error("No trusted inline script hashes");
  if (!hashes.every(hash => /^'sha256-[A-Za-z0-9+/]{43}='$/.test(hash))) throw new Error("Invalid hash");
  if (!candidate.includes("script-src 'self';")) throw new Error("Unexpected candidate script policy");
  return candidate.replace("script-src 'self';", "script-src 'self' " + hashes.join(" ") + ";");
}
