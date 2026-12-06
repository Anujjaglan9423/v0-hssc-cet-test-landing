import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, ClipboardList, FileText, GraduationCap, Target } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ExamsSection from "@/components/exams-section"
import EditorialStandards, { ExamDisclaimer } from "@/components/editorial-standards"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { withPageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = withPageMetadata(
  {
    title: "Government Exam Preparation | Haryana, UKSSSC, SSC, Railway & Banking",
    description: "Choose Haryana, Uttarakhand, SSC, Railway or Banking exam preparation. Explore available mock tests, syllabus guides, Haryana GK and HSSC/UKSSSC previous-year papers on CET TEST.",
  },
  "/exams",
)

const guides = [
  { title: "Haryana exam guides", description: "HSSC CET Group C and D, Haryana Police and Haryana GK preparation.", href: "/exams/haryana", icon: GraduationCap },
  { title: "Uttarakhand exam guides", description: "UKSSSC VDO, Police Constable and post-wise syllabus references.", href: "/exams/uksssc", icon: BookOpen },
  { title: "SSC exam guides", description: "CGL, CHSL, MTS and other SSC exam preparation resources.", href: "/exams/ssc", icon: ClipboardList },
  { title: "Railway exam guides", description: "RRB NTPC, Group D, ALP and Technician preparation resources.", href: "/exams/railway", icon: Target },
  { title: "Banking practice tests", description: "Browse available banking practice tests in the IBPS, SBI and RBI category.", href: "/mock-test/bank", icon: ClipboardList },
] as const

const resources = [
  { title: "Exam syllabus", description: "Find exam-specific syllabus guides and check the applicable notification.", href: "/syllabus", icon: BookOpen },
  { title: "HSSC & UKSSSC previous-year papers", description: "Browse the available topic-wise and subject-wise PDF library.", href: "/previous-year-papers", icon: FileText },
  { title: "Haryana GK", description: "Read chapter-wise Haryana general knowledge notes in Hindi and English.", href: "/haryana-gk", icon: GraduationCap },
] as const

export default function ExamsPage() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-background focus:p-3">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="min-h-screen scroll-mt-24 bg-background pt-24">
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background px-4 py-12 sm:px-6 md:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10">
              <Target aria-hidden="true" className="size-8 text-primary" />
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Government Exam <span className="text-primary">Preparation</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-7 text-muted-foreground">Choose your exam category to explore available mock tests, syllabus guides and study resources for Haryana, Uttarakhand, SSC, Railway and Banking exams.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="min-h-11 gap-2"><Link href="#exams">Choose your exam <ArrowRight aria-hidden="true" className="size-4" /></Link></Button>
              <Button asChild size="lg" variant="outline" className="min-h-11"><Link href="/syllabus">Explore syllabus</Link></Button>
            </div>
          </div>
        </section>

        <ExamsSection layout="grid" />

        <section aria-labelledby="exam-guides" className="px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 id="exam-guides" className="text-2xl font-bold tracking-tight sm:text-3xl">Exam guides & preparation resources</h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">Read the available exam guides before choosing your practice tests. Check the relevant official recruitment notice for current rules.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map(({ title, description, href, icon: Icon }) => (
                <Link key={href} href={href} className="group rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <Card className="h-full rounded-2xl py-0 transition-shadow hover:border-primary/40 hover:shadow-md">
                    <CardContent className="flex h-full flex-col gap-3 p-5">
                      <div className="flex items-center gap-3"><div className="rounded-xl bg-primary/10 p-3"><Icon aria-hidden="true" className="size-5 text-primary" /></div><h3 className="text-lg font-bold">{title}</h3></div>
                      <p className="flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
                      <span className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">Explore resource <ArrowRight aria-hidden="true" className="size-4" /></span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="study-resources" className="bg-muted/30 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 id="study-resources" className="text-2xl font-bold tracking-tight sm:text-3xl">Study materials</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {resources.map(({ title, description, href, icon: Icon }) => (
                <Card key={href} className="h-full rounded-2xl py-0"><CardContent className="flex h-full flex-col gap-3 p-5">
                  <Icon aria-hidden="true" className="size-7 text-primary" />
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
                  <Link href={href} className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">View resource <ArrowRight aria-hidden="true" className="size-4" /></Link>
                </CardContent></Card>
              ))}
            </div>
          </div>
        </section>

        <EditorialStandards />
        <div className="py-8"><ExamDisclaimer /></div>

        <section className="bg-primary/5 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to start practising?</h2>
            <p className="mt-3 leading-7 text-muted-foreground">Browse available tests, choose your subject and review your performance after attempting a test.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="min-h-11"><Link href="/mock-test">Browse mock tests <ArrowRight aria-hidden="true" className="size-4" /></Link></Button>
              <Button asChild size="lg" variant="outline" className="min-h-11"><Link href="/signup">Create free account</Link></Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
