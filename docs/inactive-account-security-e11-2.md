# E11.2 — Suspended and inactive accounts — 12 December 2026

Live production catalog review: 11 public tables have permissive authenticated policies, no restrictive policies yet. Two private tables (guardian_invites and family_homework_keys) remain deny-by-default. No storage buckets found. Existing current_role uses current active profile, trusted admin app metadata and confirmed nonanonymous teacher email. Three directly executable SECURITY DEFINER ownership/relationship helpers do not check the caller's active role: is_class_teacher, teacher_owns_assignment, is_guardian_of. Most other privileged functions already check current_role, the legacy enrolment RPC delegates to the hardened function, and get_student_leaderboard checks active student profile and year. No live learner records read.

Candidate: add a restrictive FOR ALL policy for authenticated to each of the 11 tables (USING and WITH CHECK), requiring non-null current_role. This intersects existing permissions and does not grant new access. Reuse current_role as the trusted server-side check to avoid recursive profile RLS. Add role checks to the three existing helpers; retain signatures and grants; set empty search_path. No new policy on the two private tables. No account status updates, deletion, permission broadening or auth token changes.

The isolated PostgreSQL fixture models the current role helper and the three relationship functions plus representative permissive owner policies. It tests four valid roles, pending/invalid identities, old session subjects after suspension, missing profiles, reactivation, direct helper calls, and representative CRUD. It is not the complete production schema or a real Supabase JWT/REST test.

Important effects: a suspended account will be denied fresh protected database requests even with an existing JWT subject; cached data already delivered to a browser is not erased and Auth sign-in/token refresh is not revoked by RLS. A teacher without confirmed email or admin without trusted role metadata also loses protected access by design. This does not solve guardian proof, historical relationships or MFA. Other authorized users' access to historical records is unchanged.

Deployment gate: isolated tests must pass, check production schema and helper fingerprints; review impact, apply transaction only if approved, verify policies and catalog checks. Full staging and real-account authorization regression remain required. No production changes yet.

## Test follow-up
Initial CI 48969996115 failed on PL/pgSQL IF/CASE assertion syntax; candidate DDL loaded before that failure. Parenthesised CASE in the assertion; rerun pending. No E11.2 production changes.

## E11.7 production enforcement — 12 December 2026
Isolated test 48970464807 and integrated test 48971645943 passed. Migration 20261212120224 applied with original helper fingerprints and policy-count preflight. Verified 11 restrictive ALL policies with USING and WITH CHECK, 33 total public policies, and all three helper role checks. No account status or learner row modified. Real JWT/REST testing remains outstanding.
