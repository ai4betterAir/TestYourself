# E18 final release gate register — 13 December 2026 (Sydney)

Decision: **development candidate only; unrestricted child-account launch NOT approved.** Preserve existing guest content and accounts; pause new student signup in site UI and peer ranking displays. No claim of legal compliance, physical device tests, independent backups or production assessment certification.

| Gate | Evidence / status | Acceptance condition |
|---|---|---|
| E01 TLS | 12/12 live HTTPS and canonical redirect checks passed 13 Dec 2026 | Completed at verification; periodically recheck |
| E10 Auth | Synthetic recovery/auth passed | Actual email delivery, recovery, logout and session revocation |
| E11 access | Four production migrations; 13/13 RLS; integrated synthetic tests | Full real JWT staging, remaining privileged function review, MFA enrollment/recovery then strict DB gate |
| E12 integration | Final site workflow 48977741651 passed | Real student/parent/teacher/admin account flows; secure review RPC deployed after isolated tests |
| E13 content | 48978752481 passed; 217 science and 146 core reading questions; 115,800 generator checks | Independent educator outcome mapping, semantic/diagram/content rights review |
| E14 integrity | Legacy unscored completion, peer ranking pause, tested DB migration applied | Synthetic tampered/replay/foreign ID checks passed; actual JWT tests, score provenance, authenticated atomic publishing flow, server grading for remaining assessment types and cloud practice |
| E15 consent | Student signup UI hold, child-friendly privacy/safety page; pending-profile trigger deployed | Catalog and synthetic activation protections verified; real JWT/signup test, operator/legal review, verified adult authority and versioned consent, withdrawal and deletion rights workflow |
| E16 recovery | Same-repository checkpoint at efada8a31f0bc2aec8b1b5fe8cc643ee4bd2c452; synthetic restore passed | Independently encrypted current backup, retention/PITR confirmed, actual isolated restore including Auth/RLS, RPO/RTO measured |
| E17 devices | Existing Chromium responsive/role checks passed, new three-engine suite passed (84 scenarios) | Physical iPhone/iPad/Android/desktop keyboard and assistive-tech checks |
| E18 acceptance | This register and release decision | All critical gates passed, dated owner sign-off, controlled pilot before broad launch |

## Owner manual acceptance (no real children used in staging)
Use isolated synthetic users with test mailbox only. Verify normal and adversarial flows for each role, recovery links, family invite/approval/revocation, group placement, assignment creation/submit/review, account switch/logout, phone/desktop layouts, keyboard focus and printing. Test with Safari on iPhone/iPad, Chrome on Android, desktop Chrome/Edge/Firefox; record OS, browser, viewport, test, actual result, date and evidence. Never submit production credentials or screenshots of child records to the repo. Review content rights and accessibility independently.

## Release procedure
1. Verify current DB backup and source checkpoint; confirm domain/HTTPS.
2. Deploy only individually reviewed migrations after tests and live preflight; compare inventory/permissions and migration ledger.
3. Complete owner MFA and verified parental consent before enabling unrestricted registration.
4. Repeat integrated validation, monitor private support mailbox, document rollback instructions and owner sign-off.
5. Keep payments, visitor tracking, AI, native apps and selected legacy assignments disabled/deferred until separately reviewed.

A failed test or unverified gate is not a pass. Source checkpoints and synthetic restore drills do not establish disaster recovery for real data. Do not restore or reset production to test recovery.

## Controlled-pilot preparation
See [pilot preparation](pilot-release-preparation.md). Atomic publishing deployed after isolated tests; cloud practice remains staged and disabled. Previous final regression and Pages deployment passed.

## P01–P05 update
P01 teacher activity closure deployed; P02/P03 private operator consent candidate staged with release gates disabled by default, no client-accessible ledger, no guardian auto-link, expiry/withdrawal denial. P04 browser-specific practice removal added, no production cloud deletion or fixed policy approved. P05 new isolated SQL and JS privacy tests; actual JWT/REST and physical device checks remain open. Administrator MFA intentionally deferred by owner. See [pilot consent and retention](pilot-consent-retention.md).

## P01–P05 automated acceptance update
Pilot consent tests 49053053315, website validation 49053053278 and Pages deployment 49053052128 passed. MFA aggregate still zero verified factors; consent and cloud infrastructure remain staged, not enabled. See pilot consent/retention report for owner evidence and proposed pilot-wide pause and policy rollover controls. No further unrestricted launch decision or real-account testing is implied by automated success.

## Consolidated owner acceptance sheet
See [owner acceptance tests](owner-acceptance-tests.md) for the remaining manual evidence, with automated evidence separated from actual account tests. Latest consent pause and private retention SQL tests passed 49053684163. Owner MFA and backup/policy gates remain open. No consent/cloud migration applied.

## F08 release decision — 13 December 2026 (Sydney)
Verified development baseline: 3b14addfd2ce236b7e26bde5a5b8c1f16bd8e8fe. F07 cross-engine 49080519059 all three jobs passed: 84 release scenarios and nine simulated signed-in practice scenarios, plus synthetic Auth/MFA. Full site 49080523046 and Pages 49080521843 passed. F04 regression 49055390969 passed, F05 synthetic restore 49057336288 both passed, F06 consent SQL 49057336327 passed. Live read-only audit: 13/13 public ordinary tables with RLS, 33 public policies (11 restrictive active-role policies), 34 expected security-definer routines, zero anonymous/PUBLIC EXECUTE, no untrusted schema CREATE, no direct authenticated INSERT/UPDATE/DELETE on assignments or targets. One active trusted admin, zero verified TOTP. Consent roster and cloud practice are not deployed. Advisor findings remain: two RLS/no-policy informational (intentional private tables), 30 authenticated security-definer warnings (reviewed inventory, not blanket security certification), one leaked-password warning (Free plan). No production schema or accounts modified.

| Gate | Decision |
|---|---|
| F01 website regression/deploy | Verified at baseline |
| F02 DB specified security catalog checks | Passed; advisor findings remain |
| F03 admin MFA + recovery | BLOCKED: owner enrollment and recovery evidence absent |
| F04 auth hardening | Browser regression passed; server password/rate limits, actual email/revocation not verified; native leaked-password protection plan restriction |
| F05 recovery | Synthetic restore passed; actual encrypted independent production backup and restore not verified |
| F06 parental consent | Staged candidate passed synthetic SQL; authority verification, policy/retention approval, combined MFA/consent candidate review pending |
| F07 workflow/device | Automated tests passed; physical devices and real JWT/email/role flow staging pending |
| F08 pilot release | NO-GO for new child pilot and unrestricted launch; public learning and existing access unchanged |

Owner-only acceptance: complete actual MFA and recovery; confirm secure backup and measured isolated restore; approve consent and retention procedures; authorise isolated real-account testing and physical-device/educator review. Use fictional test accounts with dedicated test email, no live child records. Record dated non-sensitive evidence privately. No forced plan upgrade. Do not activate or expand the pilot until all critical gates have independent evidence and explicit release approval. No public release date or certification implied. Same-repository checkpoint is not independent backup.
