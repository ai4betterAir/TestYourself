# Production launch readiness — 11 December 2026

Decision: unrestricted child-account launch not approved by this source review. Existing public website remains unchanged. 72 root HTML pages observed; privacy, terms, support, parental declaration and manifest present. Presence does not establish compliance or functionality. No live browser, security penetration, authenticated or payment tests performed.

| Gate | Priority | Acceptance evidence |
|---|---|---|
| L01 HTTPS | Critical | Valid certificate and HTTP redirect on custom domain |
| L02 Child privacy and consent | Critical | Verified parental consent, operator identity, privacy/legal review and tested withdrawal/deletion |
| L03 Access control | Critical | Cross-role and cross-account isolation tests, remaining RPC review, admin MFA, remove insecure production local-auth fallback |
| L04 Authentication | High | Signup, email confirmation, recovery, logout, session expiry and role routing tested |
| L05 Learning integrity | High | Server-side score validation, question accuracy, curriculum mapping, assignment atomicity and sync tests |
| L06 Mobile and accessibility | High | Device/browser tests, keyboard and screen reader checks, PWA icons and install validation |
| L07 Infrastructure security | High | Security headers, dependency review, rate limits and secure configuration |
| L08 Recovery | High | Backup policy and successful isolated restore drill |
| L09 Support and monitoring | High | Monitored support mailbox, incident process, privacy-safe error monitoring |
| L10 Performance and SEO | Medium | Live performance measurements, canonical/sitemap checks, private route noindex review |
| L11 Payments | Deferred | No paid launch until pricing, consent, payment security, refunds and legal review complete |
| L12 AI/offline/native apps | Deferred | Separate safety and readiness gates; not required for initial release |

Existing educational-quality-register.md and phase-9-readiness-register.md remain open. Earlier phase security and privacy tasks remain applicable. Source inspection is not a release approval. Record owner, evidence, date and approval for each gate before unrestricted launch.


## I10 / R01 readiness update — 13 December 2026 (Sydney)

Release baseline: I04 merged at c1139f411bff1734a9fad7f6ffcffc9098144642; I07 monitoring and site deployment at ff1e60a2fe8b03880143bf98d42aa1ae8e26cd85 passed (49101910100, 49101910085, 49101908798). I08 PR #43 corrected the 320px overflow: cross-engine run 49103115267 and public regression 49103115287 passed at 11e862a86f45b7d29e9fc5ed4d965ace57e37b48. Full site run 49103115272 pending at this checkpoint. I09 PR #44 membership-specific check and public regression 49102983888 passed; full site run 49102983484 pending. Neither PR merged at this checkpoint.

| ID | Remaining acceptance work | Status |
|---|---|---|
| R01 | I08/I09 final CI, merge and deployment verification | Partial; targeted tests passed |
| R02 | Owner MFA enrollment, recovery test and server-side enforcement | Pending |
| R03 | Verify independent source/data backups, retention and isolated recovery | Pending |
| R04 | Actual Auth confirmation and recovery mail, expiry and reuse | Pending |
| R05 | Live signed-token cross-account and cross-role isolation | Pending; catalog checks passed |
| R06 | Approved parental authority, consent, withdrawal and retention procedures | Pending; private SQL candidate staged |
| R07 | Physical mobile/tablet, keyboard and assistive-technology acceptance | Pending; emulated tests passed |
| R08 | Independent educational answer review, difficulty and syllabus mapping | Pending; structural and targeted tests passed |
| R09 | Cloud practice privacy gates and isolated sync acceptance | Deferred |
| R10 | Adult billing, approved pricing, sandbox and separate live approval | Deferred |

Public free guest learning remains operational. No unrestricted child-account or commercial launch approval. Synthetic/browser results are not actual hosted Auth, physical-device or production restoration evidence. Do not record passwords, tokens, learner identities or raw consent evidence in this register. No production database settings, account permissions or billing changes.

## Consolidated R06–R10 handover — 13 December 2026
Combined I08/I09 Pages deployment 49105628093 passed at 046c46fa0c50bb8aa770935eebd6c2706aada8b9. I08 main cross-engine check 49105614287 passed. R04 PR #45 validation pending at inspection. R05 repeated live catalog assertions passed: 13 RLS tables, 11 restrictive guards, 34 definer functions denied to anon; 0/1 verified administrator TOTP, cloud practice table absent.

| Stage | Developer disposition | Release blocker |
|---|---|---|
| R06 | Existing private operator consent candidate and withdrawal design retained | Verified adult authority, approved policy/retention, MFA and recovery; no production activation |
| R07 | Responsive regression deployed, 320px correction passed | Physical devices and assistive technology cannot be certified by emulation |
| R08 | Updated educational register and repeated Science prompt reporting | Independent educator and outcome mapping review |
| R09 | Retain browser-only practice and existing isolated cloud candidate | No new child data collection; consent, retention and real account isolation acceptance |
| R10 | Retain deployed payment-disabled membership validation | Approved pricing, provider setup, sandbox acceptance and separate live approval |

Owner-dependent and external gates intentionally deferred, not marked passed. Existing free guest learning remains available. No new accounts, production SQL changes, cloud activation, payment provider changes or charges. See existing pilot-operator-checklist, i08-device-acceptance, educational-quality-register, cloud-practice-release-plan and i09-payment-acceptance for detailed evidence requirements.
