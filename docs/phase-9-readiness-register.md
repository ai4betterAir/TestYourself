# Phase 9 readiness register — 11 December 2026

Initial development cycle complete; production readiness not established. Source review confirms manifest and original Apple icon metadata on eight core pages, dashboard adaptive suggestions, milestones and role reports, and structured practice feedback. No live browser, authenticated, installation or offline tests performed in this review.

| ID | Outstanding work | Priority | Acceptance criteria |
|---|---|---|---|
| M01 | HTTPS enforcement | Critical | HTTP redirects to HTTPS on custom domain; certificate valid |
| M02 | Verified parental consent and access controls | Critical | Consent and cross-role isolation independently tested |
| M03 | Optimised branded icons | Medium | Original logo resized to verified 192, 512, 180 px and separate maskable icon |
| M04 | Android/iOS/desktop installation | High | Real device installation, launch, navigation, sign-in/out and updates tested |
| M05 | Service worker and offline | Deferred | Security review, public static asset allowlist, no learner records or tokens cached, update and recovery tests |
| M06 | Dashboard and practice regression | High | All roles, preview, missing data, score validation, saved sessions and sync tested |
| M07 | Learning metrics and milestones | High | Server-side score integrity, distinct assignments, practice coverage and educational validation |
| M08 | Parent and teacher reporting | High | Linked-child and group isolation, individual reports and historical membership semantics tested |
| M09 | Adaptive learning | Medium | Validate provisional thresholds, topic evidence and question difficulty before automated selection |
| M10 | Structured feedback | High | Review explanation accuracy, maths working formatter regression and accessibility |
| M11 | External AI | Deferred | Consent, privacy, secure backend, educator validation, cost controls and disable switch before launch |
| M12 | Native app distribution | Deferred | Assess demand and platform requirements after PWA validation |

Earlier security, privacy, performance and curriculum registers remain open. No new database or authentication changes. Do not represent this review as app-store readiness or production certification.
