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
