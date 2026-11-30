# Cedric Joseph Dela Cruz — Developer Portfolio

[![Portfolio quality checks](https://github.com/Sugee0/Cedric-Portfolio/actions/workflows/portfolio-quality.yml/badge.svg?branch=main)](https://github.com/Sugee0/Cedric-Portfolio/actions/workflows/portfolio-quality.yml)

Personal portfolio showcasing software development, data analytics and academic work as a Computer Science student.

**[Live portfolio](https://cedric-portfolio-v2.vercel.app)** · [Application documentation](portfolio-v2/README.md) · [Design system](portfolio-v2/DESIGN.md)

## Featured projects

| Library Management System | E-commerce Sales Dashboard |
| --- | --- |
| ![Library desktop application menu](portfolio-v2/public/library.webp) | ![Power BI sales dashboard](portfolio-v2/public/analytics.webp) |
| Python, Tkinter, MySQL | SQL, Power Query, Power BI |
| Desktop catalog prototype; credential handling and update functionality require further work. | Collaborative Olist analytics project; my contribution focused on data cleaning. |
| [Source repository](https://github.com/Sugee0/Library-Management) | [Source repository](https://github.com/MrZeeGaming/DataAnalyticsFinalProjC302) |

## Technology stack

- Next.js App Router, React and strict TypeScript
- Tailwind CSS and native browser APIs
- Node.js test runner, Playwright and Lighthouse
- GitHub Actions and Vercel

## Repository structure

```text
.github/workflows/    # Automated quality checks
portfolio-v2/         # Active production application
  src/app/            # Routes, layout, navigation and styles
  src/content/        # Typed portfolio content
  src/components/     # Focused server components
  public/             # WebP portrait and project screenshots
  tests/              # Content integrity tests
  audit/              # Browser and Lighthouse checks
Midterm Task/         # Preserved academic coursework
Final Task/           # Preserved academic coursework
docs/                 # Repository migration documentation
```

The legacy static websites and original assets are preserved in the [archive branch](https://github.com/Sugee0/Cedric-Portfolio/tree/archive/pre-phase-5-organization), not in this development tree. Make application changes inside `portfolio-v2/`. See the [repository migration plan](docs/repository-organization.md) for archive and migration safeguards.

## Local development

Use Node.js 22, matching CI and portfolio-v2/.nvmrc, and npm. Production runtime alignment is tracked in [release guidance](docs/release.md).

```sh
cd portfolio-v2
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). On Windows PowerShell, use `npm.cmd` if script execution policy blocks npm.

## Quality checks

Run from `portfolio-v2/`:

```sh
npm run lint
npm run typecheck
npm test
npm audit --audit-level=moderate
npm run build
```

The [Phase 5 CI](https://github.com/Sugee0/Cedric-Portfolio/actions/runs/46367572262) passed three content tests, 21 browser/viewport scenarios across Chromium, Firefox and WebKit, the dependency audit and mobile/desktop Lighthouse gates. These are laboratory results, not guarantees of real-user performance or complete security. The workflow runs on main and development branch pushes and pull requests targeting main. The badge tracks main after release.

## Deployment and architecture

Vercel builds the Next.js application from `portfolio-v2/`. Production uses `main`; feature branches are reviewed via preview deployments and pull requests. The homepage is statically rendered, portfolio content is centralized, and navigation is a client component. Contact offers Gmail compose, copy email, native email and GitHub links rather than a backend form. See [application documentation](portfolio-v2/README.md) for further details.

## Security

See [SECURITY.md](SECURITY.md) for private vulnerability reporting and [security governance](docs/security-governance.md) for repository controls. Dependency updates are configured through Dependabot; activation requires the configuration on the default branch.

## Releases

See [CHANGELOG.md](CHANGELOG.md) for release history and [release guidance](docs/release.md) for verification and rollback.

## Future development

- Keep the public résumé PDF up to date.
- Additional projects and case studies.
- Academic privacy review, repository security settings and real-device testing.

## Contact and permissions

[GitHub profile](https://github.com/Sugee0) · [Contact via portfolio](https://cedric-portfolio-v2.vercel.app/#contact)

No explicit repository-wide license has been selected. Third-party datasets, academic materials and personal photographs may have separate rights; do not assume permission to redistribute them.

## Public résumé

The approved public PDF (without personal phone number) is stored at `portfolio-v2/public/Cedric_Dela_Cruz_Resume.pdf` relative to the repository root. Replace only with an approved public-safe version. Browser CI checks both download links and validates the PDF response.
