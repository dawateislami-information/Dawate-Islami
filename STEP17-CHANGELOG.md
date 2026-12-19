STEP 17 — USER & PERMISSION MANAGEMENT
======================================

Added a Bengali Access Profile and permission-control area to the Admin Panel.

Features:
- Local Admin, Editor and Viewer profiles, with the ability for Admin to add/remove local profiles (up to 20).
- Admin can edit, publish, manage profiles and use backup/restore.
- Editor can edit content in the current browser session but cannot publish changes to GitHub through the normal Admin UI; backup/restore is allowed.
- Viewer is presented with a read-only interface.
- Module/permission summary, local activity log (last 100 events), and 30-minute inactivity logout.
- Logout clears the in-memory GitHub token by reloading the page.

SECURITY LIMITATION — IMPORTANT
This is a static GitHub Pages project. These local profiles are NOT authenticated user accounts and are NOT a security boundary. Profile records and activity logs are stored in browser localStorage and can be changed or cleared by anyone with browser access. UI restrictions can be bypassed by a technically capable user. A person holding a GitHub token still has the repository permissions granted by GitHub, regardless of the selected local profile. Do not share a write token with Editors or Viewers. For real multi-user access control, use a trusted server-side backend with authenticated identities and server-enforced authorization, or give each collaborator their own GitHub account with narrowly scoped repository permissions.

No GitHub token, password or credential is stored in data.json or exported profile records. The access profiles are local to this browser and do not sync to other devices.
