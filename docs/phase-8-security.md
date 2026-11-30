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
