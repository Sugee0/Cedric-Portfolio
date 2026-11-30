# Repository security governance

## Current controls

- GitHub Actions uses read-only contents permissions, SHA-pinned actions and checkout without persisted credentials.
- CI runs npm audit --audit-level=moderate.
- Dependabot configuration covers the npm manifest under portfolio-v2 and GitHub Actions at root. It becomes active when present on the default branch and the relevant GitHub features are enabled; no update PRs are expected from this feature-only change.
- SECURITY.md describes private reporting and support scope.
- Root ignore rules reduce accidental addition of local secrets and generated output; they do not protect already tracked files.

## Maintainer settings checklist

At the time of review, main reports protected=false and the repository rulesets endpoint returns no rulesets. The connector cannot change these settings or confirm secret-scanning settings.

1. Settings > Rules > Rulesets: create a branch ruleset targeting main. Require a pull request, require the quality check from a successful PR run, block force pushes and deletion, and set enforcement active. For a solo maintainer, avoid requiring an unavailable second reviewer. Verify the exact check name in a PR before making it required.
2. Settings > Security / Advanced Security: review and enable available Dependabot alerts, security updates, secret scanning and push protection. Enable private vulnerability reporting if available.
3. Review Actions permissions and retain least privilege. Do not allow workflows to approve their own pull requests.
4. Verify rules and settings in GitHub after saving. Review existing alerts privately; never paste secrets into issues or logs.

## Content Security Policy review

The existing policy enforces frame-ancestors 'none', base-uri 'self', object-src 'none' and form-action 'self'. It does not restrict scripts or other resource classes comprehensively. Other headers include nosniff, DENY, referrer and permissions policies; Vercel provides HSTS in production.

Do not introduce a strict script policy blindly: Next.js hydration and Vercel preview tooling require testing. Evaluate a report-only policy in a dedicated preview, inspect violations without collecting sensitive URLs, and verify hydration, navigation, images and browser tests before enforcing. Keep current production CSP unchanged for this governance-only change.

## Academic material

Migration remains blocked pending local privacy review, redistribution rights and LFS payload verification. See academic-coursework-review.md. No academic files or resume documents are added, removed or republished by this phase.

## Release gate

Verify policy/configuration, run existing CI, confirm main and production remain unchanged. Repository-level settings require maintainer action; configuration on the development branch is not proof of active enforcement.

Phase 8: retain public asset inventory and baseline security-header regression checks (including 404). Experimental hash-based CSP/prebuilt deployment discontinued at owner request; see docs/phase-8-security.md for historical findings. Strict script enforcement is not implemented.
