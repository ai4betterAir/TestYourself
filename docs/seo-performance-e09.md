# E09 — SEO and performance baseline — 12 December 2026

Scope: 40 existing public sitemap routes plus resources.html and mobile-app.html (42 total). Standardised custom-domain canonical and Open Graph URLs, titles, descriptions, social image, Twitter card metadata, favicon, Apple touch icon and manifest. Existing public signup route retained; no new recruitment or account features. Existing metadata descriptions retained where present, new descriptions for four subject pages. Used existing homepage sharing art (798 × 388 WebP); platform-specific preview rendering not tested.

The 192px icon is 110,857 bytes versus 1,006,261 bytes for the original 1254px icon: 895,404 fewer bytes (~89.0%) per uncached icon retrieval. Existing large logo and hero assets unchanged. This is an asset-size comparison, not a measured loading-time improvement. Homepage already uses high-priority hero and lazy-loaded lower-page images. No blanket lazy-loading or script deferral changes.

Personal learner-profile register.html now has noindex; existing protected/utility pages retain noindex. CI enforces canonical/sitemap correspondence, essential public metadata and noindex/exclusion on 16 private or utility routes. Noindex is not an access-control mechanism. No auth, database, educational content or visible layout changes.

Acceptance: verify CI and deployment, validate live canonical/redirect/HTTPS and sharing previews, review remaining metadata warnings outside public sitemap scope, measure Lighthouse/Core Web Vitals on representative real devices, then tune assets based on evidence. Search Console ownership/indexing not verified. E09 remains open. E08 follow-up browser verification still pending at time of preparation.
