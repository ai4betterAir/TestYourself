# E11 — Live Supabase security review — 12 December 2026

Scope: Acorn & Shine production project (website configuration matched). Read-only catalog and function-definition review. No learner rows or personal data retrieved. No database changes.

## Verified
- All 13 public tables have RLS enabled; no public views were found in the queried relation types.
- No anonymous table-level grants (SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER).
- Zero anonymously executable public SECURITY DEFINER functions; 28 executable by authenticated users. The latter are not automatically vulnerabilities: some implement intentional authorization and transactional logic.
- Guardian invitations and family homework answer keys have no direct authenticated SELECT grant or RLS policy. Retain deny-by-default.
- Authenticated profile UPDATE is limited to full_name, year_level and updated_at; protected columns id, email, role, status, skillup_id and created_at are not writable.
- current_role validates active profiles and trusted administrator app metadata, and requires confirmed nonanonymous teacher email. Teacher professional status is not independently verified.
- The previous C02 foreign-ID helper finding has been addressed in the live definitions of is_class_student and assignment_is_for_student: caller relationship checks are now present. Actual REST/JWT isolation tests remain outstanding.
- Family homework submission checks learner ownership, class membership or approved guardian relationship and computes score using a private key.

## Release-blocking issues
1. Teacher enrollment: add_student_to_group_by_identifier directly inserts accepted requests and membership based on email or learner ID; add_student_to_class_by_skillup_id directly inserts membership. is_teacher_of then enables access to learner records. This is a confirmed source-level authorization gap, not a demonstrated attack. Require a pre-existing approved relationship or a student-initiated join, and test positive/negative flows before changing live RPCs. Existing connections need review; do not blindly remove them.
2. Suspension: is_guardian_of, is_class_teacher and teacher_owns_assignment lack explicit active-role checks. Several self/ownership SELECT policies similarly do not check active status. Design consistent suspension/withdrawal semantics and test all dependent policies.
3. Guardian verification: confirmed email and learner approval/invite possession do not independently establish parental responsibility. Do not equate these with verified consent. Invite throttling, revocation, expiry and active/confirmed adult status need runtime verification.
4. Assessment integrity: record_assignment_submission accepts caller-supplied score/max_score after range checks; question_attempts and writing direct grants need further assessment. Move trusted assessment scoring to server-held keys and atomic submissions (E14). Existing family homework uses server-side marking.
5. Auth: leaked-password protection disabled; enable in dashboard if supported by plan. Admin MFA/AAL2 not established.
6. Privileged functions: review every exposed RPC and dependencies; revoke only unnecessary grants. No blanket revocation or policy additions. Keep explicit schema search paths and review account/identifier enumeration and throttling.
7. Student practice session migration is in repository, but public table not present in live catalog. Reconcile before applying.
8. Learner leaderboard is pseudonymised for peers, but stable identifiers and year-level cohort ranking require privacy review.

## Read-only regression
See scripts/security-catalog-e11.sql. Five catalog assertions plus one informational count. Run before and after any staging migration. Catalog results cannot establish cross-account isolation.

## Acceptance (isolated staging only)
Create synthetic student A/B, confirmed teacher A/B, guardian approved/pending/revoked, suspended identities, administrator with/without MFA; test using actual user JWTs, not service-role keys. Check:
- Anonymous denied private records and RPCs.
- Student A sees own records, not B; cannot self-promote via metadata or profile changes.
- Teacher A sees only authorized learners/classes, cannot create an accepted connection solely from identifier; student-initiated join/accepted request works; teacher B denied.
- Parent sees only approved child; pending/revoked/unrelated child denied; withdrawn/suspended adult denied.
- Explicit foreign-ID RPC calls cannot disclose relationship information.
- Suspended roles denied sensitive reads/writes; revoked links cease access.
- Non-admin denied admin data; admin requires trusted role and verified MFA.
- Direct access to keys/invites denied; homework scoring calculated from private keys; fabricated assignment marks rejected.
- Positive legitimate operations remain usable. Record expected/actual results, dates, cleanup and reviewer.

## Decision
No live permission changes or account tests performed; production database remains unchanged. E11 open. Critical access-control design must be tested in isolated staging before rollout, not treated as solved by catalog checks. No unrestricted child-account launch approval.

Advisor references:
- https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable
- https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy
- https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection

## E11.1 follow-up — 12 December 2026

New identifier-only teacher enrolment is now restricted at the database layer, migration 20261212113755. Both RPC definitions verified in live catalog; synthetic PostgreSQL assertions and all five post-change catalog checks passed. Existing relationships retained; historical provenance, actual JWT tests and all other E11 release gates remain open. See teacher-enrolment-e11-1.md. No launch approval.
