# Step 15 — Professional SEO Manager

## Implemented
- Site-level SEO title, description, keywords, locale, canonical base, robots directive and default social image settings.
- Page-level SEO keywords in addition to existing SEO title, description, canonical URL, Open Graph image and no-index setting.
- Runtime updates for document title, meta description, keywords, robots, Open Graph title/description/type/locale/image and Twitter card tags.
- Canonical URL fallback for the existing hash-routed GitHub Pages SPA.
- JSON-LD structured data for WebPage / Article.
- Admin SEO preview.
- Downloadable sitemap.xml and robots.txt generation from published pages/posts and saved canonical base.

## Important limitations
- Sitemap and robots files are generated as downloads; they are not automatically committed to the repository. Add them to the repository root to publish.
- Existing site uses hash-based client-side routing. Search engines may not treat hash routes as equivalent to independent crawlable static pages. This limits SEO even when metadata is updated client-side.
- Social crawlers often do not execute JavaScript, so runtime Open Graph tags may not be visible to every social platform. Static per-route HTML or prerendering is needed for dependable previews.
- No live search engine indexing test was performed.
