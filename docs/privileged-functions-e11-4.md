# E11.4 — Privileged database functions — 12 December 2026

Live catalog: 31 SECURITY DEFINER functions, 28 authenticated executable, 3 internal-only, 0 anonymous or PUBLIC executable. All owned by postgres. Search paths: 25 public, 5 empty, 1 pg_catalog. Neither anon nor authenticated can CREATE in public/extensions. Security advisor warnings about authenticated execution do not alone establish vulnerability. Default ACLs for postgres and supabase_admin in public explicitly grant anon/authenticated execution on newly created functions. Future migrations must explicitly revoke PUBLIC/anon and grant only required roles in the same transaction; global default ACL changes need separate review (could affect other schemas).

The allowlisted catalog SQL in scripts/security-rpc-catalog-e11-4.sql checks exact function signatures, authenticated execution, anonymous/PUBLIC execution and schema CREATE privileges. Executed against production: privileged_function_inventory=true; no_anonymous_or_public_execute=true; no_untrusted_schema_create=true. Review allowlist deliberately for any new RPC.

Phase A candidate: 3 functions only (create_guardian_invite, generate_student_skillup_id, handle_new_user). Empty search paths, explicit extensions.gen_random_bytes (live extension location verified), retain existing function bodies and signatures except name qualification, retain restricted internal grants. No new privileges. The former unqualified extension call is a potential runtime resolution defect; actual production code generation was not invoked. Existing 8-character invite format preserved; entropy, throttling, consent and revocation remain separate requirements. Synthetic PostgreSQL fixture tests signup trigger, malicious requested admin role fallback, ID generation, invite creation/replacement and grant restrictions. Not a full live Auth test.

Other 22 public-search-path functions require incremental review; E11.2 and E11.3 candidates handle overlapping helpers. Do not blindly alter all paths or revoke necessary policy helpers. Assignment score integrity, relationship provenance, identifier enumeration, default ACL changes and verified guardian/teacher status remain unresolved.

E11.2 run 48970464807 and E11.3 run 48970464850 both passed; their patches still not applied to production. E11.3 depends on E11.2. No production DDL or account changes this turn. Phase A candidate stays outside migration directory pending CI and review. Full staging unavailable. No launch approval.

## Follow-up
Isolated phase A workflow 48970774014 passed. No production change to those functions yet.

## E11.7 production enforcement — 12 December 2026
Migration 20261212120308 applied after isolated test 48970774014. Verified three strict search paths and preserved execution grants. Live total 31 privileged functions: 14 strict paths, 17 public paths. All three inventory checks passed. 28 authenticated executable functions remain; review remaining bodies/default grants without indiscriminate revocation.
