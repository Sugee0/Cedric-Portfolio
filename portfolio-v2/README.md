# Portfolio V2

Next.js App Router, strict TypeScript, Tailwind CSS and ESLint. The original academic portfolio remains at the repository root; this application lives in its own directory.

## Local development

Use Node.js 22 LTS or newer and npm. From this directory:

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
npm run build
```

The homepage features a Python library catalog and a collaborative sales dashboard, with screenshots, source links, academic coursework, and contact details. The visual guidelines are in DESIGN.md.

For future hosting, set the application root directory to portfolio-v2. Do not replace the existing academic site until reviewed.

## Architecture and security

Content lives in src/content/portfolio.ts. The homepage renders it; navigation is the only interactive component. Contact uses mailto and GitHub links, not a server form. Security headers are configured in next.config.ts. CSP is a limited baseline, not a strict script policy. Run npm audit separately to inspect dependency advisories.

## Future development

- Résumé PDF download (deferred by user request).
- Browser-based accessibility and responsive regression testing.

## Continuous verification

The GitHub Actions workflow checks lint, TypeScript (including tests), content tests, dependency advisories and build on feature-branch pushes and pull requests to main. Moderate or higher audit findings fail the workflow. Preview deployments are not intended for indexing; production canonical URL and sitemap use the verified project domain.

## Browser release gate

CI runs Playwright Chromium at 320, 375, 390, 640, 768, 1024 and 1440px against a locally served production build, then Lighthouse mobile and desktop. Thresholds: performance 90, accessibility 95, best practices 95, SEO 95. External GitHub links are checked separately against repository evidence; browser checks validate destination format, not email delivery. Tools are isolated from application dependencies.
