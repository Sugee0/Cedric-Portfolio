# Phase 7 — Production audit

Baseline 57b111f: production READY; main CI 46377637444 passed 21 browser scenarios, 3 content tests, npm audit reported zero vulnerabilities, eight Lighthouse scores 100. Live home/PDF/robots/sitemap returned 200 with six headers.

Confirmed changes: align metadata and profile with software/web development focus; expose résumé in navigation with focus target; fix low-contrast dynamic clipboard status (white on cobalt); preserve text contrast during hero entrance by using translation only. Add regression assertions. No dependencies, PDF or security policy changes.

Remaining review: screenshots and physical devices not independently inspected; scroll motion aesthetics unverified. Main is unprotected; maintainer must configure rules and verify secret scanning. Current CSP lacks resource restrictions; assess report-only policy and Next.js hydration separately before enforcement. Existing academic privacy review remains open. No claim of complete security.

## CSP compatibility trial

Preview and local production builds emit a report-only candidate; actual Vercel production builds retain the existing enforced policy. The candidate allows same-origin resources, inline Next.js scripts/styles and data images, and denies frames/plugins. It is not a strict XSS policy because inline scripts remain allowed. Browser tests record only effective directive names (no URLs, samples or external reporting endpoint). Findings are diagnostic, not a guarantee of zero violations. Before enforcement, review actual preview behavior, including Vercel toolbar, and decide whether static rendering or nonce/hash-based enforcement is appropriate. No repository settings changed. Main branch protection detail API returned 403 and rulesets list was empty.
