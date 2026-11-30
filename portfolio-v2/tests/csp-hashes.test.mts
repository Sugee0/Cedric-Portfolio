import test from "node:test";
import assert from "node:assert/strict";
import { scriptHashes, hashPolicy } from "../audit/csp-hashes.mjs";

test("hashes exact trusted inline script bytes and ignores external scripts", () => {
  assert.deepEqual(scriptHashes('<script src="/bundle.js"></script><script>abc</script><script>abc</script>'), ["'sha256-ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0='"]);
  assert.notDeepEqual(scriptHashes("<script> abc</script>"), scriptHashes("<script>abc</script>"));
  assert.deepEqual(scriptHashes("<script>a\r\nb</script>"), scriptHashes("<script>a\nb</script>"));
});
test("hash policy rejects missing and malformed hashes", () => {
  assert.throws(() => hashPolicy("script-src 'self';", []));
  assert.throws(() => hashPolicy("script-src 'self';", ["'unsafe-inline'"]));
  const policy = hashPolicy("script-src 'self';", scriptHashes("<script>abc</script>"));
  assert.ok(policy.includes("'sha256-"));
  assert.ok(!policy.includes("unsafe-inline"));
});
