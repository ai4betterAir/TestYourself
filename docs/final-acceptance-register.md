# Final acceptance register — 11 December 2026

Decision: unrestricted child-account launch not approved. Read-only database checks: 13/13 public tables RLS enabled; 0 public-schema SECURITY DEFINER functions executable by anon, 28 executable by authenticated. Advisor categories include RLS without policy, authenticated privileged functions, leaked password protection. These are not penetration tests.

Auth module now fails closed when Supabase unavailable; removed local password hashing and browser account registration/sign-in paths. Existing local records not deleted; legacy dashboard/site-shell/local profile paths and cached old scripts still require review. Cloud sign-in/signup source retained. No runtime verification.

Critical gates: HTTPS redirect/certificate; verified parental consent and operator/legal review; cross-account and role isolation; legacy local session removal and admin MFA. High gates: signup/recovery/session tests, individual privileged RPC review, password protection, headers and pinned dependencies, backup restore, missing cloud practice table/RPC, server-side score integrity, atomic selected-student assignments, mobile/accessibility and educational validation. Support mailbox and analytics require authenticated testing. Payments and AI remain disabled/deferred.

Acceptance tests with synthetic accounts in isolated environment: student A cannot read B; parent only approved child; teacher only owned classes; non-admin denied admin endpoints; anonymous denied private records; expired/revoked links denied; recovery token required; logout failure visible; practice reload and conflict preserve records; assignment score tampering rejected; all K–6 routes and assessment modes tested; keyboard and mobile tests; restore drill. Record actual result, evidence, date and reviewer for each. No production data mutation or live browser testing performed. See production-launch-register.md, educational-quality-register.md and phase-9-readiness-register.md.

## E18 update — 13 December 2026
See [E18 release gate register](release-gates-e18.md) and [E14–E18 development report](release-readiness-e14-e18.md). Prior records above are historical. E13 and E12 combined workflows passed. No unrestricted launch approval; existing accounts and guest learning retained.

E14/E15 migration 20261212182957 deployed after synthetic and preflight checks; live inventory 31 privileged functions, 27 authenticated executable, 0 anon/PUBLIC; 13/13 RLS and 33 policies. E16 synthetic restore passed; E17 84 cross-engine scenarios passed. Production backup and full real-account acceptance remain open.
