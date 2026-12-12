# E08 — Accessibility and consistency — 12 December 2026

## Verified baseline (E07)
Commit a18dd7fed6745cccc56b3363f61b46734f04cb3a, workflow 48963510429, succeeded: all six validation stages, including Chromium desktop and three responsive sizes. Deployment 48963509611 succeeded. Source validation reported 288 non-blocking warnings: 51 shared-shell, 27 description, 11 favicon, 48 Apple touch icon, 47 manifest, 52 social image, 52 Twitter card. These are not an accessibility conformance score.

## E08 source changes
- Shared accessibility core loaded via existing site-shell and mobile navigation; explicit entrypoints for standalone main-content pages.
- Main landmark focus target and skip link, existing skip links retained, keyboard focus styling, reduced-motion support and main navigation label.
- Vocabulary Years 3–6 legacy header replaced with existing Acorn & Shine logo; scoped responsive sizing and stronger text colours.
- Selective Writing workshop: topic label association, draft accessible name and feedback live region.
- Browser smoke now checks skip-link focus on 13 representative routes; audits visible main landmark, H1, missing image alt and unnamed form controls across desktop routes. Findings are logged for review, not a claim of conformance. Existing E07 checks remain.
- Validator accepts actual accessibility entrypoints; four known redirect-only pages are excluded from that warning only. Metadata warnings retained for E09.

## Acceptance and limitations
New workflow must pass; inspect audit output and resolve meaningful remaining findings, test dynamic and authenticated states, verify colour contrast, keyboard order, visible focus and real screen-reader/device behaviour. No automated or manual WCAG conformance certification. No database, permission, account policy, educational data or public-launch approval changes. No external audit service added. E08 remains open until evidence is reviewed.

## First E08 verification — 12 December 2026
Commit 7e69abe6905cea5136e9e51a097a1737c51d2b6a: GitHub Actions run 48964515962 passed all six stages, including 86 root-level desktop pages and three responsive viewport sizes, plus 13 skip-link tests. Deployment 48964514497 succeeded. Non-blocking warnings fell from 288 to 238; 237 relate to metadata and one to early-topic.html. The desktop accessibility report identified only early-topic.html's missing main landmark on the no-parameter fallback; no missing alt attributes or unlabelled visible form controls were reported by this limited audit. This does not establish quality of alternative text, accuracy of ARIA, colour contrast or WCAG compliance.

Follow-up: wrap only the lesson fallback in a main landmark; valid lessons already generate their own main landmark. Load the shared accessibility core on both paths; add keyboard skip tests for fallback and a valid Year 2 Maths lesson. Retest pending. Keep real-device, assistive-technology and authenticated-state testing open.
