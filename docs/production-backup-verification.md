# Production backup and recovery verification
No production backup has been downloaded or verified by the assistant. Do not export learner data to GitHub, chat, or unsecured shared storage.
Owner steps:
1. In Supabase project ozulajyjcttnpesvrbbm, open Database → Backups; verify plan, most recent successful backup timestamp, coverage and retention. Record date and status only, not contents.
2. Decide an approved recovery point objective and recovery time objective. Suggested starting targets 24 hours and 8 hours; not measured or guaranteed.
3. Arrange encrypted independent backup in approved restricted storage, covering application data, Auth and schema/policies, and any storage objects if introduced. Confirm exclusions and retention with current Supabase documentation.
4. Restore only into a separately authorised isolated environment. Use synthetic test records first. Never overwrite production for a test. Check user roles, RLS, RPC grants, consent/withdrawal states, assignments/submissions and authentication; document achieved recovery time and data loss.
5. Review restoration access, encrypted key recovery, backup expiry and incident contact. Do not copy secrets or learner details into public issue trackers.
6. Keep cloud practice and unrestricted child signup disabled until required privacy and recovery gates are met.
Evidence: synthetic restore passed 49010139712; repository checkpoint backup/2026-12-13-pre-e14-e18; production SQL migration ledger exists but is not a backup.
