import BatchOneSearchGuide from "@/components/batch-one-search-guide";
import BatchOnePageSchema from "@/components/batch-one-page-schema"
import Score from "@/components/batch-one-score"
import { Metadata, Viewport } from "next"
import { withPageMetadata } from "@/lib/seo-metadata"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, BookOpen, Users, Trophy, Train, Shield, TrendingUp, Brain, Clock, Target, Award, Calendar, Smartphone, FileText, Zap, GraduationCap, BarChart3, HelpCircle } from "lucide-react"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"

// ============================================
// 1. ENHANCED METADATA (SEO + GEO OPTIMIZED)
// ============================================
const baseMetadata: Metadata = {
  // Primary Title with Power Words & Numbers
  title: "Railway Exams Mock Tests 2026 | RRB NTPC, Group D, ALP, Technician Free Online Practice | CBT Stage 1 & 2",

  // Description optimized for Google SGE / Bing Chat (GEO)
  description: "Railway Exams 2026: Free mock tests for RRB NTPC, Group D, ALP & Technician. practice questions, previous year solved papers, bilingual (Hindi/English), CBT Stage 1 & 2 simulation. Complete preparation for Station Master, Goods Guard, ALP, JE, and all Railway Recruitment Board exams. Start free now!",

  // Keywords extended for long-tail & question-based queries (AEO)
  keywords: [
    // Primary
    "RRB NTPC mock test 2026", "Railway Group D exam preparation", "RRB exam free online test",
    "Railway recruitment board practice", "RRB NTPC CBT Stage 1 2 test", "Indian Railways mock test",
    "RRB ALP exam preparation", "Railway exam previous year papers", "RRB test series 2026",
    "free railway exam practice India",

    // AEO: Question-based long-tail keywords
    "how to crack railway exam 2026", "RRB NTPC cut off marks", "railway group d salary",
    "RRB ALP technician difference", "railway exam date 2026", "RRB NTPC selection process",
    "railway group d physical test", "RRB ALP stages of exam", "RRB NTPC eligibility",
    "how many attempts in railway exam", "railway exam negative marking", "best railway mock test website",
    "railway exam preparation at home", "RRB NTPC vacancy 2026", "railway group d qualification",

    // GEO: Conversational & Generative AI phrases
    "complete railway exam guide", "step by step RRB preparation", "everything about Indian Railways recruitment",
    "railway exam bilingual study material", "RRB previous year analysis", "railway CBT computer based test",
    "railway recruitment 2026 calendar", "best book for railway exam", "RRB online coaching free",
    "railway exam one liner revision"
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

  // Open Graph optimized for higher CTR
  openGraph: {
    title: "🚂 Railway Exams Mock Tests 2026 | RRB NTPC, Group D, ALP, Technician | Free Online Practice",
    description: "✅ 4 Exams Covered (NTPC, Group D, ALP, Technician) | ✅ Practice questions | ✅ Previous Year Solved Papers | ✅ Bilingual (हिंदी & English) | ✅ CBT Stage 1 & 2 Simulation | ✅ 100% Free | ✅ Unlimited Attempts",
    url: "https://cettest.site/exams/railway",
    siteName: "CET TEST | Railway Exam Prep",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-railway-exams-2026.jpg",
        width: 1200,
        height: 630,
        alt: "Railway Exams Mock Tests 2026 - RRB NTPC, Group D, ALP & Technician - Free Online Practice - CBT Stage 1 & 2",
        type: "image/jpeg",
      },
    ],
    emails: ["cettest.education@gmail.com"],
    phoneNumbers: ["+91 7291849546"],
  },

  // Twitter Card optimized for engagement
  twitter: {
    card: "summary_large_image",
    title: "Railway Exams Mock Tests 2026 | RRB NTPC, Group D, ALP, Technician | Free Practice",
    description: "Free mock tests for all Railway exams: NTPC (UG/Graduate), Group D, ALP & Technician. practice questions, previous year papers, bilingual, CBT simulation. Start free!",
    images: ["/twitter-railway-exams.jpg"],
    creator: "@cet__test",
    site: "@cet__test",
  },

  // Canonical & Alternate URLs
  alternates: {
    canonical: "https://cettest.site/exams/railway",
    languages: {
      "en-IN": "https://cettest.site/exams/railway",
    },
  },

  category: "education",
  classification: "Railway Recruitment Exam Preparation | RRB NTPC Group D ALP Technician 2026",

  // App Links for mobile
  appLinks: {
    web: {
      url: "https://cettest.site/exams/railway",
      should_fallback: true,
    },
  },

  // Archives
  archives: ["https://cettest.site/railway-previous-papers"],
  assets: ["https://cettest.site/assets/railway"],
}

export const metadata: Metadata = withPageMetadata(
  baseMetadata,
  "/exams/railway",
);

// Viewport configuration (Mobile SEO)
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

export default function RailwayExamsPage() {
  const baseUrl = "https://cettest.site"
  const currentUrl = "https://cettest.site/exams/railway"
  const socialMedia = "cet__test"
  const email = "cettest.education@gmail.com"
  const phone = "+917291849546"
  const currentYear = new Date().getFullYear()

  const exams = [
    {
      name: "RRB NTPC",
      slug: "rrb-ntpc",
      description: "Non-Technical Popular Categories - Station Master, Goods Guard, Commercial Apprentice, Clerk, Typist",
      link: "/mock-test/railway",
      features: ["NTPC CBT Stages", "Check Available Tests", "Official Notice Updates", "UG & Graduate Posts"],
      icon: <Award className="w-6 h-6 text-blue-600" />,
      color: "blue",
    },
    {
      name: "RRB Group D",
      slug: "rrb-group-d",
      description: "Group D and unskilled worker positions - Track Maintainer, Helper, Assistant in various departments",
      link: "/mock-test/railway",
      features: ["Group D CBT Topics", "Current Exam Notices", "PET Requirements", "Check Test Catalog"],
      icon: <Shield className="w-6 h-6 text-green-600" />,
      color: "green",
    },
    {
      name: "RRB ALP",
      slug: "rrb-alp",
      description: "Assistant Loco Pilot recruitment and post-specific preparation",
      link: "/mock-test/railway",
      features: ["CBT Stage 1 & 2", "Technical Syllabus", "CBAT Guidance", "Check Test Catalog"],
      icon: <Train className="w-6 h-6 text-purple-600" />,
      color: "purple",
    },
    {
      name: "RRB Technician",
      slug: "rrb-technician",
      description: "Railway technician and skilled worker positions in Mechanical, Electrical, Electronics",
      link: "/mock-test/railway",
      features: ["Technician Syllabus", "Trade Knowledge", "Recruitment Stages", "Check Test Catalog"],
      icon: <Brain className="w-6 h-6 text-orange-600" />,
      color: "orange",
    },
  ]

  const examDetails = {
    "RRB NTPC": {
      ageLimit: "See age and cut-off dates in the applicable CEN",
      qualification: "12th Pass (UG) or Bachelor's Degree (Graduate)",
      negativeMarking: "1/3 of the marks allotted per wrong answer",
      totalQuestions: "100-120",
      duration: "90 minutes",
    },
    "RRB Group D": {
      ageLimit: "See applicable CEN",
      qualification: "10th Pass or ITI",
      negativeMarking: "1/3 of the marks allotted per wrong answer",
      totalQuestions: "100",
      duration: "90 minutes",
      physicalStandard: "Consult the applicable Level 1 CEN for the gender-specific weight-carrying and running test",
    },
    "RRB ALP": {
      ageLimit: "See applicable CEN",
      qualification: "10th + ITI / Diploma / B.E / B.Tech",
      negativeMarking: "1/3 of the marks allotted per wrong answer",
      totalQuestions: "75 (Stage 1) + 175 (Stage 2)",
      duration: "60 min (Stage 1) + 150 min (Stage 2)",
    },
    "RRB Technician": {
      ageLimit: "See applicable CEN",
      qualification: "10th + ITI / Diploma / B.E / B.Tech",
      negativeMarking: "1/3 of the marks allotted per wrong answer",
      totalQuestions: "See Technician CEN",
      duration: "See Technician CEN",
    },
  }

  return (
    <>
      {/* Legacy program payload is not emitted as search structured data. */}
      

      {/* Legacy FAQ payload is not emitted as search structured data. */}
      

      {/* Organization Schema */}
      

      {/* BreadcrumbList Schema */}
      

      {/* ItemList Schema for Exams */}
      

      {/* Main Page Content */}
      <main id="study" tabIndex={-1} className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <a href="#study" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:z-[60] focus:bg-background focus:p-4">Skip to study guide</a>
      <BatchOnePageSchema path="/exams/railway" />
        <FooterLinkNavbar />

        {/* Hero Section */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Railway exam guides and practice
              </span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Smartphone className="w-3 h-3" /> LANGUAGE OPTIONS VARY
              </span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Trophy className="w-3 h-3" /> Available practice resources
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
              Railway Exam Mock Tests and Preparation Guides
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Browse available RRB NTPC, Group D, ALP and Technician practice resources, plus listed papers and exam guides. Use current RRB notices for official dates and rules.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button asChild size="lg" className="gap-2 cursor-pointer"><Link href="/signup">
                  <CheckCircle2 className="w-5 h-5" />
                  Start Free Test Now
                </Link></Button>
              <Button asChild variant="outline" size="lg" className="exam-outline-control cursor-pointer text-foreground hover:bg-muted hover:text-foreground transition-none"><Link href="/exams/railway-rrb-ntpc">
                  Explore All Exams
                </Link></Button>
            </div>

          </div>
        </section>

        {/* Exams Grid */}
        <section id="exam-categories" className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Railway Exam Categories</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Browse the practice resources currently listed for each exam; confirm official stages and patterns in the current RRB CEN.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {exams.map((exam, idx) => (
                <div key={idx} className="group bg-background rounded-xl p-6 border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 bg-${exam.color}-50 rounded-xl group-hover:bg-${exam.color}-100 transition`}>
                      {exam.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold mb-1">{exam.name}</h3>
                      <p className="text-sm text-muted-foreground">{exam.description}</p>
                    </div>
                  </div>

                  {/* Exam Details */}
                  <div className="bg-muted/30 rounded-lg p-3 mb-4">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span>{examDetails[exam.name as keyof typeof examDetails]?.duration || "N/A"}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="w-3 h-3 text-muted-foreground" />
                        <span>{examDetails[exam.name as keyof typeof examDetails]?.totalQuestions} Questions</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GraduationCap className="w-3 h-3 text-muted-foreground" />
                        <span className="truncate">{examDetails[exam.name as keyof typeof examDetails]?.qualification.split("|")[0]}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-muted-foreground" />
                        <span>{examDetails[exam.name as keyof typeof examDetails]?.negativeMarking}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {exam.features.map((feature, fidx) => (
                      <div key={fidx} className="flex items-center gap-2">
                        <CheckCircle2 className={`w-4 h-4 text-${exam.color}-600`} />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="text-xs text-muted-foreground">
                      View available tests and question sets
                    </div>
                    <Button asChild className={`cursor-pointer transition-none ${exam.color === "green" ? "bg-green-600 text-slate-950 hover:bg-green-600" : exam.color === "orange" ? "bg-orange-600 text-slate-950 hover:bg-orange-600" : exam.color === "purple" ? "bg-purple-600 text-white hover:bg-purple-600" : "bg-blue-600 text-white hover:bg-blue-600"}`}><Link href={exam.link}>
                        {exam.link === "#" ? "Coming Soon" : "Start Practicing →"}
                      </Link></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-16 px-4 md:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose CET TEST for Railway Exams?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Explore the platform features and currently available railway practice resources
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-background rounded-xl border hover:shadow-lg transition">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Answer review</h3>
                <p className="text-sm text-muted-foreground">Review your results on tests that provide answer analysis.</p>
              </div>
              <div className="text-center p-6 bg-background rounded-xl border hover:shadow-lg transition">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Practice questions</h3>
                <p className="text-sm text-muted-foreground">Browse the question sets currently available and check each one against your post-specific syllabus.</p>
              </div>
              <div className="text-center p-6 bg-background rounded-xl border hover:shadow-lg transition">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Official-source guidance</h3>
                <p className="text-sm text-muted-foreground">Use the current recruitment notice for final requirements and stages.</p>
              </div>
              <div className="text-center p-6 bg-background rounded-xl border hover:shadow-lg transition">
                <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Test availability</h3>
                <p className="text-sm text-muted-foreground">Check access details on each listed practice resource</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Complete RRB Exam Preparation</h2>
              <p className="text-muted-foreground mt-2">Everything you need to crack your Railway exam</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-muted/20 rounded-2xl">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Timed practice</h3>
                <p className="text-sm text-muted-foreground">Use test timers where available; CET TEST practice does not replace an official RRB exam.</p>
              </div>
              <div className="text-center p-6 bg-muted/20 rounded-2xl">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Timed Practice</h3>
                <p className="text-sm text-muted-foreground">Complete exams in real-time conditions with countdown timer</p>
              </div>
              <div className="text-center p-6 bg-muted/20 rounded-2xl">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Performance Analytics</h3>
                <p className="text-sm text-muted-foreground">Get detailed section-wise analysis and improvement suggestions</p>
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
              <p className="text-muted-foreground mt-2">Everything you need to know about Railway exams and our mock tests</p>
            </div>

            <div className="grid gap-4">
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">What is the age limit for RRB NTPC 2026?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Age limits, category relaxations and cut-off dates vary by RRB CEN and post. Check the current official notification for the recruitment you are applying to.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">How many stages are there in RRB ALP exam?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Selection stages, test counts and aptitude requirements are set by the relevant ALP CEN. Check the current RRB notification for the sequence and post-specific instructions.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">How many languages are RRB exams conducted in?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">The languages offered for a computer-based test are listed in its recruitment notice and application instructions. Check the applicable CEN before selecting a language.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">Can I attempt the mock tests multiple times?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Attempt rules vary by test. Check the access and retry details shown on the individual practice resource.</p>
              </div>
              <div className="p-6 bg-background rounded-2xl border">
                <h4 className="font-bold text-lg mb-2">Are the mock tests bilingual (Hindi/English)?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Language options depend on the selected practice test. Check its instructions before starting; the official RRB notice controls the examination language options.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-primary text-primary-foreground rounded-xl p-12 text-center">
            <Train className="w-12 h-12 mx-auto mb-4 opacity-90" />
            <h2 className="text-3xl font-bold mb-4">Ready to Crack Your Railway Exam?</h2>
            <p className="text-lg mb-8">Join learners and start your free preparation today</p>
            <Button asChild size="lg" variant="secondary" className="cursor-pointer"><Link href="/signup">
                Start Practicing for Free
              </Link></Button>
          </div>
        </section>

        <BatchOneSearchGuide path="/exams/railway"><Score path="/exams/railway" /></BatchOneSearchGuide>
        <FooterLinkFooter />
      </main>
    </>
  )
}
