# Acorn & Shine publication checklist

## Automated checks

- Run `node scripts/validate-site.js`.
- Run `node scripts/validate-questions.js`.
- Run `node scripts/validate-course-tests.js`.
- Run `node scripts/browser-smoke.js` with the local HTTP server running.
- Confirm the GitHub `Acorn & Shine site checks` workflow passes on the publication commit.

## Human content sample

Before a major release, an Australian primary teacher or experienced educator should sample every year and subject. For each selected item, check:

- the wording, answer and explanation;
- the year-level difficulty and vocabulary load;
- whether distractors are plausible but clearly incorrect;
- Australian spelling, context and terminology;
- accessibility for learners who need more reading support;
- whether a harder item should be moved to the next year.

Record the page, year, question, decision and reviewer initials. A human sample complements automated checks; it does not need to repeat all generated questions.

## Device and trust review

- Open the home page, one lesson and one test on a current iPhone/iPad and Android phone/tablet.
- Confirm navigation, touch targets, scrolling, test completion and saved progress.
- Confirm Privacy, Terms, Parent and Support wording still matches the deployed services.
- If Acorn & Shine later adds analytics, accounts, advertising, uploads, a contact form or payments, review the privacy and terms pages before release.
- Seek qualified legal advice before institutional or commercial use when legal assurance is required.

## Account security and launch gates

- Run `node scripts/check-account-role.mjs`. Confirm real Master Admin login at `Master.html` and ordinary sign-in, including rejected non-admin, mismatched claims and inactive accounts.
- Test all four roles on real test accounts, with direct URL and API/RLS isolation, session expiry, sign-out and no wrong-role labels. Confirm account settings and avatar persistence.
- Verify the analytics migration and aggregate counts using controlled events. Homepage visits are per-tab-per-day estimates, not unique people; country of study is not visitor geolocation.
- Verify MFA for admins and server-side access enforcement before public launch. Review all exposed database functions, policy grants, account recovery and rate limits. No service credentials in the browser.
- Review child data privacy, guardian consent/linkage, retention/deletion, protected uploads, and terms with the owner. Review third-party providers and policies before enabling paid features.
- Payments remain disabled until the owner selects provider, pricing, renewal/refund terms and verifies adult checkout, webhook signatures, replay protection, refunds, subscription entitlements and receipts in sandbox.
- Record production smoke tests, backup/restore and rollback evidence. Do not treat simulated tests or commits as verified production completion.
