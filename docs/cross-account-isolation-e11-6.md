# E11.6 — Cross-account isolation — 12 December 2026

Live catalog inspected: 22 existing policy definitions across 11 client-accessible tables, 13/13 RLS-enabled tables, seven authorization helper definitions, table grants and profile column grants. No real learner records read or changed. Active admin count 1, verified TOTP count 0. E11.5 website deployment passed; browser validation still running at preparation.

The disposable PostgreSQL fixture captures actual production policy expressions and seven helper definitions and models the referenced columns. Uses synthetic student A/B, teacher A/B, approved/pending/revoked parent, unconfirmed parent, trusted admin and untrusted admin. Exact E11.2 candidate then E11.3 role/guardian helper definitions; E11.5 strict candidate last. Does not replay full E11.3 RPC or E11.4 functions here; their separate suites cover those. Tests expected record scope in classes, memberships, assignments, targets, submissions, writing, question attempts, homework and profiles; protected keys/invites; foreign-ID helpers; profile escalation and foreign updates/inserts; guardian revocation; suspension; admin AAL1 rejection, AAL2 and live-session requirement, deleted session denial, student access retained and anonymous denial.

This is a synthetic test of SQL roles, RLS expressions and staged changes, not full production schema, constraints, Auth JWT validation or REST. User and JWT claims are simulated as database settings. Do not count as end-to-end live verification. No production DDL, credentials, records or MFA changes.

Potential issues beyond scope: attempts can still be client-supplied for own submissions; assignments target check allows any connected learner rather than explicitly requiring membership of the target class; score integrity E14, enrollment history, guardian verification, real JWT tests, abuse throttling and owner MFA enrollment remain open. Admin question-attempt reads not explicitly permitted by existing policy. Review these as product/security requirements, not indiscriminately broaden access. Full staging still unavailable.

Acceptance: pass integrated CI, validate full staging with real synthetic Auth users and JWT REST calls; deploy E11.2 then E11.3 and E11.4 only after review; verify each migration and repeat catalog checks. Strict E11.5 must wait for actual owner enrollment, repeat MFA sign-in and recovery procedure. No unrestricted launch approval.

## E11.7 acceptance update — 12 December 2026
Integrated SQL run 48971645943 succeeded. E11.2, E11.3 and E11.4 phase A subsequently deployed with live catalog verification. Synthetic tests do not establish real JWT/REST isolation. No staging project available; actual-account tests remain a release gate.
