# I09 membership and payment readiness — 13 December 2026

Existing accounts.html offers Acorn Free and describes Shine Plus and Shine Educator as proposed only. No price, trial, checkout or live subscription is authorised. The new validate-membership-readiness.js checks the membership section and terms in CI; it is a scoped static guard, not a full application security audit.

| Gate | Acceptance requirement | Status |
|---|---|---|
| I09.1 | Owner approves plan names, benefits and free baseline | Proposed |
| I09.2 | Public membership preview preserves existing free access and clearly disables purchases | Implemented; CI pending |
| I09.3 | Adult billing identity and verified beneficiary authorisation separate from account role | Design only |
| I09.4 | Approved AUD total recurring prices, tax, renewal and cancellation disclosures | Owner/legal review required |
| I09.5 | Hosted checkout, server-owned price lookup and fixed HTTPS redirects | Not deployed |
| I09.6 | Signed webhooks, replay protection, authoritative state reconciliation and atomic entitlements | Not deployed |
| I09.7 | Cancellation, failed renewal, refund, dispute and recovery tests | Sandbox pending |
| I09.8 | MFA, consent, account isolation, backups and support readiness | Open |
| I09.9 | Sandbox acceptance with synthetic adult accounts, no child information | Pending |
| I09.10 | Separate owner approval of live billing | Not approved |

Stripe remains a proposed provider; no account, products, secret keys, checkout or live charges created. Preserve existing learning records after cancellation; never confer guardian or teacher authority through purchase. Do not activate payment endpoints or change subscription entitlements until all applicable gates pass. Existing D01 and D02 plans remain the architectural baseline. No paid plan, tax rate or refund policy has been selected here.
