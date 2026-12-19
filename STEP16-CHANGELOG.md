# Step 16 — Professional Backup & Restore

## Added
- Rebuilt the Backup & Restore panel with complete JSON export, restore/import, local history, and Bengali usage guidance.
- Full backup envelope identifies the format and version and includes creation time and source repository metadata. The full CMS data is included without intentionally exporting the temporary GitHub session token.
- SHA-256 integrity digest is included when the browser supports Web Crypto. Restore verifies the digest when available.
- Import supports the new backup envelope and compatible raw `data.json` exports.
- Structural validation checks the CMS root collections, schema version, site/theme/CMS objects, and required page fields before accepting a restore.
- Restore is limited to 20 MB and requires explicit confirmation.
- Up to five browser-local recovery snapshots are retained before restore and before GitHub publish. Users can manually create, restore, and clear local snapshots.

## Preservation
- Existing page and post revision systems remain unchanged.
- Existing CMS data model and `data.json` were preserved; this step did not migrate or delete content.
- Existing GitHub publish flow remains the method for publishing restored data.

## Limitations
- Local history is browser/device-local, subject to browser storage limits and clearing. It is not a cloud backup and does not sync across devices.
- GitHub Pages cannot run reliable server-side scheduled backup jobs. No guaranteed background/automatic cloud schedule is claimed.
- A restore loads data into the Admin session; the user must press “সব পরিবর্তন প্রকাশ করুন” to commit it to GitHub.
- Live GitHub API and real-device browser testing were not performed as part of this package validation.
