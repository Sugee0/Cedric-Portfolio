# Portfolio V2

Next.js App Router, strict TypeScript, Tailwind CSS and ESLint. Academic coursework remains at the repository root; this application lives in its own directory. Legacy static sites are preserved in the archive/pre-phase-5-organization branch.

## Local development

Use Node.js 22 (the CI-tested baseline, recorded in .nvmrc) and npm. Production currently uses Node.js 26.x on Vercel; runtime alignment requires a separately verified hosting change. From this directory:

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm audit --audit-level=moderate
npm run build
```

The homepage features a Python library catalog and a collaborative sales dashboard, with screenshots, source links, academic coursework, and contact details. The visual guidelines are in DESIGN.md.

The live production application is hosted at https://cedric-portfolio-v2.vercel.app. Vercel uses portfolio-v2 as the application root and main as the production branch. Preserve the original academic files until their links are migrated safely.

## Architecture and security

Content lives in src/content/portfolio.ts. The homepage composes Hero, ProjectCard and AcademicWork server components from src/components/. Navigation and the contact section are React client components; native details elements provide expandable content. Contact offers Gmail compose, copy email with accessible feedback, native mailto and GitHub links, not a server form. Security headers are configured in next.config.ts. CSP is a limited baseline, not a strict script policy. CI runs npm audit --audit-level=moderate; run it locally to inspect current dependency advisories.

## Future development

- Keep the public résumé PDF up to date.
- Real-device accessibility testing.

## Continuous verification

The GitHub Actions workflow checks lint, TypeScript (including tests), content tests, dependency advisories and build on main, feature, fix and chore branch pushes, pull requests to main, and manual runs. Moderate or higher audit findings fail the workflow. Preview deployments are not intended for indexing; production canonical URL and sitemap use the verified project domain.

## Browser release gate

CI runs Playwright Chromium, Firefox and WebKit at 320, 375, 390, 640, 768, 1024 and 1440px against a locally served production build, then Lighthouse mobile and desktop. Thresholds: performance 90, accessibility 95, best practices 95, SEO 95. External GitHub links are checked separately against repository evidence; browser checks validate destination format and simulated clipboard success/failure, not email delivery or system clipboard permissions. Tools are isolated from application dependencies. Browser screenshots and Lighthouse JSON reports are retained as the portfolio-audit-reports workflow artifact for 14 days, including reports generated before a failure.

## Public résumé

The approved public PDF (without personal phone number) is stored at `portfolio-v2/public/Cedric_Dela_Cruz_Resume.pdf` relative to the repository root. Replace only with an approved public-safe version. Browser CI checks both download links and validates the PDF response.
