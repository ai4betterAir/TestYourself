# E12.1 — Student dashboard integration — 12 December 2026

E11.6 integrated security tests and latest site validation run 48971645848 passed. E11 production protections retained; no database changes this step.

Changes: explicit required student query error handling, optional leaderboard failure isolated; combined assignment board drives student overview and progress with weighted valid recorded marks, scheduled/closed work excluded from actionable count, own learner filter and membership checks. Same-origin activity links and preview isolation; do not offer start on scheduled/closed board cards. Student family panel adds withdrawal using deployed respond_guardian_link(false), without deleting records. Existing relationship rows do not expose parent profiles to students, so approved connections are labelled by date and short reference rather than inventing names; contact support to identify a connection. Existing layout, subjects and demo retained. Sign-out failure surfaced.

Pure model tests cover states, weighted score, malformed results, unsafe links and missing data. Website CI runs existing browser/auth regression plus these tests. Real student account UI, guardian withdrawal and production assignment flows still require synthetic staging verification. Cloud student_practice_sessions and review RPC remain unreconciled, and browser-only practice is not a verified assessment. E14 server scoring and E11 MFA remain open. No live records accessed or modified. 

## Follow-up verification
Initial site workflow 48973515810 passed: 86 desktop pages, three responsive viewports, E11.5 MFA browser regression and E12.1 model assertions. Deployment 48973514219 passed. Follow-up separates actionable, scheduled and closed filters and adds a focused Playwright preview/board filter test with an inert SDK. Actual learner JWT and cloud practice persistence remain unverified.
