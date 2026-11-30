# Repository organization and migration plan

Status: legacy cleanup completed on the development branch; production migration not yet performed.

## Source of truth

- Production: main, application root portfolio-v2/.
- Phase 5: feature/repository-professionalization.
- Legacy static sites: preserved at archive/pre-phase-5-organization (commit 8eff056).
- Academic archive: Midterm Task/ and Final Task/.
- Existing portfolio coursework links deliberately reference main.

## Inventory

68 tracked files at baseline f06ed6f (before this document). 30 academic files and 23 application files.

Exact duplicate groups, verified by Git blob identity:

- `Cedric.png.png` = `NewWeb/Cedric.png.png`
- `Final Project.PNG` = `Final Task/Final Project/Final Project.PNG`
- `NewWeb/Project.jfif` = `Project.jfif`

CSV and PBIX files use Git LFS per .gitattributes. Pointer presence does not establish availability of actual LFS objects. Verify downloads and checksums before migration.

## Safe migration sequence

1. Preserve the current tree with a dedicated archive ref; do not rewrite history.
2. Review academic documents, datasets, spreadsheets, and connection files for personal information and redistribution rights before copying to another public repository.
3. If a separate academic repository is approved, transfer files and required LFS objects, verify every destination and update the application's coursework links. Keep original paths until the replacement is verified.
4. Archive the legacy static sites with all referenced assets. Remove redundant files from the active branch only after verifying archive access and relative links.
5. Keep portfolio-v2 as the Vercel root for now. Moving the app to root requires coordinated changes to CI working directories, cache paths, README image paths, ignore files, and Vercel root settings. A separate migration preview must pass before changing production configuration.
6. Run lint, typecheck, content tests, dependency audit, build, seven viewport checks and Lighthouse. Verify all nine coursework destinations, production metadata and security headers.
7. Merge only after review; preserve the existing production deployment as rollback candidate.

## Acceptance criteria

- No lost academic material or LFS objects.
- No broken coursework or legacy archive links.
- No unexpected production configuration changes.
- All automated quality checks pass.
- Public production URL returns HTTP 200 with security headers.

## Decision

The 12 legacy files listed below are removed from the development tree only. Every removed blob was verified against the preserved archive. Academic files and active application source remain unchanged. No public academic repository is created, no LFS objects are transferred, and no Vercel configuration is changed.

- `Cedpikit.jpg`
- `Cedric.png.png`
- `Final Project.PNG`
- `NewWeb/Cedric.png.png`
- `NewWeb/Project.jfif`
- `NewWeb/index.html`
- `NewWeb/script.js`
- `NewWeb/styles.css`
- `Project.jfif`
- `index.html`
- `script.js`
- `styles.css`

## Academic review

See [academic coursework review](academic-coursework-review.md) for evidence, privacy risks, LFS verification commands and transfer gates. Separation remains blocked pending verification and approval.
