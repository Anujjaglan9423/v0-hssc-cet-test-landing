# Exam alert editorial quality — 23 December 2026

Baseline: the public listing reported 304 published notices, 10 with reviewed
details and 294 pending. The current production deployment was READY at main
commit 020db15a0b60cbcb8529006cf4f0a65a3e99f597. No publication, database,
Auth, AdSense, cron or Vercel setting was changed during this audit.

## New source-specific editorial summaries

- Group 25 final result, Advertisement 08/2024: [official HSSC PDF](https://hssc.gov.in/file/ac1f23cd-9fda-137e-81a1-6827b6770011/result). Pages 1–3 establish scope, post-specific cutoffs, changed allocations and the signed date (23 October 2026); annexures A and B describe last-selected DOBs and marks. No individual candidates' records reproduced.
- Forest Ranger / Deputy Ranger result: [official HSSC PDF](https://hssc.gov.in/file/ac1f23cd-9fda-137e-81a1-64139825000e/result). Page 1 establishes categories, cutoffs and no allocations for the listed Deputy Ranger categories; page 2 establishes changed allocations, qualifications and signed date (22 October 2026). No individual candidates' records reproduced.

The source URLs match existing public detail pages exactly. Other notices,
including unreadable/unavailable source PDFs, remain pending instead of guessing.
If the inventory remains unchanged, the branch should yield 12 reviewed and
292 pending. This is a projected count, not a new live measurement.

## Quality gate

A structured AI draft can still be parsed, but cannot be approved for publication
or indexed if any required field is an extraction placeholder or if three or
more required fields repeat identical filler. Replace generic gaps with
notice-specific, source-checked explanations of what an update does or does not
announce. Leave inapplicable optional fields absent. This is a structural check,
not independent factual verification: retain manual source review.

Existing published but incomplete alerts remain listed with their original
detail URL, source link (when allowlisted), public pending label and noindex/follow.
They are omitted from the sitemap. Reviewed curated entries and fully reviewed
editor-entered entries remain indexable. No source data or routes removed.
No change to automated discovery, extraction scheduling or model settings; no
paid model calls made.

## Verification

- Focused details, extraction and AdSense-content checks.
- Local application build and TypeScript check.
- Local PostgREST fixtures validate reviewed and pending routes, canonical links,
  robots directives, sitemap inclusion/exclusion, role-separated routes, and
  rejection of incomplete publication requests without a database write.
- Production and deployment require separate approval. The remaining pending
  notices need source-specific review; noindex is not an AdSense approval guarantee.
