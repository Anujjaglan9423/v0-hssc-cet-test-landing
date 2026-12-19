// import type { Metadata } from "next"
// import Link from "next/link"
// import type { LucideIcon } from "lucide-react"
// import {
//   ArrowRight, BookOpen, BookOpenCheck, ChevronRight,
//   ClipboardList, FileText, GraduationCap, Landmark, Mountain,
//   Newspaper, ShieldCheck, TrainFront, Trophy,
// } from "lucide-react"
// import FooterLinkNavbar from "@/components/footer-link-navbar"
// import FooterLinkFooter from "@/components/footer-link-footer"
// import AdPlacement from "@/components/ad-placement"

// const SITE_URL = "https://cettest.site"
// const PATH = "/study-materials-hub"
// const PAGE_URL = `${SITE_URL}${PATH}`

// export const metadata: Metadata = {
//   title: "Free Study Material for HSSC CET, SSC, Railway & UKSSSC",
//   description:
//     "Explore government exam study resources for Haryana HSSC CET, SSC, Railway RRB and Uttarakhand UKSSSC. Find syllabus guides, current affairs, Haryana GK and practice tests.",
//   alternates: { canonical: PAGE_URL },
//   openGraph: {
//     type: "website",
//     url: PAGE_URL,
//     siteName: "CET TEST",
//     title: "Government Exam Study Material | CET TEST",
//     description: "Explore HSSC CET, SSC, Railway and UKSSSC study guides, syllabus resources, current affairs and Haryana GK.",
//   },
//   twitter: { card: "summary", title: "Government Exam Study Material | CET TEST" },
//   robots: { index: true, follow: true },
// }

// type Resource = {
//   title: string
//   description: string
//   href: string
//   icon: LucideIcon
//   label: string
// }

// // Keep these links in sync with the actual routes in your app.
// const examGuides: Resource[] = [
//   { title: "Haryana HSSC CET", description: "Explore Haryana CET and HSSC exam preparation resources.", href: "/exams/hssc-cet", icon: GraduationCap, label: "Haryana exams" },
//   { title: "SSC Exams", description: "Find preparation guidance for SSC competitive examinations.", href: "/exams/ssc", icon: ClipboardList, label: "Central exams" },
//   { title: "Railway RRB", description: "Explore Railway recruitment exam preparation resources.", href: "/exams/railway", icon: TrainFront, label: "Railway exams" },
//   { title: "Uttarakhand UKSSSC", description: "Prepare with resources relevant to Uttarakhand recruitment exams.", href: "/exams/uksssc", icon: Mountain, label: "Uttarakhand exams" },
// ]

// const studySections: Resource[] = [
//   { title: "Exam Syllabus", description: "Start with subjects, topics and syllabus guidance before planning your revision.", href: "/syllabus", icon: FileText, label: "Plan your preparation" },
//   { title: "Current Affairs", description: "Browse current-affairs coverage and identify topics relevant to your examination.", href: "/current-affairs", icon: Newspaper, label: "Stay informed" },
//   { title: "Haryana GK", description: "Review Haryana history, geography, culture and other state-focused topics.", href: "/haryana-gk", icon: Landmark, label: "State knowledge" },
//   { title: "Asian Games 2026", description: "Explore the Asian Games 2026 topic page for exam-focused sports current affairs.", href: "/study-materials-hub/asian-games-2026", icon: Trophy, label: "Featured topic" },
//   { title: "September 2026 Current Affairs", description: "Revise September 2026 news, government schemes, economy, science, environment and international affairs with topic-wise notes and practice MCQs.", href: "/current-affairs/september-2026", icon: Newspaper, label: "Monthly current affairs" },
// ]

// const steps = [
//   { number: "01", title: "Check your syllabus", description: "Identify the topics that apply to your target exam. Refer to the recruiting body's official notification for the final syllabus." },
//   { number: "02", title: "Study topic by topic", description: "Build fundamentals, revise general knowledge and follow current affairs relevant to the exam." },
//   { number: "03", title: "Practise and review", description: "Attempt timed mock tests, review incorrect answers and focus on topics that need improvement." },
// ]

// const faqItems = [
//   { question: "Which exams are covered by the study materials hub?", answer: "The hub links to resources for Haryana HSSC CET, SSC, Railway RRB and Uttarakhand UKSSSC exams, alongside general syllabus, current affairs and Haryana GK pages." },
//   { question: "Where should I start my government exam preparation?", answer: "Begin with the official syllabus for your chosen exam. Then create a topic-wise study plan, revise regularly and use practice tests to check your understanding." },
//   { question: "Can I practise mock tests on CET TEST?", answer: "Yes. Visit the mock tests section to browse available exams. The first test in each exam section can be attempted without signing up; additional tests require a free account." },
//   { question: "Is the syllabus on this site an official notification?", answer: "No. CET TEST is a preparation resource. Always verify eligibility, dates, exam pattern and syllabus details with the relevant official recruitment authority." },
// ]

// function ResourceCard({ resource, number }: { resource: Resource; number?: string }) {
//   const Icon = resource.icon
//   return (
//     <Link href={resource.href} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
//       <div className="mb-6 flex items-start justify-between gap-3">
//         <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary"><Icon className="h-6 w-6" aria-hidden="true" /></span>
//         {number && <span className="text-xs font-semibold tracking-widest text-muted-foreground">{number}</span>}
//       </div>
//       <span className="text-xs font-semibold uppercase tracking-widest text-primary">{resource.label}</span>
//       <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{resource.title}</h3>
//       <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{resource.description}</p>
//       <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">Explore resource <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" /></span>
//     </Link>
//   )
// }

// export default function StudyMaterialsHubPage() {
//   const structuredData = {
//     "@context": "https://schema.org",
//     "@graph": [
//       {
//         "@type": "WebPage",
//         "@id": `${PAGE_URL}#webpage`,
//         url: PAGE_URL,
//         name: "Government Exam Study Material | CET TEST",
//         description: metadata.description,
//         inLanguage: "en-IN",
//       },
//       {
//         "@type": "BreadcrumbList",
//         "@id": `${PAGE_URL}#breadcrumb`,
//         itemListElement: [
//           { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
//           { "@type": "ListItem", position: 2, name: "Study Materials Hub", item: PAGE_URL },
//         ],
//       },
//       {
//         "@type": "ItemList",
//         name: "Government exam preparation guides",
//         itemListElement: examGuides.map((exam, index) => ({
//           "@type": "ListItem",
//           position: index + 1,
//           name: exam.title,
//           url: `${SITE_URL}${exam.href}`,
//         })),
//       },
//     ],
//   }

//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
//       <FooterLinkNavbar />
//       <main id="main-content" className="pb-20 pt-24 sm:pt-28">
//         <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
//           <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
//             <Link href="/" className="hover:text-foreground focus-visible:underline">Home</Link>
//             <ChevronRight className="h-3 w-3" aria-hidden="true" />
//             <span aria-current="page" className="text-foreground">Study Materials</span>
//           </nav>

//           <header className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-indigo-400 px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
//             <div className="relative z-10 max-w-3xl">
//               <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200">
//                 <BookOpenCheck className="h-4 w-4" aria-hidden="true" /> Government exam preparation
//               </span>
//               <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-tight">Study Material for HSSC CET, SSC, Railway &amp; UKSSSC</h1>
//               <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">Explore exam guides, syllabus resources, current affairs and general knowledge in one organized place. Build a practical study plan and practise at your own pace.</p>
//               <div className="mt-8 flex flex-wrap gap-3">
//                 <Link href="#exam-guides" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore exam guides <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
//                 <Link href="/mock-test" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Browse free mock tests</Link>
//               </div>
//             </div>
//           </header>

//           <section id="exam-guides" aria-labelledby="exam-heading" className="scroll-mt-24 py-14 sm:py-20">
//             <div className="mb-8 max-w-3xl">
//               <p className="text-xs font-semibold uppercase tracking-widest text-primary">Study library</p>
//               <h2 id="resources-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">Essential preparation resources</h2>
//               <p className="mt-3 text-base leading-7 text-muted-foreground">Use these sections to understand the syllabus, revise important topics and follow relevant updates.</p>
//             </div>
//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               {studySections.map((section, index) => <ResourceCard key={section.href} resource={section} number={String(index + 1).padStart(2, "0")} />)}
//             </div>
//           </section>

//           <section aria-labelledby="resources-heading" className="border-t border-border py-14 sm:py-20">
//             <div className="mb-8 max-w-3xl">
//               <p className="text-xs font-semibold uppercase tracking-widest text-primary">Explore by examination</p>
//               <h2 id="exam-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">Choose the exam you're preparing for</h2>
//               <p className="mt-3 text-base leading-7 text-muted-foreground">Start with exam-specific guidance, then use the syllabus and practice resources that match your target recruitment examination.</p>
//             </div>
//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//               {examGuides.map((exam, index) => <ResourceCard key={exam.href} resource={exam} number={String(index + 1).padStart(2, "0")} />)}
//             </div>

//           </section>

//           <section aria-labelledby="plan-heading" className="rounded-3xl border border-border bg-muted/30 px-6 py-10 sm:px-10 sm:py-12">
//             <div className="max-w-3xl">
//               <p className="text-xs font-semibold uppercase tracking-widest text-primary">Preparation roadmap</p>
//               <h2 id="plan-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">How to use these study materials</h2>
//               <p className="mt-3 leading-7 text-muted-foreground">A consistent routine works best when it follows your exam's actual syllabus and gives you time to practise and review.</p>
//             </div>
//             <div className="mt-8 grid gap-6 md:grid-cols-3">
//               {steps.map((step) => (
//                 <div key={step.number} className="rounded-2xl border border-border bg-card p-6">
//                   <span className="text-sm font-bold text-primary">{step.number}</span>
//                   <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
//                   <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.description}</p>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-7 flex items-start gap-3 text-sm leading-7 text-muted-foreground">
//               <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
//               <p>Exam dates, eligibility rules, patterns and syllabus requirements may change. Always confirm them on the relevant official recruitment website.</p>
//             </div>
//           </section>
//         </div>

//         <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
//           <AdPlacement className="my-4" />
//         </div>

//         <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
//           <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl py-10 sm:py-14">
//             <div className="mb-8">
//               <p className="text-xs font-semibold uppercase tracking-widest text-primary">Helpful answers</p>
//               <h2 id="faq-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Frequently asked questions</h2>
//             </div>
//             <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
//               {faqItems.map((item) => (
//                 <details key={item.question} className="group px-5 py-5 sm:px-7">
//                   <summary className="cursor-pointer rounded-sm pr-4 text-base font-semibold leading-7 marker:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">{item.question}</summary>
//                   <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{item.answer}</p>
//                 </details>
//               ))}
//             </div>
//           </section>

//           <section aria-labelledby="cta-heading" className="mt-6 flex flex-col gap-5 rounded-2xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
//             <div className="max-w-xl">
//               <div className="flex items-center gap-2 text-sm font-medium text-primary"><BookOpen className="h-4 w-4" aria-hidden="true" /> Put your preparation into practice</div>
//               <h2 id="cta-heading" className="mt-2 text-2xl font-bold tracking-tight">Ready to test what you've learned?</h2>
//               <p className="mt-2 text-sm leading-7 text-muted-foreground">Browse available mock tests and attempt the first test in an exam section without registration.</p>
//             </div>
//             <Link href="/mock-test" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">Explore mock tests <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
//           </section>
//         </div>
//       </main>
//       <FooterLinkFooter />
//     </div>
//   )
// }

import type { Metadata } from "next"
import { withPageMetadata } from "@/lib/seo-metadata"

import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import {
  ArrowRight, BookOpen, BookOpenCheck, ChevronRight,
  ClipboardList, FileText, GraduationCap, Landmark, Mountain,
  Newspaper, ShieldCheck, TrainFront, Trophy,
} from "lucide-react"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"
import AdPlacement from "@/components/ad-placement"
import StudySourceWorkflow from "@/components/study-source-workflow"

const SITE_URL = "https://cettest.site"
const PATH = "/study-materials-hub"
const PAGE_URL = `${SITE_URL}${PATH}`

export const metadata: Metadata = withPageMetadata(
  {
    title: "Government Exam Study Materials and Syllabus Guides",
    description:
      "Find syllabus guides, current-affairs notes, Haryana GK chapters and exam preparation resources in one place. Use official notices for current recruitment rules.",
  },
  PATH,
);

type Resource = {
  title: string
  description: string
  href: string
  icon: LucideIcon
  label: string
}

// Keep these links in sync with the actual routes in your app.
const examGuides: Resource[] = [
  { title: "Haryana HSSC CET", description: "Explore Haryana CET and HSSC exam preparation resources.", href: "/exams/hssc-cet", icon: GraduationCap, label: "Haryana exams" },
  { title: "SSC Exams", description: "Find preparation guidance for SSC competitive examinations.", href: "/exams/ssc", icon: ClipboardList, label: "Central exams" },
  { title: "Railway RRB", description: "Explore Railway recruitment exam preparation resources.", href: "/exams/railway", icon: TrainFront, label: "Railway exams" },
  { title: "Uttarakhand UKSSSC", description: "Prepare with resources relevant to Uttarakhand recruitment exams.", href: "/exams/uksssc", icon: Mountain, label: "Uttarakhand exams" },
]

const studySections: Resource[] = [
  { title: "Exam Syllabus", description: "Start with subjects, topics and syllabus guidance before planning your revision.", href: "/syllabus", icon: FileText, label: "Plan your preparation" },
  { title: "Current Affairs", description: "Browse current-affairs coverage and identify topics relevant to your examination.", href: "/current-affairs", icon: Newspaper, label: "Stay informed" },
  { title: "Haryana GK", description: "Review Haryana history, geography, culture and other state-focused topics.", href: "/haryana-gk", icon: Landmark, label: "State knowledge" },
  { title: "Asian Games 2026", description: "Explore the Asian Games 2026 topic page for exam-focused sports current affairs.", href: "/study-materials-hub/asian-games-2026", icon: Trophy, label: "Featured topic" },
  { title: "September 2026 Current Affairs", description: "Revise September 2026 news, government schemes, economy, science, environment and international affairs with topic-wise notes and practice MCQs.", href: "/current-affairs/september-2026", icon: Newspaper, label: "Monthly current affairs" },
  { title: "Uttarakhand Current Affairs 2026", description: "उत्तराखंड करेंट अफेयर्स 2026 — Read 300 bilingual MCQs from January to October 2026 with answers, explanations and monthly chapters for UKPSC, UKSSSC and UKPCS exams.", href: "/current-affairs/uttarakhand-current-affairs-2026", icon: Mountain, label: "Uttarakhand · State current affairs" },
]

const steps = [
  { number: "01", title: "Check your syllabus", description: "Identify the topics that apply to your target exam. Refer to the recruiting body's official notification for the final syllabus." },
  { number: "02", title: "Study topic by topic", description: "Build fundamentals, revise general knowledge and follow current affairs relevant to the exam." },
  { number: "03", title: "Practise and review", description: "Attempt timed mock tests, review incorrect answers and focus on topics that need improvement." },
]

const faqItems = [
  { question: "Where can I study Uttarakhand Current Affairs 2026 for UKPSC and UKSSSC?", answer: "The Uttarakhand Current Affairs 2026 digital study book includes 300 Hindi and English MCQs covering January to October 2026, with answers, explanations, monthly chapters and practice mode." },
  { question: "Which exams are covered by the study materials hub?", answer: "The hub links to resources for Haryana HSSC CET, SSC, Railway RRB and Uttarakhand UKSSSC exams, alongside general syllabus, current affairs, Uttarakhand Current Affairs 2026 and Haryana GK pages." },
  { question: "Where should I start my government exam preparation?", answer: "Begin with the official syllabus for your chosen exam. Then create a topic-wise study plan, revise regularly and use practice tests to check your understanding." },
  { question: "Can I practise mock tests on CET TEST?", answer: "Yes. Visit the mock tests section to browse available exams. The first test in each exam section can be attempted without signing up; additional tests require a free account." },
  { question: "Is the syllabus on this site an official notification?", answer: "No. CET TEST is a preparation resource. Always verify eligibility, dates, exam pattern and syllabus details with the relevant official recruitment authority." },
]

function ResourceCard({ resource, number }: { resource: Resource; number?: string }) {
  const Icon = resource.icon
  return (
    <Link href={resource.href} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
      <div className="mb-6 flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary"><Icon className="h-6 w-6" aria-hidden="true" /></span>
        {number && <span className="text-xs font-semibold tracking-widest text-muted-foreground">{number}</span>}
      </div>
      <span className="text-xs font-semibold uppercase tracking-widest text-primary">{resource.label}</span>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{resource.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{resource.description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">Explore resource <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" /></span>
    </Link>
  )
}

export default function StudyMaterialsHubPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Government Exam Study Material | CET TEST",
        description: metadata.description,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Study Materials Hub", item: PAGE_URL },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${PAGE_URL}#study-resources`,
        name: "Government exam study resources",
        itemListElement: studySections.map((resource, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: resource.title,
          url: `${SITE_URL}${resource.href}`,
        })),
      },
      {
        "@type": "ItemList",
        name: "Government exam preparation guides",
        itemListElement: examGuides.map((exam, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: exam.title,
          url: `${SITE_URL}${exam.href}`,
        })),
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <FooterLinkNavbar />
      <main id="main-content" className="pb-20 pt-24 sm:pt-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground focus-visible:underline">Home</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span aria-current="page" className="text-foreground">Study Materials</span>
          </nav>

          <header className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-indigo-400 px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
            <div className="relative z-10 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" /> Government exam preparation
              </span>
              <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-tight">Study Material for HSSC CET, SSC, Railway &amp; UKSSSC</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">Explore exam guides, syllabus resources, current affairs and general knowledge in one organized place. Build a practical study plan and practise at your own pace.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#exam-guides" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore exam guides <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <Link href="/mock-test" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Browse free mock tests</Link>
              </div>
            </div>
          </header>

          <section id="study-resources" aria-labelledby="resources-heading" className="scroll-mt-24 py-14 sm:py-20">
            <div className="mb-8 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Study library</p>
              <h2 id="resources-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">Essential preparation resources</h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">Use these sections to understand the syllabus, revise important topics and follow relevant updates.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {studySections.map((section, index) => <ResourceCard key={section.href} resource={section} number={String(index + 1).padStart(2, "0")} />)}
            </div>
          </section>

          <section id="exam-guides" aria-labelledby="exam-heading" className="scroll-mt-24 border-t border-border py-14 sm:py-20">
            <div className="mb-8 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Explore by examination</p>
              <h2 id="exam-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">Choose the exam you're preparing for</h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">Start with exam-specific guidance, then use the syllabus and practice resources that match your target recruitment examination.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {examGuides.map((exam, index) => <ResourceCard key={exam.href} resource={exam} number={String(index + 1).padStart(2, "0")} />)}
            </div>

          </section>

          <StudySourceWorkflow />

          <section aria-labelledby="revision-workshop-heading" className="border-t border-border py-10 sm:py-14">
            <h2 id="revision-workshop-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Build your revision notebook</h2>
            <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Turn a chapter into notes and a short self-test. These original examples demonstrate the method; use topics from your own exam syllabus.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <h3 className="text-lg font-semibold">Math: convert a formula into a question</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">Write the average rule: total ÷ count. Close your notes and solve a variation.</p>
                <p className="mt-3 font-medium">The average of five marks is 18. Four marks are 12, 16, 20 and 22. Find the fifth.</p>
                <details className="mt-3 rounded-lg border border-border p-3 text-sm">
                  <summary className="cursor-pointer font-semibold text-primary">Check the solution</summary>
                  <p className="mt-2 leading-6">The total is 5 × 18 = 90. The known marks sum to 70, so the fifth mark is 20. Do not average only the four known marks.</p>
                </details>
                <Link href="/mock-test" className="mt-4 inline-block text-sm font-semibold text-primary underline">Practise more questions</Link>
              </article>
              <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <h3 className="text-lg font-semibold">General knowledge: verify facts and dates</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">Record each current-affairs event, organisation, date and source. In geography, record a location and why it matters rather than memorising only a place name.</p>
                <p className="mt-3 font-medium">If two sources report different numbers for an event, which should your notebook use?</p>
                <details className="mt-3 rounded-lg border border-border p-3 text-sm">
                  <summary className="cursor-pointer font-semibold text-primary">Check the reasoning</summary>
                  <p className="mt-2 leading-6">Check whether they cover the same period and definition. Prefer the relevant primary publication, note its date, and record unresolved differences rather than guessing.</p>
                </details>
                <Link href="/current-affairs" className="mt-4 inline-block text-sm font-semibold text-primary underline">Explore current-affairs notes</Link>
              </article>
            </div>
            <div className="mt-5 rounded-xl border border-border bg-muted/30 p-5">
              <h3 className="font-semibold">A sample 60-minute revision session</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                <li>Spend 15 minutes recalling yesterday’s topic without looking at notes.</li>
                <li>Spend 20 minutes reading a new syllabus topic and writing three recall questions.</li>
                <li>Spend 15 minutes solving questions from that topic; mark uncertain answers.</li>
                <li>Use the final 10 minutes to correct mistakes and choose the next topic. Review missed questions again after two or three days.</li>
              </ol>
              <p className="mt-3 text-sm text-muted-foreground">Adapt this sample routine to your schedule and exam stage.</p>
            </div>
          </section>

          <section aria-labelledby="plan-heading" className="rounded-3xl border border-border bg-muted/30 px-6 py-10 sm:px-10 sm:py-12">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Preparation roadmap</p>
              <h2 id="plan-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">How to use these study materials</h2>
              <p className="mt-3 leading-7 text-muted-foreground">A consistent routine works best when it follows your exam's actual syllabus and gives you time to practise and review.</p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <div key={step.number} className="rounded-2xl border border-border bg-card p-6">
                  <span className="text-sm font-bold text-primary">{step.number}</span>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex items-start gap-3 text-sm leading-7 text-muted-foreground">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p>Exam dates, eligibility rules, patterns and syllabus requirements may change. Always confirm them on the relevant official recruitment website.</p>
            </div>
          </section>
        </div>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <AdPlacement className="my-4" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl py-10 sm:py-14">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Helpful answers</p>
              <h2 id="faq-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Frequently asked questions</h2>
            </div>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {faqItems.map((item) => (
                <details key={item.question} className="group px-5 py-5 sm:px-7">
                  <summary className="cursor-pointer rounded-sm pr-4 text-base font-semibold leading-7 marker:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">{item.question}</summary>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{item.answer}</p>
                  {item.question === "Where can I study Uttarakhand Current Affairs 2026 for UKPSC and UKSSSC?" && (
                    <Link href="/current-affairs/uttarakhand-current-affairs-2026" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Read Uttarakhand Current Affairs 2026 <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  )}
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="cta-heading" className="mt-6 flex flex-col gap-5 rounded-2xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-sm font-medium text-primary"><BookOpen className="h-4 w-4" aria-hidden="true" /> Put your preparation into practice</div>
              <h2 id="cta-heading" className="mt-2 text-2xl font-bold tracking-tight">Ready to test what you've learned?</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">Browse available mock tests and attempt the first test in an exam section without registration.</p>
            </div>
            <Link href="/mock-test" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">Explore mock tests <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </section>
        </div>
      </main>
      <FooterLinkFooter />
    </div>
  )
}

