# CET TEST SEO audit ledger — 6 December 2026

This is an internal working checklist, not a public page or a claim of completed audit. Update after each batch. Scope: chatgpt-updates only. No manual deployment, production merge, fake facts, or private-page indexing.

## Inventory baseline
- Catalog: 160 entries.
- Reconstructed sitemap candidates: 144 (includes catalog blog slugs as a proxy for staticBlogs; reconcile against live sitemap and actual blog data).
- Union of catalog and reconstructed sitemap: 183 candidate paths. Not a confirmed total public/indexable URL count.
- Topic slugs: 54; UK current-affairs chapters: 11.
- Need repository tree/dynamic route inventory, live sitemap HTTP/canonical/indexability validation and intentionally excluded/private route checks. Older month routes are intentionally hidden per user; verify their actual state before changing anything.
- No route is fully validated in this ledger yet. Source changes do not equal rendered validation.

## Current batch evidence
- Haryana GK hub: independent 33-chapter guide visible in page source; remove misleading complete official syllabus language.
- District profiles and geography: actual bilingual pages contain district statistics with Census 2011 caveats and physical divisions respectively; improve generic titles/descriptions. Government district listing and Hansi count require reconciliation before altering figures. Official sources: https://www.haryana.gov.in/districts/ and https://www.haryana.gov.in/geography/. Geography competitors: https://www.haryana.com/geography/physiographic-divisions and https://myupsc.in/haryana-gk/physiography-of-haryana-geographical-divisions-of-haryana/. GK hub competitor: https://www.haryana.com/blog/haryana-gk-competitive-exams-guide.
- UKSSSC guide and HSSC CET guide: separate exam guidance from transactional mock-test hubs; link existing category URLs. Competitors: https://shishya.in/exams/UK_UKSSSC, https://studybddy.com/exams/uksssc-exams?syllabus=77, https://testbook.com/haryana-cet-group-c/syllabus-exam-pattern and https://aspirantdesk.com/syllabus/hssc-cet/. Full fact and schema review pending.
- Google guidance: https://developers.google.com/search/docs/appearance/title-link and https://developers.google.com/search/docs/fundamentals/ai-optimization-guide.
- Latest prior successful preview: 381538b09da25e21afb8728e27de63a6870c0a33. Batch commits: aa740a45cdea09391a9955e12ee90122176a99a2, 892003291f631606588cdf4fdcf175d20a4c6cb2, ac2970ecc488c56b377e7efc0b1bf960dcfd2bc5, a62d45581c639860c59f3419e650a730f6d19735, b57f826ee08593df07da3518390491eecb63b331. New build/render checks pending.
- Next batch: select NEW routes across categories rather than repeat Police Constable; defer its unresolved official PDF facts, continue other routes. Complete individual competitor research, Hindi/English query mapping, source fact checking, schema and render tests.

## Candidate route checklist

| Route | Sitemap source | Status | Proposed primary intent | Source file (where reviewed) |
|---|---|---|---|---|
| `/` | Source candidate | Prior source corrections | Government exam preparation | app/page.tsx |
| `/about` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog` | Source candidate | Shared article template corrected; hub pending | Government exam preparation blog | app/blog/[slug]/page.tsx (article template only) |
| `/blog/current-affairs-preparation-for-state-exams` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/exam-day-strategy-and-time-management` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/government-exam-preparation-guide-for-aspirants` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/haryana-cet-complete-preparation-guide` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/haryana-cet-vs-uksssc-study-plan` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/how-to-make-effective-study-notes` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/how-to-read-exam-syllabus-and-notification` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/mock-test-analysis-and-final-revision-plan` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/reasoning-and-quantitative-aptitude-strategy` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/blog/uksssc-exam-preparation-guide` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/contact` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/abraham-accords` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/adi-shankaracharya` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/artemis-ii` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/awards-honours-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/biodiversity-project` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/brics-summit-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/capf-act-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/coal-gasification` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/commonwealth-games-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/constitution-131st-amendment` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/defence` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/ebola-outbreak-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/fcra-amendment-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/g7-summit-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/ganga-expressway` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/important-days-themes-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/indexes-rankings-reports-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/india-japan-summit` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/india-ndc-2035` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/india-nz-fta` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/india-uae-agreements` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/india-unsc-2028` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/ircc-india` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/isp-index` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/kishau-dam` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/national-honour-amendment-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/national-international-current-affairs-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/nato-withdrawal` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/ncrb-2024` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/nepal-flash-flood-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/nfhs-6` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/one-liner-current-affairs-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/padma-awards-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/persons-in-news-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/posh-act` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/project-ganga` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/public-exams-amendment-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/ramsar-sites-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/relos` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/sarnath-unesco` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/scheme-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/science-technology` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/sco-summit-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/sd-report-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/seat-mission` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/semiconductor-roadmap` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/somnath-amrut-parv` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/sports` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/srs-2024` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/super-el-nino` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/tribunals-reforms-bill-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/uae-exit-opec` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/unpaid-domestic-labour` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/by-topic/vb-ram-g` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/december-2025` | Not in reconstructed sitemap | Intentional exclusion candidate; confirm noindex/navigation | Pending | Pending source lookup |
| `/current-affairs/february-2026` | Not in reconstructed sitemap | Intentional exclusion candidate; confirm noindex/navigation | Pending | Pending source lookup |
| `/current-affairs/january-2026` | Not in reconstructed sitemap | Intentional exclusion candidate; confirm noindex/navigation | Pending | Pending source lookup |
| `/current-affairs/march-2026` | Not in reconstructed sitemap | Intentional exclusion candidate; confirm noindex/navigation | Pending | Pending source lookup |
| `/current-affairs/november-2025` | Not in reconstructed sitemap | Intentional exclusion candidate; confirm noindex/navigation | Pending | Pending source lookup |
| `/current-affairs/october-2025` | Not in reconstructed sitemap | Intentional exclusion candidate; confirm noindex/navigation | Pending | Pending source lookup |
| `/current-affairs/september-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/september-2026/arrest-rights-article-22` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/article-142-supreme-court` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/bamboo-economy` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/brics-reform-roadmap` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/census-2027-privacy` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/ddu-gky-2` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/dedicated-freight-corridors` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/deep-sea-mining` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/disability-support` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/e-shram-five-years` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/electric-mobility-index-2025` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/fintech-india-2026` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/gorkhaland-issue` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/hindi-diwas` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/india-sri-lanka-defence` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/montreal-protocol-ozone` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/namami-gange` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/national-space-day` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/pm-kisan-maandhan` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/pm-matsya-sampada` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/pm-shri-schools` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/pm-vishwakarma-three-years` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/prelims-important-days` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/rare-earth-magnets` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/rashtriya-poshan-maah` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/sco-summit-2026` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/semicon-india-2026` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/unep-limiting-overshoot` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/uniform-civil-code` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/vibrant-villages` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/vivekananda-chicago` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/women-farmers-recognition` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/september-2026/world-rhino-day` | Not in reconstructed sitemap | Catalog only; reconcile route/indexability | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/april` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/august` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/february` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/january` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/july` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/june` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/march` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/may` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/october` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/revision` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/current-affairs/uttarakhand-current-affairs-2026/september` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/editorial-policy` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exam-alerts` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exams` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exams/haryana` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exams/hssc-cet` | Source candidate | Metadata, H1, category links corrected this batch | HSSC CET Group C D exam guide / हरियाणा CET तैयारी | app/exams/hssc-cet/page.tsx |
| `/exams/railway` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exams/railway-rrb-ntpc` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exams/ssc` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exams/ssc-cgl` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/exams/uksssc` | Source candidate | Metadata, H1, category links corrected this batch | UKSSSC UKPSC exam resources / उत्तराखंड परीक्षा तैयारी | app/exams/uksssc/page.tsx |
| `/haryana-cet-group-c-syllabus` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-cet-group-d-syllabus` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-exam-syllabus` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk` | Source candidate | Metadata corrected this batch | Haryana GK study material / हरियाणा सामान्य ज्ञान | app/haryana-gk/layout.tsx |
| `/haryana-gk/administration` | Source candidate | Source corrections committed; full fact/schema/render audit pending | Haryana administrative structure GK / हरियाणा की प्रशासनिक संरचना | app/haryana-gk/administration/layout.tsx and page.tsx |
| `/haryana-gk/agriculture` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/ancient-history` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/archaeological-sites` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/art-crafts` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/climate` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/cultural-heritage` | Source candidate | Source corrections committed; full fact/schema/render audit pending | Haryana traditional dress and culture GK / हरियाणा की वेशभूषा और सांस्कृतिक विरासत | app/haryana-gk/cultural-heritage/layout.tsx and page.tsx |
| `/haryana-gk/demographics` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/district-profile` | Source candidate | Metadata corrected this batch | Haryana district-wise GK / हरियाणा के जिले | app/haryana-gk/district-profile/layout.tsx |
| `/haryana-gk/drainage-system` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/education-health` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/fairs-festivals` | Source candidate | Source corrections committed; full fact/schema/render audit pending | Haryana fairs and festivals GK / हरियाणा के मेले और त्योहार | app/haryana-gk/fairs-festivals/layout.tsx and page.tsx |
| `/haryana-gk/famous-personalities` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/forest-resources` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/formation-of-haryana` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/geographical-structure` | Source candidate | Metadata corrected this batch | Haryana geography GK / हरियाणा का भूगोल | app/haryana-gk/geographical-structure/layout.tsx |
| `/haryana-gk/haryana-basic-info` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/industries` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/irrigation` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/judiciary` | Source candidate | Source corrections committed; full fact/schema/render audit pending | Haryana judiciary GK / हरियाणा की न्यायपालिका | app/haryana-gk/judiciary/layout.tsx and page.tsx |
| `/haryana-gk/languages-literature` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/medieval-history` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/minerals-energy` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/modern-history` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/music-dance` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/national-parks` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/panchayati-raj` | Source candidate | Source corrections committed; full fact/schema/render audit pending | Panchayati Raj in Haryana / हरियाणा में पंचायती राज | app/haryana-gk/panchayati-raj/layout.tsx and page.tsx |
| `/haryana-gk/soil-resources` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/sports-awards` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/tourism` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/transport` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-gk/welfare-schemes` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/haryana-police-constable-syllabus` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/mock-test` | Source candidate | Prior shared layout correction | Free online mock tests | app/mock-test/layout.tsx |
| `/mock-test/bank` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/mock-test/haryana` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/mock-test/railway` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/mock-test/ssc` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/mock-test/uttarakhand` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/previous-year-papers` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/privacy-policy` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/study-materials-hub` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/study-materials-hub/asian-games-2026` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/syllabus` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/terms-of-service` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/uksssc-exam-syllabus` | Source candidate | Discovered; not audited | Pending | Pending source lookup |
| `/uksssc-police-constable-syllabus` | Source candidate | Metadata corrected; factual content deferred | UKSSSC Police Constable syllabus | app/uksssc-police-constable-syllabus/layout.tsx |
| `/uksssc-vdo-syllabus` | Source candidate | Discovered; not audited | Pending | Pending source lookup |

## Manual run — 6 December 2026 (second Haryana GK batch)
- Five new route-level source corrections: fairs-festivals, judiciary, panchayati-raj, administration, cultural-heritage. Each layout and page inspected and re-read after commit. Distinct titles/descriptions, bilingual official-reference notes, practice directory CTA instead of signup; Panchayati Raj H1 aligned in both languages. Cultural beliefs explicitly distinguished from medical/scientific advice. Existing resource schema retained; full schema and facts not yet verified.
- GSC evidence from Dec 5 keyword agent: fairs impressions 28→8, judiciary 37→18, panchayati raj 13→26, administration and cultural heritage no matching row; Dec 6 daily report 78 weekly clicks (−49.4%). No fresh independent Windsor query in this manual run. Analytics event issue outside this content batch.
- Competitor evidence, searched Dec 6 in Hindi/English: https://www.handwrittennotes.store/mind-map/haryana-gk-en/polity (judiciary/administration/local government notes), https://gk24.in/state-exams/haryana/gk/ (local body act notes), https://gkdailyquiz.com/gk/art-and-culture-of-haryana-folk-dances-music-fairs-and-festivals/ (fair/place table), https://gk24.in/gk/haryana/costumes-customs-and-cuisine-of-haryana-exam-notes/ (dress/food), https://suyogacademy.com/notes/haryana/haryana-ki-veshbhusha-abhushan (Hindi dress/jewellery). Suggested queries, not measured volumes. Distinguish fairs from dress/food, judiciary from state legislature, local government from state administration.
- Official references: https://haryanatourism.gov.in/fair-and-festivals/ ; https://www.highcourtchd.gov.in/index.php/include/hclscc/regular_list.php?mod=history ; https://haryanadp.gov.in/?page_id=1267 ; https://haryanaassembly.gov.in/ ; https://haryanatourism.gov.in/about-us/ . Verified directory/topic context only, not every individual claim. No new unverified counts.
- Page commits: 64192b465d440e3b6700e85286a695e1f751fa92, 0668d65bd8fb9722e58b7a59c04ab1cde41c44f0, de71c01bf968f76c1993cd0e7104d09ed5ebfc37, 680e2631b399ac9520b67557d52d2e7cd1f52f99, fa8880fcac3fa6c9cb7a4ba09f928b10211c30fd. Previous automatic preview READY at 4f4adff4cbe87c1d41f0721ad045e94211ae5263. New build and rendered checks pending. Public sitemap could not be fetched in web tool; 183 candidate count remains provisional. Continue NEW routes outside Haryana GK next; revisit deferred detailed facts after first breadth pass.
