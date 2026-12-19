# Step 6 — Advanced Visual Website Builder

## পরিবর্তিত ফাইল
- `admin.html`: Drag & Drop reorder, responsive preview controls, expanded section design controls, live preview.
- `site-sync.js`: New section design properties rendered on the public site.
- `README.txt`: Step 6 feature and limitation notes.

## সংরক্ষিত ফাইল
- `index.html`
- `data.json`
- `data.schema.json`
- `MIGRATION-v7-to-v8.md`

## নতুন Visual Builder ক্ষমতা
- Desktop native drag-and-drop reorder.
- Android/mobile reorder fallback using up/down controls.
- Desktop / Tablet / Mobile preview widths.
- Background and text color.
- Font size, padding, margin, width.
- Border color, border width, radius.
- Text alignment and shadow.
- Preview of all visible blocks on the selected page.

## Validation
- Admin inline JavaScript: `node --check` PASS.
- Index inline JavaScript: `node --check` PASS.
- site-sync.js: `node --check` PASS.
- data.json parse: PASS.
- data.schema.json validation: PASS.
- Existing data counts: 13 pages, 0 posts.
- Existing data.json and schema were retained without migration or destructive rewrite.

## Limitations / not yet verified
- Browser UI automation was not available, so drag/drop was syntax-checked but not interactively exercised on physical Android/desktop browsers.
- Native HTML Drag & Drop support differs by mobile browser. Up/down controls remain available.
- Admin preview is approximate; final published page should be checked after deployment.
- GitHub authentication and publishing flow remain as in v8 Step 5.
