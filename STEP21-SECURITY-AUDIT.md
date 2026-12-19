# Step 21 — Professional Security Audit

## Scope reviewed
- Admin GitHub API connection and token lifecycle
- Public rendering and URL handling
- Rich HTML sanitization
- Browser-local backup, access profile and activity-log storage
- RSS fetch/import and scheduled publishing flows
- Step 20 module input rendering and data persistence

## Fixes applied
1. GitHub API requests now reject non-repository API paths and control characters.
2. Authorization is set after caller headers, so a request option cannot silently replace the active bearer token.
3. GitHub API requests explicitly omit browser credentials and referrer information.
4. Owner, repository and branch inputs are validated before use in API paths.
5. The GitHub token field is cleared after successful connection; the token remains memory-only and is cleared on logout.
6. Public-site URL handling rejects control characters and protocol-relative URLs, and allows only HTTP(S), mailto, tel, and safe local/hash paths.
7. Hero background image URLs are escaped for CSS string context after URL validation.

## Existing protections observed
- No `eval()` or `new Function()` use found in Admin or site-sync scripts.
- Public rich content uses an allowlist sanitizer; disallowed elements are replaced with text and unsafe link/image URLs are removed.
- Public page rendering generally HTML-escapes content before inserting it into markup.
- Browser-local access profiles are explicitly treated as convenience UI controls, not an authentication boundary.

## Remaining risks / limitations
- GitHub Pages is static hosting. There is no server-side authentication, role enforcement, private database, or secret vault.
- Anyone who obtains a write-capable GitHub token can modify the repository according to that token's permissions. Use a narrowly scoped fine-grained token, keep it private, and revoke it if exposed.
- `localStorage` backup history, access profiles, and activity logs can be read or changed by scripts running on the same origin and are not tamper-proof.
- Browser-side role profiles are not real separate accounts and must not be relied on to protect publishing.
- A strict Content Security Policy cannot be safely enabled in this step because the existing Admin relies on inline scripts and event handlers; CSP should be introduced only after migrating those handlers and scripts.
- External scripts/fonts and third-party analytics are additional trust boundaries.
- Live browser, GitHub API, penetration, and third-party integration tests were not performed.

## Validation
- JavaScript syntax checks performed with Node.js.
- JSON parse and existing data counts checked.
- HTML parser checks performed.
- ZIP integrity checked.
