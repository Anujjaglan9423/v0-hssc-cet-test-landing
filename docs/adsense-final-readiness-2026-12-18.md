# AdSense readiness audit — 18 December 2026

## Confirmed production observations

- AdSense Sites shows **Needs attention — Low value content**; ads.txt **Authorized**. Review requests are throttled until 23 December 2026. No settings or review requests were changed.
- OpenSEO crawl [audit](https://app.openseo.so/p/6f8a6263-e503-4add-9d14-d7c53969a105/audit?auditId=65e82a5c-db61-4117-9545-230e29593065): 50 of 50 sampled URLs returned HTTP 200; no broken-page, duplicate-content or thin-content issues reported. Crawl stopped at the free-plan 50-page cap; this is not a full-site or Google policy approval verdict. 28 long titles, 3 long meta descriptions and 4 heading-level skips were reported as informational. Preserve current search intent/canonicals; do not mass rewrite ranking pages solely for length warnings.
- Google Search Console domain property: homepage, /exam-alerts, /mock-test/haryana, /blog, /study-materials-hub, /previous-year-papers were submitted and indexed, with matching Google-selected and user-declared canonicals and successful fetches. Inspection data reflects prior crawls; /exam-alerts last crawled 17 November. The canonical sitemap was last downloaded 17 December, no errors/warnings; www sitemap also has no errors/warnings.
- Live exam alert directory had 304 eligible notices including 107 UKSSSC. Verified a UKSSSC detail link stays onsite with separate official PDF link. The published source database had 306 Exam Alert rows, some filtered by source validation; source-only pages already use noindex. Six notices had hard-coded structured editorial review before this branch; 0 published alert rows had the exact manual review tag at inspection time.
- ads.txt matches the existing publisher ID. Existing code defaults ads off until production readiness is configured, permits manual ad placement on homepage only, and disables it on navigation, test, account, dashboard and notice routes. Auto Ads and consent settings still need operator verification before serving; no account settings changed.

## Branch changes

- Added source-specific structured summaries to two existing UKSSSC alert pages (no fabricated dates or requirements): Forest Guard / Special Tiger Guard age amendment and Accountant / Assistant Accountant written exam date. Where the first-party text did not clearly establish an exact issue date or later exam details, the summary explicitly points to the signed official notice.
- Sources: [04 December corrigendum](https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261204656404950.pdf), [original Advt 84](https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261117947374675.pdf), [Advt 79 exam-date notice](https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261203979874631.pdf), [earlier postponement](https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/10/202610182140488284.pdf).
- Added review-status filtering/counts and search by verified advertisement number and editorial summary, preserving All notices as default.
- Sitemap includes only alert details with verified source and structured details, matching the existing detail-page indexability rule; retains existing canonical routes, no artificial timestamps.
- Careers contribution page no longer falsely implies specific live employment terms or unsupported reach; users can still enquire.
- Policy references: [site readiness](https://support.google.com/adsense/answer/7299563), [replicated content](https://support.google.com/publisherpolicies/answer/11190248), [low-value inventory](https://support.google.com/publisherpolicies/answer/11112688). No automated extraction output is represented as manually verified merely by generating text.

## Question bank QA (read-only, no records changed)

- 40,091 questions; 574 null/blank explanations under the current blank-trim test.
- 692 same-test groups with identical normalized question text; 1,148 additional rows beyond the first per group. Same text does not prove duplicate learning value (choices may vary).
- 517 groups with same normalized stem AND identical ordered options, 553 additional rows; 516 groups consistent answer key, one group contradictory answer keys. The conflicting question is in Haryana Geography (Aravalli range passing through Haryana), with identical four options but saved choices B and D. Verify the original paper/authoritative source before correction. Different option ordering may explain the 120 text-only groups with differing answer letters.
- No deletions, regrading, question changes, auth or production database changes. Review correct-answer conflicts first, then backfill missing explanations, then deduplicate only using a migration preserving old attempts/results and question references.

## Verification and next steps

- Structured notice regression and ad policy/guest practice checks passed locally; overlay TypeScript typecheck passed. The overlay uses the existing local repository baseline plus exact updated main-file contents; await the Vercel branch build for full latest-main CI.
- Before merge: verify branch preview and sitemap for reviewed-only notices; maintain all notice links for students.
- Before re-review: manually read remaining notices in priority order; ensure only substantive curated content is indexed/advertised; confirm consent and Auto Ads settings with account owner. Do not request review before dashboard allows it. No promise of AdSense approval.
