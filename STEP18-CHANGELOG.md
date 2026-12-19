# Step 18 — Professional Analytics System

## Added
- Bengali Analytics module in the Admin sidebar.
- Optional Google Analytics 4 (GA4) Measurement ID and enable/disable settings.
- Public-site GA4 `page_view` event tracking for initial load and client-side hash navigation.
- Browser-local analytics with a maximum of 500 stored events.
- Local report cards: page views, distinct pages, approximate sessions, latest view, popular pages, coarse device class and browser class.
- CSV export and local analytics clear control.

## Data and privacy notes
- GA4 configuration is stored at `data.site.analytics` in `data.json` and is public site configuration; never place secrets there.
- Local events remain in the current browser's localStorage and are not uploaded to GitHub or shared between visitors/devices.
- Local statistics are not site-wide visitor totals, unique-user metrics, or server-side analytics.
- GA4 provides cross-visitor reporting in the user's Google Analytics property. Google may process standard analytics data; the site owner must provide any required privacy notice and consent controls for the audience and jurisdiction.
- No IP addresses, names, email addresses, or form contents are recorded by the CMS local tracker.

## Validation
- JavaScript syntax checked with Node.js.
- JSON parse/schema structural checks performed.
- HTML parsing and ZIP integrity checked.
- No live GA4 property, browser session, or production traffic test was performed.
