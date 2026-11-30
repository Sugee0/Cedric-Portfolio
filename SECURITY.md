# Security policy

## Supported versions

Security fixes target the current production application on main, under portfolio-v2/. Archived portfolio versions and academic coursework are retained for reference and are not supported applications.

## Reporting a vulnerability

Please do not open a public issue containing credentials, personal information, or exploit details. Use the repository's Security tab and private vulnerability reporting if enabled. Otherwise, contact the maintainer privately through the [portfolio contact section](https://cedric-portfolio-v2.vercel.app/#contact).

Include the affected version or commit, a description, impact and minimal reproduction steps. Do not include real personal records or secrets. Do not test against third-party services, access other people's data, or disrupt the production site.

Reports are reviewed on a best-effort basis; no fixed response time is guaranteed.

## Security maintenance

- Review dependency updates through pull requests and run the quality workflow before merging.
- Keep credentials out of source files, Git history, logs and public screenshots.
- If a credential is exposed, revoke or rotate it first; deleting a file alone does not remove its history.
- Report suspected academic data exposure privately. Academic migration is deferred pending privacy, rights and LFS verification.
- The application's baseline CSP and response headers reduce selected browser risks but do not constitute a comprehensive security assessment.

See [security governance](docs/security-governance.md) for repository controls and outstanding checks.
