# Academic coursework review and separation plan

## Status

Reviewed against feature/repository-professionalization at e902c0b. All 30 academic Git blobs remain in place. No new repository or public copy has been created. Main and the archive branch are outside the scope of edits.

## Evidence and limits

- Cleanup CI run 46255882843 completed successfully.
- All nine coursework directory destinations exist in main and the development tree.
- Four ODC files were read as text: each contains local filesystem references, connection metadata and student ID/name/email field references. These are exposure indicators, not proof that real student records are embedded. No explicit password assignment was detected by the targeted pattern scan.
- Two SQL scripts were read and screened for selected credential and personal-information patterns; no selected matches were found. This is not exhaustive secret scanning.
- Five CSV/PBIX Git LFS pointers were retrieved and matched the expected pointer format. Declared sizes total 221139894 bytes (approximately 210.9 MiB). The maintainer subsequently reported successful local download and git lfs fsck --objects at e902c0b, with all five objects present. Independent working-file hash comparison and content/privacy review remain unverified.
- Workbook, report, PDF, DOCX and screenshot contents have not been comprehensively inspected. Redistribution permission is unverified.

## Review priorities

| Material | Risk | Required gate |
| --- | --- | --- |
| Midterm Task 3 student workbook, screenshot and four ODC exports | High | Inspect actual records, hidden sheets, connection metadata, cached content and visible identifiers; remove unnecessary connection exports from any public copy |
| Other XLSX and PBIX files | Medium/high | Inspect data, hidden fields, query sources, embedded model, credentials and permissions |
| CSV LFS objects | Medium | Download and verify object hashes, review dataset provenance and redistribution permission |
| PDF, DOCX and screenshots | Medium | Review visible names, identifiers, document properties, comments and revision history |
| SQL scripts | Lower provisional | Manual review and secret scan; confirm sample data is safe |
| Empty Task1 file | Low | Retain until purpose is confirmed |

Do not place personal identifiers, credentials or connection strings in audit logs. Review local copies offline where practical.

## Local LFS verification

Use a fresh clone or a clean working copy with Git LFS installed. Run from the repository root on Windows PowerShell:

```powershell
git lfs version
git fetch origin
git switch --detach e902c0b14c380d72ab6624306d55370f83a6a93a
git lfs fetch origin e902c0b14c380d72ab6624306d55370f83a6a93a
git lfs checkout
git lfs fsck --objects
git lfs ls-files --long
```

Use a disposable clone if there are local changes. Compare the five working-file SHA-256 hashes and sizes to the corresponding pointer OIDs and sizes using Get-FileHash -Algorithm SHA256 and Get-Item. A fetch/fsck failure blocks migration. Git refs alone do not constitute an independent LFS backup.

## Separation plan

1. Keep all original academic material and current links intact.
2. Verify the five LFS payloads and make a private independent backup.
3. Review all documents and datasets; establish redistribution rights and redact or exclude unsafe content.
4. If approved, create a private academic staging repository first. Copy only reviewed material and required LFS objects; validate checksums and access.
5. Obtain explicit publication approval before making a sanitized repository public. Link only to public, verified destinations; do not link private staging material from the portfolio.
6. Update coursework URLs on the development branch, verify all nine destinations and run CI. Only then consider removing superseded paths from the active portfolio tree.
7. Review existing public history separately if real sensitive data is confirmed; moving a file or retaining an archive ref does not remove its prior exposure.

## Decision

Migration remains deferred pending content/privacy review, rights confirmation and an independent backup. Local LFS fsck was reported successful; no new transfer is authorized. No files are transferred, removed or published in this step.
