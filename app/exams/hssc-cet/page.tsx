import BatchOneSearchGuide from "@/components/batch-one-search-guide";
import BatchOnePageSchema from "@/components/batch-one-page-schema"
import Score from "@/components/batch-one-score"
import { Metadata } from "next"
import { withPageMetadata } from "@/lib/seo-metadata"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, FileText, Clock, ChevronDown, Target, Instagram, MapPin, Sparkles, TrendingUp } from "lucide-react"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"

import { SeoBreadcrumbs } from "@/components/seo-breadcrumbs"

// ============================================
// SITE CONFIGURATION
// ============================================
const SITE_URL = "https://cettest.site"
const SITE_NAME = "CET TEST"
const INSTAGRAM_HANDLE = "cet__test"
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`
const SUPPORT_EMAIL = "cettest.education@gmail.com"
const SUPPORT_PHONE = "+917291849546"
const SUPPORT_PHONE_DISPLAY = "7291849546"

// ============================================
// HSSC CET page metadata
// ============================================
const baseMetadata: Metadata = {
  title: "HSSC CET Mock Tests and Practice Sets | CET TEST",
  description:
    "Prepare for Haryana CET with free practice sets, Haryana GK study resources, previous-year papers, and answer reviews. Check each test’s coverage and confirm exam rules in the latest official notification.",

  alternates: {
    canonical: "https://cettest.site/exams/hssc-cet",
    languages: {
      "en-IN": "https://cettest.site/exams/hssc-cet",
    },
  },

  openGraph: {
    title: "HSSC CET Mock Tests and Practice Sets | CET TEST",
    description:
      "Prepare for Haryana CET with free practice sets, Haryana GK resources, previous-year papers, and answer reviews.",
    url: "https://cettest.site/exams/hssc-cet",
    siteName: "CET TEST",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    type: "website",
    images: [{
      url: "/og-image-hssc-cet.png",
      width: 1200,
      height: 630,
      alt: "HSSC CET practice sets and Haryana exam preparation resources"
    }],
    emails: [SUPPORT_EMAIL],
    phoneNumbers: [SUPPORT_PHONE],
    countryName: "India",
  },

  twitter: {
    card: "summary_large_image",
    title: "HSSC CET Mock Tests and Practice Sets | CET TEST",
    description:
      "Prepare for Haryana CET with free practice sets, Haryana GK resources, previous-year papers, and answer reviews.",
    images: ["/og-image-hssc-cet.png"],
    site: INSTAGRAM_URL,
    creator: INSTAGRAM_HANDLE,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export const metadata: Metadata = withPageMetadata(
  baseMetadata,
  "/exams/hssc-cet",
);

export default function HSCSCETPage() {

  // ============================================
  // COMPREHENSIVE FAQS (AEO OPTIMIZED)
  // ============================================
  const faqs = [
    {
      q: "What is HSSC CET and who conducts it?",
      a: "The Haryana Staff Selection Commission (HSSC) publishes the CET and recruitment rules. Group C and Group D requirements are covered by separate notices, so use the advertisement for the post you want rather than assuming one process applies to every role."
    },
    {
      q: "What are the HSSC CET eligibility requirements?",
      a: "Education, age limits, reservation, and other eligibility rules depend on the advertised post and category. Check the eligibility section and any corrigendum in the current HSSC advertisement before applying."
    },
    {
      q: "What can I practise on this HSSC CET page?",
      a: "This page links to exam-style practice, Haryana GK study areas, and available previous-year papers. Practice material is independent of HSSC; check each resource for its format, language, and access requirements."
    },
    {
      q: "Where can I find HSSC CET previous-year papers?",
      a: "Use the previous-year papers page to browse the files currently available. A resource should be treated as an official past paper only when its exam, year, and source are identified; other practice sets are not official papers."
    },
    {
      q: "What is the HSSC Group C and Group D exam pattern?",
      a: "HSSC Advertisement 04/2026 describes the Group C Phase-II written test as 100 multiple-choice questions, 100 marks, and 105 minutes. Advertisement 05/2026 gives the same question count, marks, and duration for Group D CET. Read the applicable notice for the exact rules and any later correction."
    },
    {
      q: "Is there negative marking in the 2026 HSSC notices?",
      a: "The cited 2026 Group C and Group D notices state there is no deduction for a wrong selected option. For an unattempted question, candidates must mark the fifth OMR bubble; leaving it blank results in a one-mark deduction. Follow the instructions for your specific exam."
    },
    {
      q: "What salary does an HSSC CET-qualified candidate receive?",
      a: "There is no single salary for CET-qualified candidates. Pay scales and allowances vary by post and department; use the pay details in the relevant HSSC advertisement rather than applying a general estimate."
    },
    {
      q: "Can I take HSSC practice tests in Hindi?",
      a: "The cited HSSC notices specify Hindi-English bilingual papers, subject to the language-testing instructions. Online practice resources can differ, so check the language options shown on each test before starting."
    },
    {
      q: "Is CET TEST an official HSSC website?",
      a: "No. CET TEST is an independent exam-preparation platform. HSSC advertisements and corrigenda are the authority for recruitment dates, eligibility, syllabus, and selection rules."
    },
  ]

  // ============================================
  // HARYANA GK TOPICS FOR CET (GEO-SPECIFIC)
  // ============================================
  const haryanaGKTopics = [
    { name: "Haryana History (1966 onwards)", icon: "📜", questions: "Practice" },
    { name: "Haryana Culture & Traditions", icon: "🎭", questions: "Practice" },
    { name: "Haryana Geography & Rivers", icon: "🏔️", questions: "Practice" },
    { name: "Haryana Economy & Agriculture", icon: "🌾", questions: "Practice" },
    { name: "Haryana Polity & Governance", icon: "🏛️", questions: "Practice" },
    { name: "Haryana Welfare Schemes", icon: "🤝", questions: "Practice" },
    { name: "Haryana Current Affairs", icon: "📰", questions: "Practice" },
    { name: "Haryana Sports & Achievements", icon: "🏆", questions: "Practice" },
    { name: "Haryana Important Personalities", icon: "👤", questions: "Practice" },
    { name: "Haryana Festivals & Fairs", icon: "🎪", questions: "Practice" },
  ]

  // ============================================
  // HSSC CET SECTION-WISE WEIGHTAGE
  // ============================================
  // Editorial study priorities, NOT official exam weightages.
  // Actual distributions vary by CET stage, post group and HSSC advertisement.
  const studyAreas = [
    { name: "Haryana history, geography and culture" },
    { name: "General awareness and current affairs" },
    { name: "Logical reasoning and problem solving" },
    { name: "Quantitative aptitude and arithmetic" },
    { name: "Hindi and English language practice" },
    { name: "Computer fundamentals (where applicable)" },
  ]

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/exams/hssc-cet#webpage`,
        url: `${SITE_URL}/exams/hssc-cet`,
        name: "HSSC CET Mock Tests and Haryana GK Practice",
        description:
          "Explore HSSC CET practice sets, Haryana GK study resources and available previous-year papers. Confirm current exam rules in the applicable HSSC notice.",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: {
          "@type": "Thing",
          name: "Haryana Staff Selection Commission Common Eligibility Test",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/exams/hssc-cet#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Exams",
            item: `${SITE_URL}/exams`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "HSSC CET",
            item: `${SITE_URL}/exams/hssc-cet`,
          },
        ],
      },
    ],
  }

  return (
  <>
  <SeoBreadcrumbs items={[{ name: "Exams", href: "/exams" }, { name: "HSSC CET", href: "/exams/hssc-cet" }]} />

      {/* ===== STRUCTURED DATA (JSON-LD) ===== */}
      

      <main id="study" tabIndex={-1} className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <a href="#study" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:z-[60] focus:bg-background focus:p-4">Skip to study guide</a>
      <BatchOnePageSchema path="/exams/hssc-cet" />
        <FooterLinkNavbar />

        {/* ===== Hero Section ===== */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-primary/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Updated for 2026 preparation | Free practice</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">HSSC CET Mock Tests</span> · Group C &amp; D Guide
            </h1>
            <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
              Prepare for Haryana CET Group C and Group D with the correct syllabus, Haryana GK and available mock tests. Compare the exam patterns below, then choose an available free test in the Haryana practice catalog.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <Button asChild size="lg" className="gap-2 cursor-pointer"><Link href="/mock-test/haryana">
                  <CheckCircle2 className="w-5 h-5" />
                  Browse Free Haryana CET Mock Tests
                </Link></Button>
              <Button asChild variant="outline" size="lg" className="cursor-pointer"><Link href="#exam-details">
                  View Exam Pattern
                </Link></Button>
            </div>
          </div>
        </section>

        {/* ===== Features Grid (Expanded) ===== */}
        <section className="py-20 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                How to Prepare for HSSC CET
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Use the applicable HSSC notice to plan your revision and choose available practice resources.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1 */}
              <div className="group relative p-6 rounded-2xl border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-xl bg-blue-500/10 group-hover:bg-blue-500/20 transition">
                  <FileText className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition">Practice questions</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Extensive question bank covering Haryana GK, Maths, Reasoning, and Computer topics.
                </p>
              </div>

              {/* Card 2 */}
              <div className="group relative p-6 rounded-2xl border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-xl bg-green-500/10 group-hover:bg-green-500/20 transition">
                  <Target className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition">Exam-focused Practice</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Practice exam-style questions using the duration and marking scheme displayed for each individual CET TEST mock. Mock settings are not official recruitment rules.
                </p>
              </div>

              {/* Card 3 */}
              <div className="group relative p-6 rounded-2xl border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-xl bg-purple-500/10 group-hover:bg-purple-500/20 transition">
                  <TrendingUp className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition">Rank Analysis</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Compare your performance with other test participants and track your progress with detailed analytics.
                </p>
              </div>

              {/* Card 4 */}
              <div className="group relative p-6 rounded-2xl border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-xl bg-orange-500/10 group-hover:bg-orange-500/20 transition">
                  <Clock className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition">Live Timer</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Simulate real exam conditions and improve your speed & accuracy with countdown timer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Section-wise Weightage ===== */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">HSSC CET Study Areas</h2>
            <p className="text-muted-foreground mb-10">These are suggested areas to revise, not a fixed marks distribution. Check the current official HSSC notice for your recruitment stage and post-specific syllabus.</p>
            <div className="space-y-3">
              {studyAreas.map((section) => (
                <div key={section.name} className="bg-card rounded-lg p-4 text-left">
                  <span className="font-semibold">{section.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Exam Details Section ===== */}
        <section id="exam-details" className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">HSSC CET 2026 Exam Pattern & Syllabus</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Understand the latest exam pattern and syllabus to boost your preparation strategy
              </p>
            </div>

            {/* Pattern Card */}
            <div className="mb-10 rounded-2xl border bg-card shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4 font-semibold text-foreground">
                Exam Pattern Overview
              </div>
              <div className="divide-y">
                {[
                  ["Recruiting authority", "Haryana Staff Selection Commission (HSSC)"],
                  ["Mode of Exam", "Offline (OMR Based)"],
                  ["Total Questions", "100 Questions"],
                  ["Total Marks", "100 Marks"],
                  ["Duration", "1 Hour 45 Minutes"],
                  ["Negative Marking", "No penalty for wrong option; -1 only if an unattempted question's fifth bubble is left blank"],
                  // ["Bonus Marks", "5 for Haryana Domicile"],
                  ["Language Medium", "Bilingual (Hindi & English)"],
                ].map(([label, value], i) => (
                  <div key={i} className="grid grid-cols-2 px-6 py-3 hover:bg-muted/30 transition">
                    <span className="text-sm font-medium text-muted-foreground">{label}</span>
                    <span className="text-sm font-semibold text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mb-8 text-center text-sm text-muted-foreground">
              Source: <a href="https://www.hssc.gov.in/file/ac1f23cd-99c4-13a6-819c-32aaa1600063/advertisements" target="_blank" rel="noopener noreferrer" className="text-primary underline">HSSC Advertisement 04/2026 (Group C)</a> and <a href="https://hssc.gov.in/file/ac1f23cd-9d9c-1328-819e-da8c1fe70055/advertisements" target="_blank" rel="noopener noreferrer" className="text-primary underline">HSSC Advertisement 05/2026 (Group D)</a>. Post-specific stages and rules can differ.
            </p>

            {/* Syllabus Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl border bg-card shadow-sm">
                <h3 className="text-xl font-bold mb-5 flex items-center gap-2">
                  <CheckCircle2 className="text-green-600 w-5 h-5" />
                  Syllabus Focus Areas
                </h3>
                <ul className="space-y-3 text-sm">
                  <li><strong>Haryana GK:</strong> History, Culture, Geography, Welfare Schemes</li>
                  <li><strong>General Awareness:</strong> India GK, Current Affairs, National Events</li>
                  <li><strong>Reasoning:</strong> Verbal & Non-Verbal Reasoning, Analogies</li>
                  <li><strong>Mathematics:</strong> Arithmetic, Algebra, Geometry, Data Interpretation</li>
                  <li><strong>Languages:</strong> English & Hindi Grammar, Comprehension</li>
                  <li><strong>Computer Knowledge:</strong> Basic Fundamentals, Internet, MS Office</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl border bg-gradient-to-br from-primary/5 to-primary/10">
                <h3 className="text-xl font-bold mb-4">🔥 Important Topics for HSSC CET</h3>
                <div className="space-y-2 text-sm">
                  <p>✓ Haryana: Phases of formation (1st Nov 1966)</p>
                  <p>✓ Haryana: Major rivers - Ghaggar, Yamuna, Markanda</p>
                  <p>✓ Parivar Pehchan Patra (PPP) Scheme</p>
                  <p>✓ Haryana's Sports Policy & Olympians</p>
                  <p>✓ Beti Bachao Beti Padhao (Launched from Panipat)</p>
                  <p>✓ Haryana's 7 Welfare Schemes for farmers</p>
                  <p>✓ Current CM and Governor of Haryana</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Haryana GK Section (GEO-SPECIFIC) ===== */}
        <section className="py-16 px-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4">
                <MapPin className="w-4 h-4" />
                <span>Haryana GK revision topics</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">Master Haryana GK for HSSC CET</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Haryana GK is an important study area for Haryana recruitments. Exact topic weightages vary by the relevant notification and selection stage.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {haryanaGKTopics.map((topic, idx) => (
                <Button asChild variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors text-sm justify-start gap-2"><Link key={idx} href="/mock-test/haryana">
                    <span>{topic.icon}</span>
                    <span className="truncate">{topic.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{topic.questions}</span>
                  </Link></Button>
              ))}
            </div>
          </div>
        </section>

        {/* ===== AEO: FAQ Section (Expanded) ===== */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">HSSC CET: Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Everything you need to know about Haryana CET exam preparation</p>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="group border rounded-xl bg-card overflow-hidden transition-all">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-muted/50">
                    <span className="font-semibold text-foreground pr-4">{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-6 text-muted-foreground leading-relaxed border-t border-dashed border-border pt-4">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA Section ===== */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Crack Your HSSC CET Exam?</h2>
            <p className="text-lg mb-8 opacity-90">Join Haryana aspirants and start your free preparation today</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="gap-2 cursor-pointer"><Link href="/signup">
                  Start Practicing for Free
                </Link></Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20"><Link href={INSTAGRAM_URL} target="_blank">
                  <Instagram className="w-4 h-4 mr-2" />
                  Follow @{INSTAGRAM_HANDLE}
                </Link></Button>
            </div>
          </div>
        </section>
        <BatchOneSearchGuide path="/exams/hssc-cet"><Score path="/exams/hssc-cet" /></BatchOneSearchGuide>
        <FooterLinkFooter />
      </main>
    </>
  )
}
