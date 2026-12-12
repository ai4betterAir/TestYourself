# E11.7 — Database security acceptance — 12 December 2026

## Decision
Production mitigation implemented for E11.1, E11.2, E11.3 and E11.4 phase A. E11.5 enrollment UI deployed and browser tests passed, but strict server MFA held back (one active admin, zero verified TOTP factors). E11.6 integrated synthetic isolation passed. E11.7 is **conditional technical acceptance of deployed mitigations only**, not security certification, full production acceptance or authorization to launch to children.

## Production migrations
| Version | Name | Verification |
|---|---|---|
| 20261212113755 | e11_1_restrict_teacher_identifier_enrolment | Both enrolment functions restricted |
| 20261212120224 | e11_2_require_active_account_for_protected_data | 11 restrictive policies, three role-checking helpers |
| 20261212120248 | e11_3_guardian_approval_and_revocation | Five hardened function definitions |
| 20261212120308 | e11_4_harden_signup_and_invitation_functions | Three strict search paths and preserved grants |

The owner asked to continue E11.7 deployment. No full staging Supabase project was available; chose narrow, previously tested transactional migrations, with five-second lock timeouts, preflight fingerprints and dependency checks, and sequential post-deployment catalog verification. No learner rows, existing links, statuses, passwords, or authenticator records modified.

## Evidence
- E11.2 isolated SQL: https://github.com/ai4betterAir/TestYourself/actions/runs/48970464807
- E11.3 isolated SQL: https://github.com/ai4betterAir/TestYourself/actions/runs/48970464850
- E11.4 phase A SQL: https://github.com/ai4betterAir/TestYourself/actions/runs/48970774014
- E11.5 browser validation: https://github.com/ai4betterAir/TestYourself/actions/runs/48971317611
- E11.6 integrated SQL: https://github.com/ai4betterAir/TestYourself/actions/runs/48971645943
- Latest site validation 48971645848 at inspection: [{"id":150623615970,"status":"in_progress","conclusion":null}].

All 8 live read-only catalog assertions passed: 13/13 RLS, no anonymous table privilege, no anonymous definer execute, 2 protected key/invitation tables, 6 protected profile columns, exact 31-function inventory, no anonymous/PUBLIC execute, no untrusted CREATE in public/extensions. 33 total RLS policies (22 original + 11 restrictive). 14/31 functions with strict search paths (previously 6); 17 use public. 28 authenticated definer functions remain. Advisor counts: 2 RLS-with-no-policy informational (intentional private tables), 28 authenticated definer warnings, 1 leaked-password protection warning. No claim that warning count represents confirmed vulnerabilities.

## Release gates still open
- Administrator must complete authenticator setup at Master.html, repeat sign-in, establish recovery; then deploy and verify strict E11.5 database migration.
- Real synthetic Auth accounts/JWT/REST tests in an isolated full staging environment, including positive and negative flows and session revocation.
- Complete privileged function review, default grants, input/abuse limits and account discovery protection; confirm compromised password protection availability and enable if supported.
- Historical teacher/guardian connection review; learner-facing revocation and guardian withdrawal UI; verified parental responsibility and consent.
- Server-side assignment marks, attempts integrity and target membership (E14); independent backup/restore (E16).
- E01 live HTTPS, actual accessibility/device checks and other release acceptance criteria remain open.

Do not mark all E11 security requirements closed. E12 dashboard integration can proceed in parallel, but unrestricted public child-account launch remains blocked. 
