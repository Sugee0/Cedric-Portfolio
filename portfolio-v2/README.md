# Portfolio V2

Next.js App Router, strict TypeScript, Tailwind CSS and ESLint. The original academic portfolio remains at the repository root; this application lives in its own directory.

## Local development

Use Node.js 22 LTS or newer and npm. From this directory:

```sh
npm install
npm run dev
````

Open http://localhost:3000.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
````

Commit the generated package-lock.json after the first successful installation and use npm ci thereafter. Initial dependency installation and build could not be verified because the npm registry was unreachable in the initialization environment.

Phase 2 intentionally contains only a minimal route and design tokens. No contact integration, database, animation library, or production UI yet. System fonts are used until the design phase.

For future hosting, set the application root directory to portfolio-v2. Do not replace the existing academic site until reviewed.
