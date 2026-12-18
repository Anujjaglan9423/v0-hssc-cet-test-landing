import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, CalendarDays, FileText, ShieldCheck, BookOpen } from "lucide-react"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import Footer from "@/components/footer"
import { getExamAlert } from "@/lib/exam-alerts"
import { detailFields, examAlertPath } from "@/lib/exam-alert-details"
import { withPageMetadata } from "@/lib/seo-metadata"

export const dynamic = "force-dynamic"
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const alert = await getExamAlert(slug)
  if (!alert) return { title: "Notification not found", robots: { index: false, follow: true } }
  const meta = withPageMetadata({
    title: alert.title,
    description: alert.details?.summary ?? "Recruitment notice reference. Verified details are pending editorial review.",
  }, examAlertPath(alert.slug))
  // Reference-only pages remain available to candidates, but aren't search landing pages.
  if (!alert.details) meta.robots = { index: false, follow: true, googleBot: { index: false, follow: true } }
  return meta
}

const authorityLinks: Record<string, string> = {
  HSSC: "https://hssc.gov.in/", HPSC: "https://hpsc.gov.in/",
  SSC: "https://ssc.gov.in/", UKSSSC: "https://sssc.uk.gov.in/",
  UKPSC: "https://psc.uk.gov.in/", RRB: "https://rrb.indianrailways.gov.in/",
}

export default async function ExamAlertDetail({ params }: Props) {
  const alert = await getExamAlert((await params).slug)
  if (!alert) notFound()
  const { details } = alert
  return (
    <>
      <FooterLinkNavbar />
      <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-24 text-slate-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <Link href="/exam-alerts" className="inline-flex items-center gap-2 font-medium hover:text-primary"><ArrowLeft className="size-4" aria-hidden="true"/> Exam alerts</Link>
            <span aria-hidden="true">/</span><span aria-current="page">Notification details</span>
          </nav>
          <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">{alert.authority}</span>
              <span className={details ? "inline-flex items-center gap-1 text-emerald-700" : "text-amber-700"}>{details && <ShieldCheck className="size-4" aria-hidden="true"/>}{details ? "Editorially reviewed" : "Awaiting editorial review"}</span>
            </div>
            <h1 className="mt-4 break-words text-2xl font-bold leading-tight text-slate-950 sm:text-3xl lg:text-4xl">{alert.title}</h1>
            {details ? <p className="mt-4 max-w-4xl text-base leading-7 text-slate-700">{details.summary}</p> : alert.editorialSummary ? <p className="mt-4 leading-7 text-slate-700">{alert.editorialSummary}</p> : null}
            {alert.reviewedOn && <p className="mt-3 text-xs text-slate-500">Source checked on <time dateTime={alert.reviewedOn}>{new Date(alert.reviewedOn + "T00:00:00Z").toLocaleDateString("en-IN", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}</time></p>}
          </header>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <article className="space-y-5">
              {details ? (
                <>
                  <section aria-labelledby="notice-overview" className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                    <h2 id="notice-overview" className="flex items-center gap-2 text-xl font-bold"><CalendarDays className="size-5 text-primary" aria-hidden="true"/> Notification overview</h2>
                    <dl className="mt-4 divide-y divide-slate-100">
                      <div className="grid gap-1 py-3 sm:grid-cols-[190px_1fr]"><dt className="font-medium text-slate-500">Official notification date</dt><dd className="font-medium">{details.notificationDate}</dd></div>
                      <div className="grid gap-1 py-3 sm:grid-cols-[190px_1fr]"><dt className="font-medium text-slate-500">Advertisement number</dt><dd className="font-medium">{details.advertisementNumber}</dd></div>
                    </dl>
                  </section>
                  {detailFields.slice(3).map(([key, label]) => (
                    <section key={key} id={key} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                      <h2 className="text-xl font-bold">{label}</h2>
                      <p className="mt-3 whitespace-pre-line break-words leading-7 text-slate-700">{details[key]}</p>
                    </section>
                  ))}
                </>
              ) : (
                <section className="rounded-2xl border border-amber-200 bg-white p-5 sm:p-6">
                  <h2 className="text-xl font-bold">Full details are pending verification</h2>
                  <p className="mt-3 text-slate-700 leading-7">This notice has not yet been fully reviewed. We cannot confirm its publication date, advertisement number, deadlines, eligibility, application process or examination pattern. Check the exact information on the recruiting authority’s website before acting.</p>
                  <p className="mt-3 text-sm text-slate-600">Listed on CET TEST: <time dateTime={alert.createdAt}>{new Date(alert.createdAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</time>. This is not the official notification date.</p>
                </section>
              )}
              <p className="text-sm leading-6 text-slate-600">CET TEST is an independent education platform. This summary is not a substitute for the official advertisement, PDF or later amendments. <Link href="/editorial-policy" className="font-medium text-primary underline">Editorial policy</Link> · <Link href="/contact" className="font-medium text-primary underline">Report a correction</Link></p>
            </article>
            <aside aria-label="Official sources and preparation" className="space-y-4 lg:sticky lg:top-24">
              <section className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="flex items-center gap-2 font-bold text-lg"><FileText aria-hidden="true" className="size-5 text-primary"/> Official reference</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{alert.sourceUrl ? "Open the original notice or portal only when you need it. The file may open or download depending on your browser." : "The original external link has not been independently verified. Use the recruiting authority’s official website to find this notice."}</p>
                {alert.sourceUrl && <a href={alert.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">{/^https:\/\/admitcard2?\.ukssscrecruitment\.in\//.test(alert.sourceUrl) ? "Open official admit card portal" : "View official notice / PDF"} <ArrowUpRight className="size-4 shrink-0" aria-hidden="true"/></a>}
                {alert.referenceUrl && <a href={alert.referenceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm font-semibold text-primary underline">View supporting official notice PDF</a>}
                {authorityLinks[alert.authority] && <a href={authorityLinks[alert.authority]} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center text-sm font-medium text-primary hover:underline">Visit {alert.authority} website</a>}
              </section>
              <section className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="flex items-center gap-2 text-lg font-bold"><BookOpen className="size-5 text-primary" aria-hidden="true"/> Prepare for your exam</h2>
                <Link href={`/mock-test/${alert.categoryKey}`} className="mt-3 block text-sm font-semibold text-primary underline">Free mock tests and practice questions</Link>
                <Link href="/study-materials-hub" className="mt-3 block text-sm font-semibold text-primary underline">Study materials</Link>
              </section>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
