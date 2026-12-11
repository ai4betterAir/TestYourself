# Production release and maintenance plan — 11 December 2026

Initial ten-phase development cycle reviewed, not production certified. Recovery branch backup/2026-12-11-initial-development points to 9af75b79806cea6c59a2e3f26f46e234987d7079 (end of 10.9). Same-repository checkpoint, not independent backup. Existing public site remains unchanged by this planning step. No paid features enabled.

## Next execution queue

| ID | Priority | Work | Owner / dependency | Acceptance |
|---|---|---|---|---|
| R01 | Critical | Enforce HTTPS | Owner, GitHub Pages settings | Valid certificate and HTTP redirect |
| R02 | High | Verify backups and independent copy | Owner, Supabase plan | Backup inventory and isolated restore |
| R03 | Critical | Remove remaining legacy local account/session paths | Developer | No local credentials or role bypass; preserve guest progress |
| R04 | Critical | Verified parental consent and operator/legal review | Owner + developer | Verified adult authority, consent record, withdrawal and deletion |
| R05 | Critical | Cross-role isolation and privileged RPC review | Developer, isolated test environment | Synthetic accounts cannot cross ownership boundaries |
| R06 | High | Admin MFA and auth settings | Owner + developer | MFA enforced and recovery tested; password protection reviewed |
| R07 | High | Missing cloud practice persistence | Developer | Owner-scoped save/load, conflict and offline recovery tests |
| R08 | High | Score integrity and atomic selected-student assignments | Developer | Tampering rejected; no partial assignment publication |
| R09 | High | Authentication and role dashboard regression | Developer + tester | Signup, confirmation, recovery, logout and all roles pass |
| R10 | High | Headers, dependency pinning and rate limits | Owner + developer | Verified production headers and dependency review |
| R11 | High | Educational validation | Educator + developer | Generator stress tests, answer accuracy, syllabus and exam mapping |
| R12 | High | Mobile and accessibility | Tester | Real devices, keyboard and assistive technology checks |
| R13 | High | Support and monitoring | Owner + developer | Monitored mailbox, privacy-safe incident workflow |
| R14 | Medium | Performance, SEO, branding and icons | Developer | Measured performance, indexing and visual checks |
| R15 | Medium | Retention, analytics and individual reports | Owner + developer | Approved retention, aggregate accuracy and isolation |

## Release gates
A: public guest resources only after HTTPS, privacy and content checks; review existing public account entry points and restrict if necessary. B: controlled synthetic/adult testing in isolated environment after access safeguards; child pilot only after verified consent and critical gates. C: unrestricted account release only after critical/high gates passed, recovery drill and explicit owner approval. D: paid subscriptions, external AI, offline service worker and native apps require separate approval and safety review. No dates promised.

## Maintenance cadence (proposed, not scheduled)
Daily: availability and support triage. Weekly: review changes, educational errors, dependency alerts and independent source backup. Monthly: permissions, analytics accuracy, accessibility and performance. Quarterly: isolated restore drill, privacy/retention review and curriculum sampling. Before every release: reviewed diff, recovery checkpoint, synthetic regression, approval and rollback plan. After release: smoke test, monitor, revert via reviewed commit if necessary; no force push or production database reset.

Track each task with owner, status, evidence, date, blocker and approval. Existing production-launch-register, final-acceptance-register, educational-quality-register, phase-9-readiness-register, backup-disaster-recovery and analytics/privacy plans remain authoritative supporting registers. No automated schedule, database changes or live deployment tests performed in this step.
