import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../audit/apply-prebuilt-csp.mjs", import.meta.url));
test("prebuilt adapter requires explicit preview and hashes trusted output", () => {
  const cwd = mkdtempSync(join(tmpdir(), "portfolio-csp-"));
  try {
    mkdirSync(join(cwd, ".vercel/output/static"), { recursive: true });
    const path = join(cwd, ".vercel/output/config.json");
    const config = {version:3,routes:[{src:".*",headers:{"Content-Security-Policy":"frame-ancestors 'none'","Content-Security-Policy-Report-Only":"default-src 'self'; script-src 'self';"},continue:true},{handle:"filesystem"}]};
    writeFileSync(path, JSON.stringify(config));
    mkdirSync(join(cwd, ".vercel/output/functions"), { recursive: true });
    writeFileSync(join(cwd,".vercel/output/functions/index.prerender-fallback.html"), "<script>abc</script>");
    writeFileSync(join(cwd,".vercel/output/static/404.html"), "<script>missing</script>");
    writeFileSync(join(cwd,".vercel/output/static/500.html"), "<script>error</script>");
    writeFileSync(join(cwd,".vercel/output/functions/_not-found.prerender-fallback.html"), "<script>missing</script>");
    writeFileSync(join(cwd,".vercel/output/functions/_global-error.prerender-fallback.html"), "<script>error</script>");
    const run = (env: Record<string,string>) => spawnSync(process.execPath,[script],{cwd,env:{...process.env,...env},encoding:"utf8"});
    assert.notEqual(run({VERCEL_ENV:"production",PORTFOLIO_PREBUILT_PREVIEW:"1"}).status,0);
    assert.deepEqual(JSON.parse(readFileSync(path,"utf8")),config);
    writeFileSync(join(cwd,".vercel/output/functions/_not-found.prerender-fallback.html"), "<script>different</script>");
    assert.notEqual(run({VERCEL_ENV:"preview",PORTFOLIO_PREBUILT_PREVIEW:"1"}).status,0);
    assert.deepEqual(JSON.parse(readFileSync(path,"utf8")),config);
    writeFileSync(join(cwd,".vercel/output/functions/_not-found.prerender-fallback.html"), "<script>missing</script>");
    const result = run({VERCEL_ENV:"preview",PORTFOLIO_PREBUILT_PREVIEW:"1"});
    assert.equal(result.status,0,result.stderr);
    const headers = JSON.parse(readFileSync(path,"utf8")).routes[0].headers;
    assert.ok(headers["Content-Security-Policy"].includes("'sha256-ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0='"));
    assert.equal(headers["Content-Security-Policy-Report-Only"],undefined);
  } finally { rmSync(cwd,{recursive:true,force:true}); }
});
