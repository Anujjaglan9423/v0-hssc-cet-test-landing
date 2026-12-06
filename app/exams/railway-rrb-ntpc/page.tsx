import BatchOneSearchGuide from "@/components/batch-one-search-guide";
import BatchOnePageSchema from "@/components/batch-one-page-schema"
import Score from "@/components/batch-one-score"
import { Metadata, Viewport } from "next"
import { withPageMetadata } from "@/lib/seo-metadata"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, FileText, Clock, BarChart3, Train, Award, Zap, HelpCircle, GraduationCap, BookOpen, Target, Shield, Smartphone, Download, Calendar, Brain, Lightbulb } from "lucide-react"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"

// ============================================
// 1. ENHANCED METADATA (SEO + GEO OPTIMIZED)
// ============================================
const baseMetadata: Metadata = {
  // Primary Title with Power Words & Numbers
  title: "RRB NTPC, Group D, ALP & JE Mock Test 2026 | Free Railway Exam Prep | CBT Stage 1 & 2 Practice Sets",

  // Description optimized for Google SGE / Bing Chat (GEO)
  description: "RRB NTPC, Group D, ALP & JE 2026: Free mock tests with latest exam pattern. available practice questions and recruitment-specific guides. Confirm the relevant RRB notice and test availability.",

  // Keywords extended for long-tail & question-based queries (AEO)
  keywords: [
    // Primary
    "RRB NTPC mock test 2026", "Railway Group D free online test", "RRB ALP Technician practice set",
    "RRB JE exam preparation 2026", "Railway Recruitment Board solved papers", "RRB NTPC CBT 1 and 2 syllabus",
    "Indian Railways job preparation", "Free Railway test series 2026",

    // AEO: Question-based long-tail keywords
    "how to crack RRB NTPC 2026", "RRB Group D cut off marks", "RRB ALP salary 2026",
    "RRB JE previous year paper", "RRB NTPC exam date 2026", "Railway group D physical test",
    "RRB ALP CBT 2 syllabus", "RRB JE eligibility criteria", "RRB NTPC negative marking",
    "RRB Group D qualification", "RRB ALP technician difference", "RRB NTPC selection process",
    "best website for RRB mock test", "RRB online test series free", "Railway exam preparation at home",
    "RRB NTPC vacancy 2026", "RRB Group D salary", "RRB ALP stages of exam",

    // GEO: Conversational & Generative AI phrases
    "complete RRB exam guide", "step by step railway preparation", "everything about Indian Railways recruitment",
    "RRB one liner revision", "railway exam bilingual study material", "RRB previous year analysis",
    "RRB CBT computer based test practice", "railway recruitment 2026 calendar",
    "best book for RRB NTPC", "RRB online coaching free", "RRB mock test for ALP"
  ],

  authors: [{ name: "CET TEST", url: "https://cettest.site" }],
  creator: "CET TEST",
  publisher: "CET TEST",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Advanced Robots directives
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
      notranslate: false,
    },
    nocache: false,
  },

  // Open Graph optimized
  openGraph: {
    title: "🚂 RRB NTPC, Group D, ALP & JE Mock Test 2026 | Free Railway Exam Prep | CBT Stage 1 & 2",
    description: "Explore available railway practice tests and notice-specific recruitment guides.",
    url: "https://cettest.site/exams/railway-rrb-ntpc",
    siteName: "CET TEST | Railway Exam Prep",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-rrb-railway-2026.jpg",
        width: 1200,
        height: 630,
        alt: "RRB NTPC, Group D, ALP & JE Mock Test 2026 - Free Railway Exam Preparation - CBT Stage 1 & 2",
        type: "image/jpeg",
      },
    ],
    emails: ["cettest.education@gmail.com"],
    phoneNumbers: ["+91 7291849546"],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "RRB NTPC, Group D, ALP & JE Mock Test 2026 | Free Railway Exam Prep",
    description: "Explore NTPC, Group D, ALP, Technician and JE preparation guides and available practice tests.",
    images: ["/twitter-rrb-railway.jpg"],
    creator: "@cet__test",
    site: "@cet__test",
  },

  // Canonical
  alternates: {
    canonical: "https://cettest.site/exams/railway-rrb-ntpc",
    languages: {
      "en-IN": "https://cettest.site/exams/railway-rrb-ntpc",
         },
  },

  category: "education",
  classification: "Railway Recruitment Exam Preparation | RRB NTPC Group D ALP JE 2026",

  // App Links
  appLinks: {
    web: {
      url: "https://cettest.site/exams/railway-rrb-ntpc",
      should_fallback: true,
    },
  },

  // Archives
  archives: ["https://cettest.site/rrb-previous-papers"],
  assets: ["https://cettest.site/assets/rrb"],
}

export const metadata: Metadata = withPageMetadata(
  baseMetadata,
  "/exams/railway-rrb-ntpc",
);

// Viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export default function RRBNTPCPage() {
  const baseUrl = "https://cettest.site"
  const currentUrl = "https://cettest.site/exams/railway-rrb-ntpc"
  const socialMedia = "cet__test"
  const email = "cettest.education@gmail.com"
  const phone = "+917291849546"
  const currentYear = new Date().getFullYear()

  const railwayExams = [
    {
      name: "RRB NTPC (Non-Technical)",
      slug: "rrb-ntpc",
      posts: "Station Master, Goods Train Manager, Chief Commercial cum Ticket Supervisor, Junior Accounts Assistant cum Typist and other posts listed in the applicable graduate or undergraduate CEN.",
      eligibility: "Undergraduate (12th) for UG posts OR Graduate degree from recognized university for Graduate posts.",
      pattern: "CBT 1 → CBT 2 → CBAT or typing test where required → document verification and medical examination.",
      subjects: "CBT 1: General Awareness 40, Mathematics 30, Reasoning 30; CBT 2: General Awareness 50, Mathematics 35, Reasoning 35 (CEN 07/2025). Both are 90 minutes, subject to notice-specific provisions.",
      totalQuestions: "100 (CBT 1), 120 (CBT 2)",
      duration: "90 minutes per CBT",
      negativeMarking: "1/3 of the allotted marks per wrong CBT answer",
      ageLimitUG: "See applicable CEN",
      ageLimitGraduate: "See applicable CEN",
    },
    {
      name: "RRB Group D (Level 1)",
      slug: "rrb-group-d",
      posts: "Track Maintainer Grade IV, Helper/Assistant in Mechanical, Electrical, S&T, Engineering departments.",
      eligibility: "Check the applicable Level 1 CEN and its post-wise qualification table.",
      pattern: "Computer Based Test → Physical Efficiency Test where applicable → document verification and medical examination.",
      subjects: "General Science (25 Qs), Mathematics (25 Qs), General Intelligence & Reasoning (30 Qs), General Awareness & Current Affairs (20 Qs). Total 100 Qs, 90 minutes.",
      totalQuestions: 100,
      duration: "90 minutes",
      negativeMarking: "1/3 of the allotted marks per wrong CBT answer",
      physicalRequirements: "Consult the applicable Level 1 CEN for the gender-specific weight-carrying and running test",
    },
    {
      name: "RRB ALP & Technician",
      slug: "rrb-alp",
      posts: "Assistant Loco Pilot (ALP) and Various Technician Grade III roles.",
      eligibility: "Qualification depends on the post and approved trade or discipline; consult the separate ALP and Technician notices.",
      pattern: "ALP and Technician are distinct recruitments. ALP has CBT stages and CBAT; see separate CEN for Technician.",
      subjects: "ALP: first CBT covers maths, reasoning, science and awareness; second CBT has Part A and qualifying trade Part B. Technician has its own post-specific CBT syllabus.",
      totalQuestions: "ALP CBT 1: 75; CBT 2: 175; Technician: separate CEN",
      duration: "ALP 60 / 150 minutes; Technician: separate CEN",
      negativeMarking: "1/3 of the allotted marks per wrong CBT answer",
    },
    {
      name: "RRB JE (Junior Engineer)",
      slug: "rrb-je",
      posts: "Junior Engineer (JE), JE (IT), Depot Material Superintendent (DMS), Chemical & Metallurgical Assistant.",
      eligibility: "Post-specific engineering or other qualification listed in Annexure A of CEN 05/2025.",
      pattern: "CBT 1 → CBT 2 (including technical abilities) → document verification and medical examination.",
      subjects: "CBT 1: maths, reasoning, awareness and general science. CBT 2: technical abilities, awareness, physics and chemistry, computing and environment.",
      totalQuestions: "100 (CBT 1), 150 (CBT 2)",
      duration: "90 / 120 minutes (standard timing)",
      negativeMarking: "1/3 of the allotted marks per wrong CBT answer (CEN 05/2025)",
    }
  ]

  return (
    <>
      {/* Legacy program payload is not emitted as search structured data. */}
      

      {/* Legacy FAQ payload is not emitted as search structured data. */}
      

      {/* Organization Schema */}
      

      {/* BreadcrumbList Schema */}
      

      {/* Main Page Content */}
      <main id="study" tabIndex={-1} className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <a href="#study" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:z-[60] focus:bg-background focus:p-4">Skip to study guide</a>
      <BatchOnePageSchema path="/exams/railway-rrb-ntpc" />
        <FooterLinkNavbar />

        {/* Hero Section */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Calendar className="w-3 h-3" /> RRB exam guides
              </span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Smartphone className="w-3 h-3" /> Check test language
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
              RRB NTPC Mock Tests and Railway Exam Practice
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Browse available NTPC, Group D, ALP and JE practice resources. Use the applicable RRB CEN for official syllabus and recruitment rules; test access and language options vary by resource.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button asChild size="lg" className="gap-2 cursor-pointer"><Link href="/signup">
                  <CheckCircle2 className="w-5 h-5" />
                  Start Free Mock Test
                </Link></Button>
              <Button asChild variant="outline" size="lg" className="cursor-pointer"><Link href="#exam-sections">
                  Explore All Exams
                </Link></Button>
            </div>

          </div>
        </section>

        <section className="border-y bg-muted/30 px-4 py-5">
          <p className="mx-auto max-w-6xl pr-16 text-left text-sm leading-6 text-muted-foreground sm:pr-0 sm:text-center">
            RRB eligibility, stages, subjects and marking rules vary by CEN. Confirm the details for your recruitment in the official notice.
          </p>
        </section>

        {/* Exam-Specific Detailed Sections */}
        <section id="exam-sections" className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete RRB Exam Coverage</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                These are study-guide summaries. Eligibility, stages, subjects and question counts can vary by CEN; check the current official RRB notice before relying on a pattern.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {railwayExams.map((exam, index) => (
                <div
                  key={index}
                  className="group relative flex flex-col p-8 rounded-3xl border bg-white shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-blue-50 rounded-2xl group-hover:bg-blue-100 transition">
                      <Award className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight group-hover:text-blue-600 transition">
                      {exam.name}
                    </h3>
                  </div>

                  <div className="space-y-6 flex-grow">
                    <div>
                      <h4 className="text-[11px] font-semibold text-blue-800 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Target className="w-3 h-3" /> Target Posts
                      </h4>
                      <p className="text-sm text-gray-700">{exam.posts}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-[11px] font-semibold text-green-800 uppercase tracking-widest mb-2 flex items-center gap-2">
                          <GraduationCap className="w-3 h-3" /> Eligibility / Age
                        </h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {exam.eligibility}
                          {'ageLimitUG' in exam && <span className="block text-xs text-muted-foreground mt-1">Age: UG {exam.ageLimitUG} | Graduate {exam.ageLimitGraduate}</span>}
                          {'physicalRequirements' in exam && <span className="block text-xs text-muted-foreground mt-1">PET: {exam.physicalRequirements}</span>}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-[11px] font-semibold text-purple-800 uppercase tracking-widest mb-2 flex items-center gap-2">
                          <FileText className="w-3 h-3" /> Exam Pattern
                        </h4>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {exam.pattern}
                          <span className="block text-xs text-muted-foreground mt-1">
                            Total: {exam.totalQuestions} Qs | Duration: {exam.duration} | Negative Marking: {exam.negativeMarking}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-gradient-to-r from-muted/40 to-muted/20 border border-dashed">
                      <h4 className="text-[11px] font-semibold uppercase tracking-widest mb-2 text-muted-foreground flex items-center gap-2">
                        <Brain className="w-3 h-3" /> Syllabus Breakdown
                      </h4>
                      <p className="text-xs text-gray-600 italic leading-relaxed">
                        {exam.subjects}
                      </p>
                    </div>
                  </div>

                  <Button asChild className="w-full h-12 font-semibold group-hover:scale-[1.02] transition" variant={index === 0 ? "default" : "outline"}><Link href="/signup" className="mt-8">
                      Start {exam.name.split(" ")[1]} Free Mock →
                    </Link></Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Why Choose CET TEST for RRB Preparation?</h2>
              <p className="text-muted-foreground mt-2">Review the available practice features and verify recruitment rules in the official RRB notice.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-background rounded-2xl border">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
              <h3 className="font-bold text-lg mb-2">Notice-based preparation</h3>
              <p className="text-sm text-muted-foreground">Use the current RRB CEN for official stages, subjects and marking rules; practice materials are independent.</p>
              </div>
              <div className="text-center p-6 bg-background rounded-2xl border">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="w-6 h-6 text-green-600" />
                </div>
              <h3 className="font-bold text-lg mb-2">Practice and review</h3>
              <p className="text-sm text-muted-foreground">Check each test for availability, attempt rules and answer-review details.</p>
              </div>
              <div className="text-center p-6 bg-background rounded-2xl border">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Detailed Analysis</h3>
                <p className="text-sm text-muted-foreground">Get section-wise performance analysis and improvement suggestions</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <HelpCircle className="w-12 h-12 text-primary/20 mx-auto mb-4" />
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="text-muted-foreground mt-2">Everything you need to know about RRB exams and our mock tests</p>
            </div>

            <div className="grid gap-4">
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">What is the age limit for RRB NTPC 2026?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Age, cut-off dates and category relaxations depend on the applicable RRB CEN; consult the official recruitment notice.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">How many stages are there in RRB ALP exam?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">RRB ALP selection includes CBT 1 (75 questions, 60 minutes), CBT 2 (Part A 100 questions and qualifying Part B 75 questions), CBAT, document verification and medical examination. Check the applicable CEN for the exact scheme.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">How many languages are RRB exams conducted in?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Check the applicable CEN for the offered examination languages.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">Can I attempt the mock tests multiple times?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Attempt rules depend on the individual test. Check its access and retry information.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">Are the mock tests bilingual (Hindi/English)?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Language availability depends on the selected practice test; consult its instructions and the official RRB notice.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Crack Your Railway Exam?</h2>
            <p className="text-lg mb-8">Join learners and start your free preparation today</p>
            <Button asChild size="lg" variant="secondary" className="cursor-pointer"><Link href="/signup">
                Start Practicing for Free
              </Link></Button>
          </div>
        </section>

        <BatchOneSearchGuide path="/exams/railway-rrb-ntpc"><Score path="/exams/railway-rrb-ntpc" /></BatchOneSearchGuide>
        <FooterLinkFooter />
      </main>
    </>
  )
}
