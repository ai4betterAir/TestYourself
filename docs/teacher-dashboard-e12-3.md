# E12.3 — Teacher dashboard integration — 12 December 2026

E12.1 follow-up and E12.2 site validation and deployment passed (48974202955, 48974620390, 48974618896). Existing shared layout, curriculum, group management, connection-request workflow and assignment publishing preserved.

Teacher workspace selects all active owned groups or one group, then all learners or a current active learner. Combined assignment board, summary, subject progress and printable group/individual reports share the selection. Report records distinguish homework and legacy activity identifiers. Actionable counts exclude closed/scheduled work, marks use weighted valid scores and are not certified assessments. Historical work within active owned groups may remain included when all learners selected; individual selector only current active members. Full roster, connection requests, writing inbox and publish recipient choices remain independent; selecting a reporting group never silently changes who receives assignments.

On live assignment refresh, verify authenticated account identity, server current_role, owned active groups and memberships; filter to teacher-owned group records. Changed group/membership signature or failed access check hides protected sections and requires reload. No new permissions or database changes. This does not establish immediate revocation or clear data previously delivered to browser. Actual account tests, teacher professional verification, target membership/server scoring and history review remain outstanding. Preview samples separated from live data.

Added model and Playwright preview tests for owner/group scope, archived/foreign groups, learner switching, group report and membership changes. CI pending at commit. No actual student data read or modified.
