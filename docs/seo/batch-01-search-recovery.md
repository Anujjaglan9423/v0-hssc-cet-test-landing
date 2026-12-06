# CET TEST Batch 1 search recovery — 2026-12-06

Scope: 25 existing sitemap URLs, branch google-search-rank-update. No changes to main.

GSC baseline (Nov 6–Dec 3): 525 clicks, 34,408 impressions, 1.53% CTR, 14.14 avg position. Nov 20–26 vs Nov 27–Dec 3: 154 vs 78 clicks; 10,284 vs 6,570 impressions; position 13.76 vs 22.61. Causation not established. Protect UKSSSC's existing rankings; separate guide vs practice intent, prioritize district and police syllabus answers.

## Search-result examples (qualitative, not verified competitor rank positions or keyword volumes)
- https://www.adda247.com/uttarakhand-police-constable/mock-test — free practice, subject mocks, Hindi/English.
- https://testbook.com/haryana-cet-group-d/test-series — HSSC Group D mock test, free test series.
- https://www.adda247.com/haryana-cet-group-c/mock-test — Group C exam-specific tests.
- https://testbook.com/online-test-series — SSC CGL Tier I/II and RRB NTPC CBT 1/2.
- https://www.haryana.com/blog/haryana-gk-facts-hssc-cet — state-specific facts and district data.
- https://hrgk.in/haryana-gk-general-introduction-notes-pdf/ — Hindi notes and tables.

Keyword assignments below combine actual GSC queries and proposed search intents; not all are observed GSC queries. Questions are editorial answer targets, not verified live People Also Ask listings.

| URL | Primary intent | Title |
|---|---|---|
| / | government exam preparation online | Haryana CET, UKSSSC, SSC & RRB Exam Preparation |
| /exams/uksssc | uksssc mock test free | UKSSSC Mock Test & Uttarakhand Exam Preparation |
| /haryana-gk | haryana gk 2026 | Haryana GK Notes: History, Geography & Districts |
| /haryana-gk/district-profile | haryana ke jile 2026 | Haryana Districts: 23 Districts, Area & Population |
| /uksssc-police-constable-syllabus | uksssc constable syllabus 2026 | UKSSSC Police Constable Syllabus & Exam Pattern |
| /haryana-gk/national-parks | national parks in haryana | National Parks in Haryana: Sultanpur & Kalesar |
| /exams/haryana | haryana government exam preparation | Haryana Government Exams: HSSC CET & Police |
| /uksssc-vdo-syllabus | uksssc vdo syllabus | UKSSSC VDO Syllabus & Village Development Officer |
| /haryana-gk/formation-of-haryana | haryana formation date | Formation of Haryana: 1 November 1966 & History |
| /exams/hssc-cet | hssc cet mock test | HSSC CET Preparation: Group C & Group D Mock Tests |
| /haryana-gk/forest-resources | forest resources of haryana | Haryana Forest Resources: Forests & Conservation |
| /haryana-gk/soil-resources | haryana soil types | Soil Types in Haryana: Alluvial, Sandy & Saline Soils |
| /haryana-gk/industries | haryana industries and industrial centres | Industries in Haryana: Industrial Centres & Economy |
| /mock-test | free online government exam mock test | Free Online Mock Tests for Government Exams |
| /mock-test/haryana | haryana group d mock test free | Haryana Mock Tests by Exam: CET Group C, Group D |
| /mock-test/uttarakhand | uttarakhand mock test | Uttarakhand Mock Tests by Exam: UKSSSC Practice |
| /haryana-cet-group-d-syllabus | haryana cet group d syllabus | Haryana CET Group D Syllabus & Exam Pattern |
| /haryana-cet-group-c-syllabus | haryana cet group c syllabus | Haryana CET Group C Syllabus & Subject-wise Guide |
| /haryana-police-constable-syllabus | haryana police constable syllabus | Haryana Police Constable Syllabus & Selection Process |
| /uksssc-exam-syllabus | uksssc syllabus | UKSSSC Exam Syllabus: Post-wise Uttarakhand Guides |
| /previous-year-papers | hssc uksssc previous year question papers pdf | HSSC & UKSSSC Previous Year Question Papers PDF |
| /exams/ssc | ssc exam preparation | SSC Exam Preparation: CGL, CHSL, MTS & GD |
| /exams/railway | railway rrb exam preparation | Railway RRB Exam Preparation: NTPC, Group D & ALP |
| /exams/ssc-cgl | ssc cgl exam pattern | SSC CGL Exam Guide: Syllabus, Tiers & Practice |
| /exams/railway-rrb-ntpc | rrb ntpc cbt 1 cbt 2 preparation | RRB NTPC Exam Guide: CBT 1, CBT 2 & Practice |

## Implementation scope and verification
- Dedicated metadata plus bilingual reader guidance, official references where relevant, and context-specific links. Preserve existing design and data access; do not add unsupported test counts, fake author credentials, artificial FAQ schema or meta keyword tags.
- Google AI search guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://developers.google.com/search/docs/fundamentals/creating-helpful-content .
- Follow-up gates: confirm all answer modules render in the intended route, full factual audit (including pre-existing content and legacy JSON-LD), Search Console query-to-page cannibalization review, live PAA and competitor SERP positions, production-safe preview build, TypeScript/lint, mobile/accessibility and Core Web Vitals, AdSense review. Do not mark the full 25-page project complete until those gates are verified.
