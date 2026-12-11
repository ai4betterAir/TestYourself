# Error monitoring and incident response

Initial changes: missing-page recovery uses absolute custom-domain links; shared navigation sign-out checks errors, prevents duplicate clicks and warns on failure. No external monitoring or automated alerts enabled.

Before deployment of monitoring: allowlist coarse event codes and public route categories only; never collect raw URLs, query strings, fragments, tokens, names, email, answers, drafts, stack traces or session replay by default. Review consent, provider processing, access controls, retention and deletion. Rate-limit and authenticate ingestion as appropriate. Test offline, expired sessions, failed requests, storage failures and recovery without deleting learner records.

Manual triage: critical access/privacy or data-loss incident — restrict affected feature and investigate immediately; high — authentication or learning failure; medium — broken links or layout; low — cosmetic. Record reproducible steps without personal information, owner, status, fix and regression evidence. Use private support mailbox; no public child data. Automated alerting and response coverage remain unconfigured.
