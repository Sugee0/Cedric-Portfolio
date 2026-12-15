# Working on the portfolio

[Local setup](../README.md#run-locally) · [Design notes](DESIGN.md)

The site uses Next.js, TypeScript and Tailwind CSS. Vercel builds this directory from `main`.

- Edit [portfolio.ts](src/content/portfolio.ts) for content and [page.tsx](src/app/page.tsx) for section order.
- Keep coursework links in sync with the folders at the repository root.
- Use a public copy of `public/Cedric_Dela_Cruz_Resume.pdf` without a personal phone number.

## Before opening a pull request

Run these commands from `portfolio-v2`.

```sh
npm run lint
npm run typecheck
npm test
npm audit --audit-level=moderate
npm run build
```

[GitHub Actions](../.github/workflows/portfolio-quality.yml) also runs Playwright and Lighthouse. For layout failures, check the screenshots in the workflow’s `portfolio-audit-reports` artifact.
