# Phase 8 security audit

Baseline: 26fc105. Main CI 46379359510 succeeded, 21 browser scenarios, eight Lighthouse scores of 100, npm audit zero known vulnerabilities. No dependency upgrades required by this result.

## CSP architecture decision

Next.js nonce-based CSP requires per-request rendering; this changes the caching and static-rendering architecture. Hash-based CSP can preserve static rendering if every actual inline bootstrap script is covered and the deployed HTML is stable. Next.js SRI alone should not be assumed to cover inline hydration scripts. See https://nextjs.org/docs/app/guides/content-security-policy and https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/CSP.

For this static portfolio, first measure the inline-script dependency: remove unsafe-inline from script-src in the existing report-only candidate for preview/local production builds. Keep style-src unchanged because rendered image/style attributes need separate evaluation. Expect script-src-elem diagnostics if hydration scripts are inline. This is intentionally not enforcement and is not a finished strict CSP. No change to enforced production headers. Next evaluate deterministic build-time hashes versus request nonces, including error pages, cache consistency, header size, toolbar compatibility and hydration. Do not enforce before browser tests and explicit approval.

## Privacy

Four intended website assets are now guarded by an exact public inventory test; this does not prove the contents are free of private information. Review screenshot contents, image metadata and PDF metadata offline. Four academic ODC exports contain local paths and student field references; targeted scan found no explicit password assignment. Binary academic files, LFS data and historical refs remain unverified. Preserve all originals; do not republish, transfer or delete them without separate approval. See academic-coursework-review.md.

## Repository controls

Active ruleset 28376750 verified; required check list empty, strict checking disabled. Maintainer must add quality and require up-to-date branches. Secret scanning/push protection and alert access remain unverified.

## Release gate

Run all tests and inspect CSP directive diagnostics (expected report-only violations are not functional failures). Verify preview headers, public assets, hydration and production unchanged. No additional dependencies.

## Build-time hash proof of concept

Baseline run 46381064212: all 21 scenarios passed, all 21 reported script-src-elem (deduplicated directive names); best-practices scores 96 on both devices, other scores 100. Four unit tests passed. The preview homepage included 14 inline script elements.

The CI generator scans trusted .next/server/app HTML after build and writes route-specific hashes to audit-reports/csp-hashes.json. The browser harness compares actual homepage response hashes against the index.html manifest and intercepts only the local homepage response to enforce the candidate hash policy. Existing functionality tests run under that enforcement; a deliberate unlisted script is tested last and must be blocked with an enforced violation. No production or preview header is changed. Lighthouse still observes the existing report-only candidate on the unmodified local server, so its best-practices score may remain 96. This is a homepage experiment, not a deployable CSP mechanism. Error-page routing, real Vercel hash parity, cache behavior, toolbar, and robust parsing for arbitrary HTML remain outstanding. Do not hash untrusted request HTML or deploy a header assembled from a live response. No dependencies added.

## Preview integration experiment

Run 46382448660 passed six unit tests and all 21 hash-enforced intercepted browser scenarios. Downloaded artifact confirms three hashes per generated HTML file. Lighthouse inspector-issues is the only failed scored best-practices audit in both reports. Vercel baseline f690059 served 15 unique inline scripts on home and seven on a 404, so GitHub build hashes cannot be reused. The new post-build script runs only for VERCEL_ENV=preview, takes the union of trusted static HTML hashes, and replaces the existing CSP header in the generated Next routes manifest; it removes the report-only header. This is an experimental integration relying on Next build internals, not a documented stable Vercel interface. CI simulates preview and checks actual server headers without interception, including 404 and negative controls. Verify Vercel consumes the modified manifest and all deployed script hashes match; if not, stop and evaluate a supported deployment adapter or build output API. Global-error runtime rendering is not tested. Production build skips the script; no production policy change. Inline styles remain allowed. Do not promote this preview.

## Adapter correction

Vercel build 24257b1 failed after onBuildComplete with no trusted inline script hashes. Local CI passed 21 enforcement scenarios and three 404 checks; Lighthouse best practices recovered to 100, SEO fell to 69 with VERCEL_ENV=preview (robots.ts deliberately disallows indexing). Local audit now uses PORTFOLIO_CSP_AUDIT=1 without Vercel environment simulation; real Git previews retain report-only policy and normal builds. No production changes. An explicit offline Build Output API v3 adapter hashes static HTML and rewrites a combined CSP route only if the expected shape exists; fixture tests cover opt-in and production refusal. It is not automatically deployed. Supported workflow: vercel pull --environment=preview, vercel build, inspect .vercel/output, run adapter with VERCEL_ENV=preview and PORTFOLIO_PREBUILT_PREVIEW=1, inspect routes and verify all HTML including 404 before vercel deploy --prebuilt (never --prod). If output lacks trusted static HTML or route shape differs, stop; no automatic fallback to weakened enforcement. Actual output parity and prebuilt deployment require a linked CLI environment. See https://vercel.com/docs/build-output-api/configuration and https://vercel.com/docs/cli/build.

## Actual CLI output correction

User-provided Vercel CLI 68.0.0 output from repository root shows homepage in functions/index.prerender-fallback.html, matching static and function copies for 404 and 500 by size only, and one combined CSP route in version 3 config. Adapter now accepts explicit known fallback filenames and requires error-page hash inventory, checks paired error-page hash equality, accepts explicit output directory, and retains preview opt-in. Fixture models actual layout and rejects mismatched error copies. Actual hash values and live deployed behavior still require verification; runtime regeneration can differ from prerendered fallback. Do not promote.

## Experiment closed — rollback

Owner requested stopping the prebuilt CSP experiment after Windows symbolic-link packaging failure. Restore the baseline Next.js configuration, normal build command and CI workflow from 26fc105. Remove experimental hash-generation, manifest mutation and prebuilt scripts and their specific tests. Retain public asset inventory test, all functional browser scenarios and baseline header assertions on home and 404. Baseline report-only candidate permits inline scripts; strict script enforcement is not shipped. No WSL or local prebuilt deployment required; use ordinary Git previews. Main and production untouched. Historical sections above describe retired experiments, not active instructions.
