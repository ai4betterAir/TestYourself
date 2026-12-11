# Acorn & Shine — Phase 9 architecture audit
Baseline: 11 December 2026

Repository inventory: 964 tree entries, 72 root HTML pages. Existing site.webmanifest has standalone display, relative start URL and one 1254x1254 icon; its theme differs from the homepage. No service worker found in repository filename inventory. Homepage manifest link not found in inspected source. Existing icon assets require branding and dimension verification.

Existing dashboard provides role-based assignment summaries, submitted accuracy, subject progress and leaderboard badge levels. Homepage streak and achievement figures are explicitly sample data. Student practice store has owner-scoped local storage and cloud merge logic; backend availability and conflict handling need end-to-end verification. Do not treat local storage as secure offline infrastructure.

## Proposed sequence
1. Align manifest theme, scope and identity; verify icon assets and link manifest on public entry pages.
2. Verify HTTPS and installation on supported browsers. HTTPS enforcement remains deferred from earlier phases.
3. Consider service worker only after security review: cache explicitly allowlisted public static assets, never authenticated pages, tokens, API responses or learner records. Provide cache versioning and update recovery.
4. Reuse role dashboards and verified submission metrics; distinguish no data from zero.
5. Define achievement rules based on learning progress, not engagement pressure; avoid public child identifiers.
6. Validate parent/teacher permissions before individual reports.
7. Defer adaptive learning and AI feedback until curriculum mapping, score integrity, privacy, parental consent and educator review are complete.

No live installation, device tests, database verification or offline guarantees in this audit. No service worker or new tracking introduced. Earlier security and educational QA registers remain applicable.
