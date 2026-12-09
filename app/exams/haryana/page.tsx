import BatchOneSearchGuide from "@/components/batch-one-search-guide";
import BatchOnePageSchema from "@/components/batch-one-page-schema"
import Score from "@/components/batch-one-score"
import { Metadata } from "next"
import { withPageMetadata } from "@/lib/seo-metadata"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, BookOpen, Users, Trophy, Target, Zap, HelpCircle, ChevronDown, Phone, Mail, Instagram, Clock, MapPin, Award, BarChart3, Brain, Sparkles } from "lucide-react"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"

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
// SEO, AEO & GEO OPTIMIZED METADATA FOR HARYANA
// ============================================
const baseMetadata: Metadata = {
  title: "Haryana CET & HSSC Mock Tests 2026 | Group C, D & Police",
  description: "Free platform for Haryana government exam preparation. Explore available mock tests for HSSC CET (Group C & D), Haryana Police Constable, HSSC Group D, Patwari and other Haryana state exams. Practice latest HSSC pattern, previous year papers (PYQs), Haryana GK, and section-wise tests with instant results, detailed solutions, and all-India rank. Start practicing with a free account.",

  keywords: [
    // ===== PRIMARY HARYANA EXAMS =====
    "HSSC CET mock test 2026",
    "Haryana CET free online test",
    "HSSC CET mock test series",
    "Haryana CET exam preparation",
    "Haryana CET 2026 mock test",
    "HSSC CET Group C mock test",
    "HSSC CET Group D practice set",
    "HSSC CET previous year papers",
    "HSSC CET online test series free",
    "HSSC CET syllabus 2026",
    "HSSC CET exam pattern 2026",

    // ===== HARYANA POLICE EXAMS =====
    "Haryana Police Constable mock test",
    "Haryana Police SI practice test",
    "HSSC Police exam preparation 2026",
    "Haryana Police online test series",
    "Haryana Police previous year paper",
    "Haryana Police physical test guide",

    // ===== HSSC GROUP D EXAMS =====
    "HSSC Group D mock test 2026",
    "Haryana Group D exam preparation",
    "HSSC Group D online practice",
    "HSSC Group D previous year papers",
    "HSSC Group D free test series",

    // ===== HARYANA REVENUE EXAMS =====
    "Haryana Patwari mock test",
    "Haryana VDO exam preparation",
    "HSSC VDO online test series",
    "Haryana Lekhpal practice set",
    "HSSC Patwari previous year paper",

    // ===== HARYANA GK =====
    "Haryana GK for competitive exams",
    "Haryana history and culture quiz",
    "Haryana current affairs 2026",
    "Haryana geography mock test",
    "Haryana economy and polity",
    "Haryana specific GK questions",
    "Haryana welfare schemes",

    // ===== AEO: QUESTION-BASED KEYWORDS =====
    "how to crack HSSC CET in first attempt",
    "what is the syllabus of Haryana CET",
    "best strategy for Haryana Police exam",
    "how many questions in HSSC CET",
    "what is the salary of HSSC Group D",
    "how to prepare for Haryana GK",
    "best free website for HSSC mock test",
    "HSSC CET exam pattern 2026",
    "how to apply for Haryana CET",
    "what is the age limit for HSSC CET",
    "is HSSC CET easy to crack",
    "how to get government job in Haryana",
    "which is better HSSC CET or HSSC Group D",
    "how to prepare for Haryana Police physical test",
    "what is cut off for HSSC CET 2026",

    // ===== GENERIC =====
    "Haryana sarkari naukari exam 2026",
    "HSSC exam preparation 2026 Haryana",
    "Haryana government job exam",
    "free mock test for Haryana exams",
    "Haryana state exam preparation 2026",
    "HSSC coaching free online",
  ],

  alternates: {
    canonical: "https://cettest.site/exams/haryana",
    languages: {
      "en-IN": "https://cettest.site/exams/haryana",
    },
  },

  openGraph: {
    title: "Haryana CET & HSSC Mock Tests 2026 | Free Haryana Police, Group D Exam Practice",
    description: "Crack Haryana government exams with Free mock test platform with unlimited tests for HSSC CET, Police Constable, Group D, Patwari & VDO. Practice Haryana GK, PYQs & get all-India rank.",
    url: "https://cettest.site/exams/haryana",
    siteName: "CET TEST",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    type: "website",
    images: [{
      url: "/og-image-haryana.png",
      width: 1200,
      height: 630,
      alt: "HSSC CET Mock Test 2026 - Free Haryana Exam Preparation"
    }],
    emails: [SUPPORT_EMAIL],
    phoneNumbers: [SUPPORT_PHONE],
    countryName: "India",
  },

  twitter: {
    card: "summary_large_image",
    title: "HSSC CET Mock Tests 2026 | Crack Haryana Govt Exams for Free",
    description: "Prepare with the best free HSSC CET, Haryana Police & Group D mock tests. Access PYQs, Haryana GK & detailed analytics.",
    images: ["/og-image-haryana.png"],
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
  "/exams/haryana",
);

export default function HaryanaExamsPage() {

  // ============================================
  // COMPREHENSIVE EXAMS DATA (EXPANDED)
  // ============================================
  const exams = [
    {
      name: "HSSC CET (Group C & D)",
      description: "Explore the Haryana CET guide, marking instructions and related practice resources.",
      link: "/exams/hssc-cet",
      features: ["Full-Length Mock Tests", "Exam Pattern Guide", "HSSC CET PYQs", "Haryana GK Focus"],
    },
    {
      name: "Haryana Police Constable",
      description: "Review Haryana Police recruitment stages and syllabus guidance. Check the current official notice for physical standards and written-test rules.",
      link: "/haryana-police-constable-syllabus",
      features: ["Subject-wise Practice", "Haryana GK Special", "Timed Mock Tests", "Performance Review"],
    },
    {
      name: "HSSC Group D",
      description: "Review the Group D syllabus reference and related practice resources. Use the latest HSSC advertisement for current eligibility and exam details.",
      link: "/haryana-cet-group-d-syllabus",
      features: ["Sectional Practice Tests", "Focus on Reasoning & Math", "Instant Scorecards", "Previous Year Papers"],
    },
    {
      name: "Haryana Patwari",
      description: "Practice sets for Patwari examination with focus on land records, revenue laws, and Haryana specific GK.",
      link: "/haryana-exam-syllabus",
      features: ["Mock Tests", "Revenue Law Focus", "Haryana Land Records", "Previous Year Analysis"],
    },
    {
      name: "Haryana VDO",
      description: "Village Development Officer exam preparation with rural development focus and Haryana scheme coverage.",
      link: "/haryana-exam-syllabus",
      features: ["Rural Development Topics", "Rural Development Focus", "Haryana Welfare Schemes", "GK & Current Affairs"],
    },
    {
      name: "HSSC Clerk & Jr. Assistant",
      description: "Office management and clerical exam preparation with computer knowledge and typing test guidance.",
      link: "/haryana-exam-syllabus",
      features: ["Practice Tests", "Computer Knowledge", "Typing Test Guide", "Previous Year Papers"],
    },
  ]

  // ============================================
  // HARYANA GK TOPICS (GEO-SPECIFIC)
  // ============================================
  const haryanaGKTopics = [
    { name: "Haryana History & Formation", href: "/haryana-gk/formation-of-haryana" },
    { name: "Haryana Culture & Traditions", href: "/haryana-gk/cultural-heritage" },
    { name: "Haryana Geography & Rivers", href: "/haryana-gk/geographical-structure" },
    { name: "Haryana Economy", href: "/haryana-gk/industries" },
    { name: "Haryana Polity & Governance", href: "/haryana-gk/administration" },
    { name: "Haryana Welfare Schemes", href: "/haryana-gk/welfare-schemes" },
    { name: "Haryana Current Affairs", href: "/current-affairs" },
    { name: "Haryana Sports & Achievements", href: "/haryana-gk/sports-awards" },
    { name: "Haryanvi Language & Literature", href: "/haryana-gk/languages-literature" },
    { name: "Haryana Important Personalities", href: "/haryana-gk/famous-personalities" },
  ]

  // ============================================
  // EXPANDED FAQS (AEO OPTIMIZED)
  // ============================================
  const faqs = [
    {
      question: "What is HSSC CET and who is eligible?",
      answer: "HSSC publishes separate notices for Group C and Group D recruitment. Educational qualifications, age limits, category rules and selection stages depend on the post and advertisement; read the applicable notice before applying."
    },
    {
      question: "What Haryana exam resources are available on CET TEST?",
      answer: "This independent study site links to HSSC CET and Haryana exam guides, practice tests, Haryana GK materials and the previous-year papers currently listed. Check each resource for its source, language, format and access requirements."
    },
    {
      question: "What pattern is listed in the 2026 HSSC Group C and Group D notices?",
      answer: "HSSC Advertisement 04/2026 describes the Group C Phase-II written test as 100 multiple-choice questions, 100 marks and 105 minutes. Advertisement 05/2026 gives those same counts and duration for Group D CET. The notices specify no deduction for a wrong selected option and a one-mark deduction when an unattempted question's fifth OMR bubble is left blank. Check the relevant notice and any corrigendum."
    },
    {
      question: "Where can I get HSSC previous-year question papers?",
      answer: "Browse the previous-year papers page for the files currently available. Treat a file as an official previous-year paper only when its exam, year and source are identified; practice questions and mock tests are different."
    },
    {
      question: "Are all Haryana mock tests free?",
      answer: "Test access can vary by resource. Check the access information on each test page and follow any sign-in instructions shown before starting."
    },
    {
      question: "Does CET TEST provide official HSSC instructions?",
      answer: "No. CET TEST is an independent preparation platform, not an HSSC or Haryana Government website. Use the official HSSC notice for eligibility, syllabus, dates and recruitment decisions."
    },
    {
      question: "Can Haryana practice tests be taken in Hindi?",
      answer: "The cited HSSC notices specify Hindi-English bilingual papers, subject to the language-testing instructions. Language options for online practice depend on the individual resource, so check its details first."
    },
    {
      question: "How should I prepare for a Haryana recruitment exam?",
      answer: "Start with the current advertisement and syllabus for your post. Then use topic-based Haryana GK revision, timed practice where available, and review your incorrect answers. Do not rely on old pattern summaries when a newer notice or corrigendum is available."
    },
  ]

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/exams/haryana#webpage`,
    url: `${SITE_URL}/exams/haryana`,
    name: "Haryana CET and HSSC Exam Preparation",
    description:
      "Browse Haryana CET and HSSC exam guides, available practice resources and Haryana GK materials. Confirm recruitment rules in the current HSSC notice.",
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: {
      "@type": "Thing",
      name: "Haryana state recruitment exam preparation",
    },
  }

  return (
    <>
      {/* ===== STRUCTURED DATA (JSON-LD) ===== */}
      

      <main id="study" tabIndex={-1} className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <a href="#study" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:z-[60] focus:bg-background focus:p-4">Skip to study guide</a>
      <BatchOnePageSchema path="/exams/haryana" />
        <FooterLinkNavbar />

        {/* ===== Hero Section ===== */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-grid-primary/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm mb-6">
              <MapPin className="w-4 h-4" />
              <span>Haryana Govt Exams Preparation</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Haryana Police Mock Tests and HSSC Exam Guides
            </h1>
            <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
              Explore Haryana Police Constable mock tests and HSSC recruitment guides for Group C, Group D and other listed posts. Check available free practice in the Haryana catalog, then use the relevant official notice for syllabus, selection and physical standards.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <Button asChild size="lg" className="gap-2 cursor-pointer"><Link href="/mock-test/haryana">
                  <Sparkles className="w-5 h-5" />
                  Browse Haryana Mock Tests
                </Link></Button>
              <Button asChild variant="outline" size="lg" className="cursor-pointer"><Link href="#categories">
                  Explore All Exams
                </Link></Button>
            </div>
          </div>
        </section>

        {/* ===== Exams Grid ===== */}
        <section id="categories" className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore HSSC Recruitment Guides by Exam</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose an exam guide or practice resource. HSSC rules and test patterns can vary by post and advertisement.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exams.map((exam, idx) => (
                <div key={idx} className="group bg-background rounded-xl p-6 border hover:border-primary transition-all hover:shadow-xl relative">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{exam.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{exam.description}</p>
                  </div>
                  <div className="space-y-2 mb-6">
                    {exam.features.map((feature, fidx) => (
                      <div key={fidx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild className="w-full cursor-pointer"><Link href={exam.link}>
                      Read preparation guide →
                    </Link></Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Haryana GK Section (GEO-SPECIFIC) ===== */}
        <section className="py-16 px-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4">
                <MapPin className="w-4 h-4" />
                <span>Haryana Specific</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">Master Haryana GK for Competitive Exams</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Haryana GK is the highest-scoring section in HSSC exams. Master it with our dedicated question banks
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {haryanaGKTopics.map((topic, idx) => (
                <Button asChild variant="outline" className="h-auto min-h-11 w-full whitespace-normal py-3 hover:bg-primary hover:text-primary-foreground transition-colors text-sm"><Link key={idx} href={topic.href}>
                    {topic.name}
                  </Link></Button>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Why Choose Section ===== */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Aspirants Trust CET TEST for Haryana Exams?</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Latest Exam Pattern</h3>
                <p className="text-sm text-muted-foreground">HSSC 2026 CET: 100 questions in 105 minutes; wrong answers have no penalty. Fill the fifth OMR bubble for a skipped question.</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Real-time Analytics</h3>
                <p className="text-sm text-muted-foreground">Detailed analysis of speed, accuracy & weak areas after every test</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Detailed Solutions</h3>
                <p className="text-sm text-muted-foreground">Read available answer explanations and identify topics to revise</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Performance Review</h3>
                <p className="text-sm text-muted-foreground">Compare your performance with other test participants</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== AEO: FAQ Section ===== */}
        <section id="faq" className="py-20 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Haryana Govt Exams: <span className="text-primary">Common Questions Answered</span>
              </h2>
              <p className="text-muted-foreground">Expert answers for HSSC aspirants. Get clarity on exam patterns, syllabus & preparation strategies.</p>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="group border border-border rounded-xl bg-card overflow-hidden transition-all">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-muted/50">
                    <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                    <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-6 text-muted-foreground leading-relaxed border-t border-dashed border-border pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA Section ===== */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Crack Your Haryana Exam?</h2>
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

        <BatchOneSearchGuide path="/exams/haryana"><Score path="/exams/haryana" /></BatchOneSearchGuide>
        <FooterLinkFooter />
      </main>
    </>
  )
}
