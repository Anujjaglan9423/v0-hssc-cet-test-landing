# Batch 1 keyword intent separation — 6 December 2026
Base: e87d78ee93a7a5599edb85fa62412b88aee5cc40. GSC query-page report: 8 Nov–4 Dec 2026, 1,384 rows, 154 exact query strings with more than one URL across the site. Multiple URLs alone are not proof of harmful cannibalization. No removal of indexed pages, no cross-canonical, no noindex or redirect. Google guidance: https://developers.google.com/search/docs/crawling-indexing/canonicalization and https://developers.google.com/search/docs/crawling-indexing/links-crawlable .

## Observed overlap
- Haryana CET Group C mock test: 293 page impressions, seven URLs, no clicks; /exams/hssc-cet 63 impressions position 16.60; /exams/haryana 66 position 52.42; / 62 position 33.29; /mock-test 57 position 80.21.
- Haryana CET Group D mock test: 216 page impressions, four URLs, no clicks. Homepage 55 position 12.05.
- HSSC Group D mock test free: 207 page impressions, five URLs. Homepage 102 impressions, two clicks, position 9.75.
- UKSSSC constable syllabus 2026: 673 page impressions; dedicated route 672, two clicks, position 8.49; UKSSSC syllabus hub one.
- Uttarakhand police constable syllabus 2026 pdf download: dedicated route 82 impressions, three clicks, position 6.45; hub eight impressions, one click, position 9.88.
- Haryana CET Group C syllabus: dedicated page 59 impressions position 29.61; Haryana syllabus hub 25 position 69.48.
- Brand query cettest is excluded from harmful-overlap diagnosis; multiple branded results are normal.
- Preserve /exams/uksssc existing free mock test intent (31 clicks position 3.36, 20 clicks position 2.96 for uksssc mock test variant in this period). Homepage ranking equity preserved.

## Preferred routes (editorial intent, not Google's selected canonical)
| Query family | Preferred route |
|---|---|
| Government exam preparation online | / |
| Haryana recruitment guide | /exams/haryana |
| Haryana CET comparison and preparation | /exams/hssc-cet |
| HSSC Group C/D/Police mock tests | /mock-test/haryana |
| All exam practice categories | /mock-test |
| UKSSSC mock test free (existing winning guide) | /exams/uksssc |
| Uttarakhand post-wise test catalog | /mock-test/uttarakhand |
| UKSSSC Police syllabus | /uksssc-police-constable-syllabus |
| UKSSSC VDO syllabus | /uksssc-vdo-syllabus |
| UKSSSC general syllabus directory | /uksssc-exam-syllabus |
| Group C syllabus | /haryana-cet-group-c-syllabus |
| Group D syllabus | /haryana-cet-group-d-syllabus |
| SSC CGL exam pattern | /exams/ssc-cgl |
| RRB NTPC CBT pattern | /exams/railway-rrb-ntpc |

Reviewed all 25 shared metadata entries for unique primary intent; targeted shared copy/link changes for 14 routes: /, /exams/uksssc, /exams/haryana, /exams/hssc-cet, /mock-test, /mock-test/haryana, /mock-test/uttarakhand, /haryana-cet-group-d-syllabus, /haryana-cet-group-c-syllabus, /haryana-police-constable-syllabus, /uksssc-exam-syllabus, /previous-year-papers, /exams/ssc, /exams/railway. HSSC CET H1/CTA now guide-oriented, CTA leads to actual Haryana test catalog; Haryana guide H1 and mock category H1/description aligned. No CSS, fact/answer changes or URL redirects. Existing primary query ownership preserved, including homepage and UKSSSC guide.

## Follow-up
The dedicated Haryana catalog has zero returned rows in this historical dataset; that is not proof of deindexing. Verify URL Inspection separately and monitor the same query groups after recrawl; compare page-level clicks, impressions, CTR and position, retaining current winning URLs until evidence supports any larger migration. Head Constable, Forester, Supervisor and demo/login URLs require separate availability and indexing checks; no changes outside Batch 1. No claim that every overlapping query is harmful or that ranks already improved. New preview enabled for 25 SSR and 75 synthetic crawler checks; full UI testing separate.
