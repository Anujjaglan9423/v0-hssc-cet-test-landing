import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, FileText, ShieldCheck, BookOpen } from "lucide-react"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import Footer from "@/components/footer"
import { Sidebar } from "@/components/dashboard/sidebar"
import { getCurrentUser } from "@/lib/auth"
import { getExamAlert } from "@/lib/exam-alerts"
import { noticeRows, examAlertPath } from "@/lib/exam-alert-details"
import { officialNoticeUrl } from "@/lib/exam-alert-editorial"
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

function NoticeSection({ id, title, value }: { id: string; title: string; value: string }) {
  const rows = noticeRows(value)
  return (
    <section id={id} aria-labelledby={id + "-heading"} className="scroll-mt-28 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <h2 id={id + "-heading"} className="border-b border-slate-200 bg-primary/5 px-5 py-3.5 text-lg font-bold text-primary sm:px-6">{title}</h2>
      {rows ? (
        <table className="w-full table-fixed text-left text-sm sm:text-base">
          <tbody className="divide-y divide-slate-100">
            {rows.map(([label, value], index) => (
              <tr key={index} className="odd:bg-white even:bg-slate-50/60">
                <th scope="row" className="w-[44%] break-words px-4 py-3 align-top font-medium text-slate-600 sm:px-6">{label}</th>
                <td className="break-words px-4 py-3 align-top font-semibold text-slate-900 sm:px-6">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className="whitespace-pre-line break-words px-5 py-4 leading-7 text-slate-700 sm:px-6">{value}</p>}
    </section>
  )
}

export default async function ExamAlertDetail({ params }: Props) {
  const { slug } = await params
  const [alert, user] = await Promise.all([getExamAlert(slug), getCurrentUser()])
  if (!alert) notFound()
  const { details } = alert
  const links: { label: string; url: string }[] = []
  if (alert.sourceUrl) links.push({ label: /^https:\/\/admitcard2?\.ukssscrecruitment\.in\//.test(alert.sourceUrl) ? "Open official admit card portal" : "View official notice / PDF", url: alert.sourceUrl })
  if (alert.referenceUrl) links.push({ label: "View supporting official notice PDF", url: alert.referenceUrl })
  for (const [label, rawUrl] of noticeRows(details?.importantLinks ?? "") ?? []) {
    const url = officialNoticeUrl(rawUrl)
    if (url && !links.some(link => link.url === url)) links.push({ label, url })
  }
  const faq = noticeRows(details?.faq ?? "")
  const website = authorityLinks[alert.authority]
  if (website && !links.some(link => link.url === website)) links.push({ label: alert.authority + " official website", url: website })
  return (
    <>
      {user ? <Sidebar type="student" user={user} /> : <FooterLinkNavbar />}
      <main className={user ? "min-h-screen bg-slate-50 text-slate-900 lg:pl-64" : "min-h-screen bg-slate-50 px-4 pb-16 pt-24 text-slate-900 sm:px-6 lg:px-8"}>
        <div className={user ? "mx-auto max-w-4xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-8" : "mx-auto max-w-4xl"}>
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <Link href="/exam-alerts" className="inline-flex items-center gap-2 font-medium hover:text-primary"><ArrowLeft className="size-4" aria-hidden="true"/> Exam alerts</Link>
            <span aria-hidden="true">/</span><span aria-current="page">Notification details</span>
          </nav>
          <article className="space-y-5">
            <header className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="h-1.5 bg-primary" />
              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="rounded-md bg-primary/10 px-3 py-1 font-semibold text-primary">{alert.authority}</span>
                  <span className={details ? "inline-flex items-center gap-1 text-emerald-700" : "text-amber-700"}>{details && <ShieldCheck className="size-4" aria-hidden="true"/>}{details ? "Editorially reviewed" : "Awaiting editorial review"}</span>
                </div>
                <h1 className="mt-4 break-words text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">{alert.title}</h1>
                {alert.reviewedOn && <p className="mt-3 text-sm text-slate-500">Source checked on <time dateTime={alert.reviewedOn}>{new Date(alert.reviewedOn + "T00:00:00Z").toLocaleDateString("en-IN", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}</time></p>}
                {(details?.summary || alert.editorialSummary) && <div className="mt-5 border-t border-slate-200 pt-5"><h2 className="font-semibold text-slate-900">Short information</h2><p className="mt-2 leading-7 text-slate-700">{details?.summary ?? alert.editorialSummary}</p></div>}
                <a href="#important-links" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">Important links <ArrowUpRight aria-hidden="true" className="size-4"/></a>
              </div>
              {details && <dl className="grid divide-y divide-slate-200 border-t border-slate-200 bg-slate-50 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="px-5 py-4 sm:px-8"><dt className="text-sm font-medium text-slate-500">Official notification date</dt><dd className="mt-1 font-semibold">{details.notificationDate}</dd></div>
                <div className="px-5 py-4 sm:px-8"><dt className="text-sm font-medium text-slate-500">Advertisement number</dt><dd className="mt-1 font-semibold">{details.advertisementNumber}</dd></div>
              </dl>}
            </header>
            {details ? (
              <>
                <div className={(details.applicationFee || details.objectionFee) ? "grid items-start gap-5 sm:grid-cols-2" : ""}>
                  <NoticeSection id="importantDates" title="Important dates" value={details.importantDates}/>
                  {details.applicationFee && <NoticeSection id="applicationFee" title="Application fee" value={details.applicationFee}/>}
                  {details.objectionFee && <NoticeSection id="objectionFee" title="Objection fee" value={details.objectionFee}/>}
                </div>
                {details.ageLimit && <NoticeSection id="ageLimit" title="Age limit" value={details.ageLimit}/>}
                {details.vacancyDetails && <NoticeSection id="vacancyDetails" title="Vacancy details" value={details.vacancyDetails}/>}
                {details.categoryVacancies && <NoticeSection id="categoryVacancies" title="Category-wise vacancies" value={details.categoryVacancies}/>}
                <NoticeSection id="eligibility" title="Eligibility" value={details.eligibility}/>
                {details.selectionProcess && <NoticeSection id="selectionProcess" title="Selection process" value={details.selectionProcess}/>}
                <NoticeSection id="examinationDetails" title="Examination details" value={details.examinationDetails}/>
                <NoticeSection id="applicationProcess" title="Application process" value={details.applicationProcess}/>
                <NoticeSection id="nextSteps" title="What candidates should do next" value={details.nextSteps}/>
              </>
            ) : (
              <section className="rounded-xl border border-amber-200 bg-white p-5 sm:p-6">
                <h2 className="text-xl font-bold">Full details are pending verification</h2>
                <p className="mt-3 text-slate-700 leading-7">This notice has not yet been fully reviewed. We cannot confirm its publication date, advertisement number, deadlines, eligibility, application process or examination pattern. Check the exact information on the recruiting authority’s website before acting.</p>
                <p className="mt-3 text-sm text-slate-600">Listed on CET TEST: <time dateTime={alert.createdAt}>{new Date(alert.createdAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</time>. This is not the official notification date.</p>
              </section>
            )}
            <section id="important-links" aria-labelledby="links-heading" className="scroll-mt-28 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <h2 id="links-heading" className="flex items-center gap-2 border-b border-slate-200 bg-primary/5 px-5 py-4 text-lg font-bold text-primary sm:px-6"><FileText aria-hidden="true" className="size-5"/> Important links</h2>
              <p className="px-5 py-3 text-sm leading-6 text-slate-600 sm:px-6">{alert.sourceUrl ? "Use the original official documents and portals to confirm the information above. PDF files may open or download in your browser." : "The original external link has not been independently verified. Use the recruiting authority’s official website to find this notice."}</p>
              {links.length > 0 && <table className="w-full table-fixed border-t border-slate-200 text-left text-sm sm:text-base">
                <thead className="bg-slate-50 text-slate-600"><tr><th scope="col" className="w-[65%] px-5 py-3 sm:px-6">Official resource</th><th scope="col" className="px-4 py-3">Link</th></tr></thead>
                <tbody className="divide-y divide-slate-100">{links.map(({label, url}) => <tr key={url}><th scope="row" className="break-words px-5 py-3 font-medium sm:px-6">{label}</th><td className="px-4 py-3"><a href={url} target="_blank" rel="noopener noreferrer" aria-label={label + " (opens in a new tab)"} className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4">Open <ArrowUpRight className="size-4 shrink-0" aria-hidden="true"/></a></td></tr>)}</tbody>
              </table>}
            </section>
            {faq && <section aria-labelledby="faq-heading" className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <h2 id="faq-heading" className="border-b border-slate-200 bg-primary/5 px-5 py-4 text-lg font-bold text-primary sm:px-6">Frequently asked questions</h2>
              <div className="divide-y divide-slate-200">{faq.map(([question, answer], index) => <details key={index} className="px-5 py-4 sm:px-6"><summary className="cursor-pointer font-semibold text-slate-900">{question}</summary><p className="mt-3 leading-7 text-slate-700">{answer}</p></details>)}</div>
            </section>}
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold"><BookOpen className="size-5 text-primary" aria-hidden="true"/> Prepare for your exam</h2>
              <div className="mt-3 flex flex-wrap gap-4"><Link href={`/mock-test/${alert.categoryKey}`} className="text-sm font-semibold text-primary underline">Free mock tests and practice questions</Link><Link href="/study-materials-hub" className="text-sm font-semibold text-primary underline">Study materials</Link></div>
            </section>
            <p className="text-sm leading-6 text-slate-600">CET TEST is an independent education platform. This summary is not a substitute for the official advertisement, PDF or later amendments. <Link href="/editorial-policy" className="font-medium text-primary underline">Editorial policy</Link> · <Link href="/contact" className="font-medium text-primary underline">Report a correction</Link></p>
          </article>
        </div>
      </main>
      {!user && <Footer />}
    </>
  )
}
