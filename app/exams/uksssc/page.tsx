import BatchOneSearchGuide from "@/components/batch-one-search-guide";
import BatchOnePageSchema from "@/components/batch-one-page-schema"
import Score from "@/components/batch-one-score"
import { Metadata } from "next";
import { withPageMetadata } from "@/lib/seo-metadata";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  CheckCircle2,
  BookOpen,
  Users,
  Trophy,
  Phone,
  Mail,
  Instagram,
  Clock,
} from "lucide-react";
import FooterLinkNavbar from "@/components/footer-link-navbar";
import FooterLinkFooter from "@/components/footer-link-footer";

// ============================================
// SITE CONFIGURATION (matching root layout)
// ============================================
const SITE_URL = "https://cettest.site";
const INSTAGRAM_HANDLE = "cet__test";
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
const SUPPORT_EMAIL = "cettest.education@gmail.com";
const SUPPORT_PHONE = "+917291849546";

// ============================================
// SEO, AEO & GEO OPTIMIZED METADATA FOR UKSSSC
// ============================================
const baseMetadata: Metadata = {
  title:
    "UKSSSC & UKPSC Mock Tests 2026 | Uttarakhand Govt Exam Preparation Online | Free Practice",
  description:
    "Browse UKSSSC exam guides, Uttarakhand GK resources and the practice materials currently listed. Check each resource for availability and verify recruitment rules in the latest official notice.",

  keywords: [
    // Primary UKSSSC Exams
    "UKSSSC mock test 2026",
    "UKSSSC free online test series",
    "UKSSSC VDO mock test 2026",
    "UKSSSC VPDO preparation online",
    "Uttarakhand Patwari lekpal mock test",
    "UKSSSC Forest Guard practice set 2026",
    "Uttarakhand Police Constable mock test",
    "UKSSSC SI practice test online",
    "UKSSSC Group C online test hindi",
    "UKSSSC previous year question papers",
    "UKSSSC syllabus and exam pattern",

    // UKSSSC Junior Assistant
    "UKSSSC Kanisth Sahayak mock test 2026",
    "UKSSSC Junior Assistant preparation online",
    "UKSSSC Junior Assistant practice set",
    "UKSSSC Kanisth Sahayak previous year papers",
    "UKSSSC Junior Assistant vacancy 2026",
    "UKSSSC Kanisth Sahayak exam pattern",
    "UKSSSC Junior Assistant syllabus",

    // UKPSC Exams
    "UKPSC RO ARO mock test 2026",
    "UKPSC free online test series",
    "Uttarakhand PCS preparation",
    "UKPSC lecturer exam mock test",
    "UKPSC junior assistant practice test",

    // Uttarakhand Specific
    "Uttarakhand GK for competitive exams",
    "Uttarakhand history and culture quiz",
    "Uttarakhand current affairs 2026",
    "Uttarakhand geography mock test",
    "Uttarakhand government job preparation",

    // Question-based AEO keywords
    "how to crack UKSSSC exam in first attempt",
    "what is the syllabus of UKSSSC VDO",
    "best strategy for UKPSC preparation",
    "how many papers in UKSSSC exam",
    "what is the salary of UKSSSC Patwari",
    "how to prepare for Uttarakhand GK",
    "best free website for UKSSSC mock test",
    "UKSSSC exam pattern 2026",
    "how to apply for UKSSSC recruitment",
    "what is the age limit for UKSSSC",
    "is UKSSSC easy to crack",
    "how to get government job in Uttarakhand",
    "what is the salary of UKSSSC Kanisth Sahayak",

    // Generic
    "free mock test for Uttarakhand exams",
    "Uttarakhand state exam preparation 2026",
    "UKSSSC coaching free online",
  ],

  alternates: {
    canonical: "https://cettest.site/exams/uksssc",
  },

  openGraph: {
    title:
      "UKSSSC & UKPSC Mock Tests 2026 | Free Uttarakhand Exam Practice | CET TEST",
    description:
      "Boost your score in UKSSSC 2026 exams. Get free mock tests for VDO, Patwari, Forest Guard, Police, Junior Assistant (Kanisth Sahayak), and UKPSC with detailed solutions, performance analytics, and answer reviews.",
    url: "https://cettest.site/exams/uksssc",
    siteName: "CET TEST",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image-uksssc.png",
        width: 1200,
        height: 630,
        alt: "UKSSSC Mock Test 2026 - Free Uttarakhand Govt Exam Preparation",
      },
    ],
    emails: [SUPPORT_EMAIL],
    phoneNumbers: [SUPPORT_PHONE],
    countryName: "India",
  },

  twitter: {
    card: "summary_large_image",
    title: "UKSSSC Mock Tests 2026 | Crack Uttarakhand State Exams for Free",
    description:
      "Prepare with the best free UKSSSC & UKPSC mock tests, PYQs, and Uttarakhand GK. Start your success journey today!",
    images: ["/og-image-uksssc.png"],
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
};

export const metadata: Metadata = withPageMetadata(
  baseMetadata,
  "/exams/uksssc",
);

export default function UKSSCSPage() {
  // ============================================
  // UKSSSC EXAMS DATA
  // ============================================
  const exams = [
    {
      name: "UK VDO / VPDO",
      description:
        "Village Development Officer recruitment in Uttarakhand - Group C post",
      link: "/uksssc-vdo-syllabus",
      features: [
        "Available practice resources",
        "Listed previous-year papers",
        "Subject-wise revision topics",
        "Uttarakhand GK focus",
      ],
      examCode: "UKSSSC VDO",
    },
    {
      name: "Patwari / Lekhpal",
      description:
        "Land record and revenue department positions in Uttarakhand",
      link: "/mock-test/uttarakhand",
      features: [
        "Check available Patwari practice resources",
        "Review the applicable recruitment notice",
        "Uttarakhand GK topics",
        "Post-specific requirements apply",
      ],
      examCode: "UKSSSC Patwari",
    },
    {
      name: "Forest Guard",
      description: "Uttarakhand forest department recruitment - Group C",
      link: "/mock-test/uttarakhand",
      features: [
        "Check available Forest Guard practice resources",
        "Topic-wise revision",
        "Check current notice for PET/PST rules",
        "Post-specific requirements apply",
      ],
      examCode: "UKSSSC Forest Guard",
    },
    {
      name: "Uttarakhand Police",
      description: "Police Constable & SI recruitment in Uttarakhand",
      link: "/mock-test/uttarakhand",
      features: [
        "Available Mock Tests",
        "Previous Year Papers",
        "Expert Explanations",
        "Instant Results",
      ],
      examCode: "Uttarakhand Police",
    },
    {
      name: "Kanisth Sahayak (Junior Assistant)",
      description:
        "Junior Assistant recruitment in Uttarakhand government departments - Group C post",
      link: "/mock-test/uttarakhand",
      features: [
        "Check available Junior Assistant resources",
        "Uttarakhand GK topics",
        "Check notice for typing requirements",
        "Post-specific rules apply",
      ],
      examCode: "UKSSSC Junior Assistant",
    },
    {
      name: "UKSSSC Group C",
      description:
        "Various Group C posts including Junior Assistant, Clerk, Accountant",
      link: "/mock-test/uttarakhand",
      features: [
        "Available Mock Tests",
        "Sectional Tests",
        "Full-Length Exams",
        "Progress Tracking",
      ],
      examCode: "UKSSSC Group C",
    },
    {
      name: "UKPSC RO / ARO",
      description:
        "Review Officer & Assistant Review Officer - Uttarakhand PSC",
      link: "/mock-test/uttarakhand",
      features: [
        "Available Mock Tests",
        "Mains Practice",
        "Interview Guide",
        "Current Affairs",
      ],
      examCode: "UKPSC RO/ARO",
    },
  ];


  return (
        <>
      
      
      

      <main id="study" tabIndex={-1} className="min-h-screen bg-gradient-to-b from-background to-muted/50">
      <a href="#study" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:z-[60] focus:bg-background focus:p-4">Skip to study guide</a>
      <BatchOnePageSchema path="/exams/uksssc" />
        <FooterLinkNavbar />

        {/* ===== Hero Section ===== */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4">
              <span>🇮🇳</span>
              <span>Uttarakhand State Exams</span>
            </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              UKSSSC Free Mock Tests and Uttarakhand GK
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Find UKSSSC mock tests by post, including Kanisth Sahayak (Junior Assistant), VDO and Group C where listed. Open a test marked free, review your answers and revise Uttarakhand GK. Check the official syllabus for your post.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <Button asChild size="lg" className="gap-2 cursor-pointer"><Link href="/mock-test/uttarakhand">
                  <CheckCircle2 className="w-5 h-5" />
                  Browse Free UKSSSC Mock Tests
                </Link></Button>
              <Button asChild variant="outline" size="lg" className="cursor-pointer"><Link href="#exams">
                  View All Exams
                </Link></Button>
            </div>
          </div>
        </section>

        {/* ===== Exams Grid ===== */}
        <section id="exams" className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Uttarakhand UKSSSC & UKPSC Exam Categories
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Browse the listed guides and practice resources. Check the official notice for current post-specific exam rules.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exams.map((exam, idx) => (
                <div
                  key={idx}
                  className="bg-background rounded-lg p-6 border hover:shadow-lg transition-shadow"
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold mb-2">{exam.name}</h3>
                    <p className="text-muted-foreground text-sm">
                      {exam.description}
                    </p>
                  </div>
                  <div className="space-y-2 mb-6">
                    {exam.features.map((feature, fidx) => (
                      <div key={fidx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild className="w-full cursor-pointer"><Link href={exam.link}>Start Practicing</Link></Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Uttarakhand GK Section (Geo-specific) ===== */}
        <section className="py-16 px-4 md:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Uttarakhand GK for Competitive Exams
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Master Uttarakhand-specific general knowledge with our dedicated
                question banks
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Uttarakhand History",
                "Uttarakhand Culture",
                "Uttarakhand Geography",
                "Rivers & Dams",
                "National Parks",
                "Current Affairs",
                "Uttarakhand Polity",
                "Uttarakhand Economy",
              ].map((topic, idx) => (
                <Button asChild
                    variant="outline"
                    className="w-full hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  ><Link key={idx} href={`/mock-test`}>
                    {topic}
                  </Link></Button>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Why Choose Section ===== */}
        <section className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Why Choose CET TEST for UKSSSC Preparation?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <Trophy className="w-12 h-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Latest Exam Pattern</h3>
                <p className="text-sm text-muted-foreground">
                  Check test coverage and current notice
                </p>
              </div>
              <div className="text-center">
                <BookOpen className="w-12 h-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Uttarakhand Focus</h3>
                <p className="text-sm text-muted-foreground">
                  State-specific GK coverage
                </p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Performance Review</h3>
                <p className="text-sm text-muted-foreground">
                  Review your test attempts
                </p>
              </div>
              <div className="text-center">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Detailed Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Track your weak areas
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== AEO: FAQ Section ===== */}
        <section className="py-16 px-4 md:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Frequently Asked Questions - UKSSSC Exam
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Where should I check UKSSSC eligibility and syllabus?",
                  a: "Eligibility, age limits, syllabus, selection stages and pay vary by post and recruitment cycle. Check the corresponding UKSSSC advertisement and any corrigendum before applying.",
                },
                {
                  q: "What practice resources are listed on CET TEST?",
                  a: "This page links to exam guides, Uttarakhand GK material and the practice resources currently listed. Check each item for its exam, source, language and access requirements.",
                },
                {
                  q: "Are all UKSSSC previous-year papers official?",
                  a: "Only treat a file as an official past paper when its post, year and source are clearly identified. Practice sets and mock questions are not official papers.",
                },
                {
                  q: "Does every UKSSSC exam use the same negative-marking rule?",
                  a: "No. Marking rules can differ by examination and recruitment cycle. Check the current post-specific notification rather than applying one rule to every UKSSSC test.",
                },
                {
                  q: "How should I prepare Uttarakhand GK?",
                  a: "Use the subject list in your current recruitment syllabus to guide revision of Uttarakhand history, geography, culture, governance and relevant current affairs. Verify changing facts with primary sources.",
                },
                {
                  q: "Can UKSSSC practice tests be taken in Hindi?",
                  a: "Language options depend on the individual practice resource. Check its details before starting; the recruitment notice controls the official examination language.",
                },
                {
                  q: "How can I find current UKSSSC recruitment dates?",
                  a: "Check the latest notices on the official UKSSSC website. Do not rely on projected dates or older summaries for application, examination or result deadlines.",
                },
                {
                  q: "What salary does a UKSSSC recruit receive?",
                  a: "Pay depends on the post, pay level and applicable allowances. Refer to the pay details in the specific official recruitment notice; a single salary figure does not apply to every post.",
                },
              ].map((faq, idx) => (
                <div key={idx} className="bg-background rounded-lg p-5 border">
                  <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA Section ===== */}
        <section className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Crack Your UKSSSC Exam?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join Uttarakhand aspirants and start your free preparation
              today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="gap-2 cursor-pointer"><Link href="/signup">
                  Start Practicing for Free
                </Link></Button>
              <Button asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 border-white/20 cursor-pointer"
                ><Link href={INSTAGRAM_URL} target="_blank">
                  <Instagram className="w-4 h-4 mr-2" />
                  Follow @{INSTAGRAM_HANDLE}
                </Link></Button>
            </div>
          </div>
        </section>
        <BatchOneSearchGuide path="/exams/uksssc"><Score path="/exams/uksssc" /></BatchOneSearchGuide>
        <FooterLinkFooter />
      </main>
    </>
  );
}
