# Step 7 — Advanced Content Editor

## Changed files
- `admin.html`: expanded post editor toolbar; table, PDF link, YouTube/Vimeo link, alignment, headings, quote, RTL/LTR; added page Rich Content block editor.
- `site-sync.js`: safe HTML sanitizer now allows semantic table elements while continuing to strip unsupported tags and attributes.
- `README.txt`: Step 7 features and limitations.

## Preserved files
- `index.html`
- `data.json`
- `data.schema.json`
- `MIGRATION-v7-to-v8.md`
- `STEP6-CHANGELOG.md`

## Safety
- Links are limited to HTTPS, mailto, or tel in editor link controls.
- Image URLs require HTTPS.
- Video links are limited to YouTube/Vimeo hostnames.
- Public renderer sanitizes rich HTML and strips arbitrary attributes.
- No arbitrary script or iframe insertion added.

## Limitations
- Uses browser contenteditable and execCommand; not a full word processor.
- Video is inserted as a link, not an iframe embed.
- PDF is inserted as a link; upload/hosting belongs to Media Library step.
- No browser-based interactive UI test or live deployment was performed.
