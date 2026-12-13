# Owner acceptance test sheet — Acorn & Shine
Date: 13 December 2026 (Sydney)
Status: controlled pre-launch preparation; no unrestricted child launch. Automated evidence is not owner sign-off. Do not record real student information, tokens, passwords, setup keys or backups in this repository.

| ID | Test and expected result | Evidence / status |
|---|---|---|
| A01 | HTTPS apex/www HTTP redirect and valid HTTPS on main routes | 12/12 passed, 49035590641 |
| A02 | Teacher publish class and selected audience, close, retry; other teachers denied; original submissions remain | Synthetic SQL 49052338684 passed; live RPC permission audit passed; actual signed-in test pending |
| A03 | Student complete own activity, server rejects supplied score; topic homework server marks; review own submitted answers only | SQL 49010139712 and 49034302597 passed; actual signed-in test pending |
| A04 | Parent approved child only; pending/revoked links inaccessible; signout and switching clear views | Synthetic access and browser tests passed; actual signed-in test pending |
| A05 | Master Admin enrollment, sign out, new login challenge, approved recovery, strict server MFA | Owner deferred; live verified TOTP count last checked zero |
| A06 | Backup availability, coverage, retention, isolated restoration and measured recovery time | Synthetic restore passed; production backup verification pending |
| A07 | Parent authority checked externally, versioned notice approved, activation and withdrawal exercised | Candidate SQL 49053684163 passed; production authorisation disabled; operator policy/identity procedure pending |
| A08 | Browser clear only current account, other tab cannot recreate deleted drafts, cloud deletion distinguished | New privacy regression tests; physical shared-device test pending |
| A09 | Physical iPhone/iPad/Android and desktop keyboard, focus, report printing | 84 automated browser cases passed; physical devices pending |
| A10 | Actual account confirmation/recovery emails, invalid link, signout/revocation | Synthetic tests passed; actual email and JWT tests pending |
| A11 | Educator reviews syllabus mapping, question validity, difficulty and content rights | Structural and targeted content checks passed; independent review pending |
| A12 | Approved retention and rights-request procedure; cloud practice only after distinct consent | Staged, no new cloud collection; owner policy and backup verification pending |

Record each manual test in a restricted evidence log with: ID, date, tester role (not child name), isolated environment, browser/OS where relevant, expected and actual result, pass/fail, non-sensitive evidence reference, corrective action. Use fictional accounts in an authorised staging environment. Do not restore over production. Do not infer legal consent from an email address or a learner clicking approve. Do not enable unrestricted signup until critical gates are independently verified.

## F07 verification update — 13 December 2026
F04 full authentication regression 49055390969 passed. F05 extended synthetic recovery 49057336288 passed both suites. F06 consent SQL 49057336327 passed; site regression 49057339400 and Pages deployment 49057338743 passed. F07 extends cross-engine workflow tests: synthetic authentication (including MFA UI, not real enrollment), signed-in practice answer checking, exact resume, account switch, suspension, cloud denial, local clearing across open tabs and responsive layout at 360/768/1280 CSS pixels. No production credentials, students, backend writes or emails used. F07 run 49080519059 passed all three engines: 84 release scenarios and nine signed-in synthetic practice scenarios, plus the existing synthetic authentication and MFA checks. Full regression 49080523046 and Pages deployment 49080521843 passed. These are desktop browser engines with viewport emulation, not physical iPhone/Android testing or actual hosted Auth/REST integration. The owner must arrange an authorised separate environment, fictional accounts, test mailbox and device access for actual acceptance. Do not activate real children or upload any personal data. No MFA, consent, backup or paid-plan settings changed.

## Post-F08 privacy maintenance
Practice entry verifies live account role before personalising or caching profile information. Lock clears displayed history, statistics and topic controls; sign-out failures remain visible. Teacher assignment management is cleared and disabled on dashboard access invalidation. Extended synthetic cross-browser tests cover initial role denial and removed personal practice statistics. No database, account status or release gate changes. These checks do not substitute for actual signed-in and physical-device acceptance.
