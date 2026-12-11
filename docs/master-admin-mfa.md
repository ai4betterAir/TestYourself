# Master Admin MFA rollout

11 December 2026: aggregate database query confirms one active trusted administrator and zero administrators with verified TOTP factors. No factor secrets queried. Do not enforce AAL2 before enrollment and recovery testing.

Prerequisite: verify HTTPS redirect and certificate; do not enter credentials or enrollment secrets over HTTP. Implement enrollment on an authenticated administrator-only page with fresh password verification, trusted app_metadata and active profile checks. Use Supabase mfa.enroll({factorType:'totp'}), challenge and verify. Display QR locally, never log or persist secret. Verify AAL2 and test sign-out and repeat sign-in. Support factor selection and recovery through verified project ownership. Do not automatically remove existing factors.

After owner enrollment and successful recovery test, enforce AAL2 at database authorization boundaries (including current_role admin branch and independently privileged RPCs), and check dashboard and all login entry points. Test direct API denial at AAL1 and access at AAL2; do not rely on UI gates. Preserve non-admin roles. No production enforcement, factor enrollment or account changes performed in this step.

Reference: https://supabase.com/docs/guides/auth/auth-mfa/totp
