import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

test("public assets match the reviewed inventory", () => {
  const dir = new URL("../public/", import.meta.url);
  const files = readdirSync(dir, { withFileTypes: true });
  assert.ok(files.every(file => file.isFile()), "Public directories and symlinks require review");
  assert.deepEqual(files.map(file => file.name).sort(), [
    "Cedric_Dela_Cruz_Resume.pdf", "analytics.webp", "cedric.webp", "library.webp"
  ].sort());
  assert.equal(readFileSync(new URL("Cedric_Dela_Cruz_Resume.pdf", dir)).subarray(0, 5).toString(), "%PDF-");
});
