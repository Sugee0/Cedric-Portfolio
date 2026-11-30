# Release and maintenance guidance

## Runtime baseline

Development and CI use Node.js 22 (portfolio-v2/.nvmrc). Vercel production currently reports 26.x. package.json allows Node.js >=22; @types/node uses 22. This change does not narrow the engine constraint or alter the lockfile. Align Vercel with a supported LTS runtime only after testing a preview and obtaining approval for the project setting change. Until then, runtime alignment is incomplete.

## Release procedure

1. Work on a feature branch. Review the diff and ensure no credentials or private files are committed.
2. Run npm ci, npm run lint, npm run typecheck, npm test, npm audit --audit-level=moderate and npm run build from portfolio-v2.
3. Verify CI browser and Lighthouse gates and inspect a Vercel preview.
4. Confirm coursework links, mobile navigation, keyboard focus, canonical metadata and security headers.
5. Open a PR targeting main; merge only after approval and successful checks.
6. Confirm Vercel production deployment matches the merge commit, returns HTTP 200 and retains security headers. Check live navigation and links.
7. Update CHANGELOG.md. Keep prior known-good production deployment available for rollback.

## Rollback

If production regresses, use the previous verified Vercel deployment as rollback target and revert the offending change through a reviewed PR. Do not force-push main or delete the archive branch.

## Open decisions

- Repository-wide licensing requires owner approval and review of academic/third-party rights.
- Academic migration remains deferred. Local user-provided Git LFS output showed fsck OK and all five objects present at e902c0b; privacy and redistribution review remain open.
- Resume publication requires separate approval.
