# E10 — Authentication and recovery — 12 December 2026

Verified preceding milestones: E08 run 48967325927 passed all checks; desktop accessibility findings empty for the limited audit. E09 run 48967705802 and deployment 48967704642 passed.

Source improvements:
- Five authentication forms default disabled, use POST rather than GET and install an independent submit guard before SDK modules run. Modules enable submission only when configured and ready. This specifically addresses the admin form's named credential fields.
- Allowlisted same-site post-login routes; removes demo/preview and redirect-control query parameters. Requires a real user and session on successful password login.
- Generic signup response for duplicate/obfuscated existing identities. Does not claim server-side enumeration protection.
- Recovery enabled only after PASSWORD_RECOVERY; tracks recovered user's ID, rejects switched or signed-out sessions, verifies user before update, signs out locally after success and returns to sign-in. Removed redundant account shell from reset page to avoid a competing callback client.
- Admin failure after successful authentication attempts local sign-out; explicit warning if it cannot be confirmed. Existing app_metadata and active admin profile checks preserved.
- Added isolated Playwright auth tests intercepting the client module and blocking external traffic; pure guard assertions and form interaction scenarios. No live emails, passwords, accounts or data created. Existing browser tests retained.

Evidence pending: new workflow results; test real email confirmation and recovery callbacks (including expired/reused links) in isolated staging; confirm dashboard URL allowlist, SMTP/template delivery, provider session policy, token revocation, rate limits, admin MFA and independent consent/adult verification. No Supabase configuration/database changes. E10 is open; simulated tests are not end-to-end provider verification. No unrestricted child-account launch approval.

References: https://supabase.com/docs/reference/javascript/auth-resetpasswordforemail ; https://supabase.com/docs/reference/javascript/auth-onauthstatechange ; https://supabase.com/docs/guides/auth/redirect-urls .
