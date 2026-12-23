import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, FileText, ShieldCheck, BookOpen, List, ExternalLink } from "lucide-react"
import { getExamAlert } from "@/lib/exam-alerts"
import { noticeRows, examAlertBasePath } from "@/lib/exam-alert-details"
import { officialNoticeUrl } from "@/lib/exam-alert-editorial"

const authorityLinks: Record<string, string> = {
  HSSC: "https://hssc.gov.in/", HPSC: "https://hpsc.gov.in/",
  SSC: "https://ssc.gov.in/", UKSSSC: "https://sssc.uk.gov.in/",
  UKPSC: "https://psc.uk.gov.in/", RRB: "https://rrb.indianrailways.gov.in/",
}

function NoticeSection({ id, title, value }: { id: string; title: string; value: string }) {
  const rows = noticeRows(value)
  return (
    <section id={id} aria-labelledby={id + "-heading"} className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <h2 id={id + "-heading"} className="border-b border-slate-100 px-5 py-4 text-lg font-bold tracking-tight text-slate-900 sm:px-6"><span className="mr-3 inline-block h-4 w-1 rounded-full bg-primary align-middle" aria-hidden="true"/>{title}</h2>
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
      ) : <p className="whitespace-pre-line break-words px-5 py-5 leading-7 text-slate-700 sm:px-6">{value}</p>}
    </section>
  )
}

export default async function ExamAlertDetailContent({ slug, mode }: { slug: string; mode: "public" | "student" | "admin" }) {
  const alert = await getExamAlert(slug)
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
  const sections = details ? [
    ["importantDates", "Important dates", details.importantDates],
    ["applicationFee", "Application fee", details.applicationFee],
    ["objectionFee", "Objection fee", details.objectionFee],
    ["ageLimit", "Age limit", details.ageLimit],
    ["vacancyDetails", "Vacancy details", details.vacancyDetails],
    ["categoryVacancies", "Category-wise vacancies", details.categoryVacancies],
    ["eligibility", "Eligibility", details.eligibility],
    ["selectionProcess", "Selection process", details.selectionProcess],
    ["examinationDetails", "Examination details", details.examinationDetails],
    ["applicationProcess", "Application process", details.applicationProcess],
    ["nextSteps", "What candidates should do next", details.nextSteps],
  ].filter(([, , value]) => Boolean(value)) : []
  return (
    <div className="mx-auto max-w-6xl min-w-0 text-slate-900">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <Link href={examAlertBasePath(mode)} className="inline-flex items-center gap-2 font-medium hover:text-primary"><ArrowLeft className="size-4" aria-hidden="true"/> Exam alerts</Link>
            <span aria-hidden="true">/</span><span aria-current="page">Notification details</span>
          </nav>
          <article className="min-w-0 space-y-6">
            <header className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-5 text-white sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white ring-1 ring-white/20">{alert.authority}</span>
                  <span className={details ? "inline-flex items-center gap-1 text-emerald-300" : "text-amber-300"}>{details && <ShieldCheck className="size-4" aria-hidden="true"/>}{details ? "Editorially reviewed" : "Awaiting editorial review"}</span>
                </div>
                <h1 className="mt-4 break-words text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">{alert.title}</h1>
                {alert.reviewedOn && <p className="mt-3 text-sm text-slate-300">Source checked on <time dateTime={alert.reviewedOn}>{new Date(alert.reviewedOn + "T00:00:00Z").toLocaleDateString("en-IN", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}</time></p>}
                {(details?.summary || alert.editorialSummary) && <div className="mt-6 border-t border-white/20 pt-5"><h2 className="font-semibold text-white">Short information</h2><p className="mt-2 max-w-4xl leading-7 text-slate-200">{details?.summary ?? alert.editorialSummary}</p></div>}
                <a href="#important-links" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100">Important links <ArrowUpRight aria-hidden="true" className="size-4"/></a>
              </div>
              {details && <dl className="grid divide-y divide-slate-200 border-t border-slate-200 bg-slate-50 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="px-5 py-4 sm:px-8"><dt className="text-sm font-medium text-slate-500">Official notification date</dt><dd className="mt-1 font-semibold">{details.notificationDate}</dd></div>
                <div className="px-5 py-4 sm:px-8"><dt className="text-sm font-medium text-slate-500">Advertisement number</dt><dd className="mt-1 font-semibold">{details.advertisementNumber}</dd></div>
              </dl>}
            </header>
            <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
              <div className="min-w-0 space-y-5 lg:col-start-1 lg:row-start-1">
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
            <section id="important-links" aria-labelledby="links-heading" className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <h2 id="links-heading" className="flex items-center gap-2 border-b border-slate-100 px-5 py-4 text-lg font-bold text-slate-900 sm:px-6"><FileText aria-hidden="true" className="size-5"/> Important links</h2>
              <p className="px-5 py-3 text-sm leading-6 text-slate-600 sm:px-6">{alert.sourceUrl ? "Use the original official documents and portals to confirm the information above. PDF files may open or download in your browser." : "The original external link has not been independently verified. Use the recruiting authority’s official website to find this notice."}</p>
              {links.length > 0 && <table className="w-full table-fixed border-t border-slate-200 text-left text-sm sm:text-base">
                <thead className="bg-slate-50 text-slate-600"><tr><th scope="col" className="w-[65%] px-5 py-3 sm:px-6">Official resource</th><th scope="col" className="px-4 py-3">Link</th></tr></thead>
                <tbody className="divide-y divide-slate-100">{links.map(({label, url}) => <tr key={url}><th scope="row" className="break-words px-5 py-3 font-medium sm:px-6">{label}</th><td className="px-4 py-3"><a href={url} target="_blank" rel="noopener noreferrer" aria-label={label + " (opens in a new tab)"} className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-3 py-2 font-semibold text-primary hover:bg-primary/20">Open <ArrowUpRight className="size-4 shrink-0" aria-hidden="true"/></a></td></tr>)}</tbody>
              </table>}
            </section>
            {faq && <section aria-labelledby="faq-heading" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <h2 id="faq-heading" className="border-b border-slate-100 px-5 py-4 text-lg font-bold text-slate-900 sm:px-6">Frequently asked questions</h2>
              <div className="divide-y divide-slate-200">{faq.map(([question, answer], index) => <details key={index} className="px-5 py-4 sm:px-6"><summary className="cursor-pointer font-semibold text-slate-900">{question}</summary><p className="mt-3 leading-7 text-slate-700">{answer}</p></details>)}</div>
            </section>}
            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold"><BookOpen className="size-5 text-primary" aria-hidden="true"/> Prepare for your exam</h2>
              <div className="mt-3 flex flex-wrap gap-4"><Link href={`/mock-test/${alert.categoryKey}`} className="text-sm font-semibold text-primary underline">Free mock tests and practice questions</Link><Link href="/study-materials-hub" className="text-sm font-semibold text-primary underline">Study materials</Link></div>
            </section>
            <p className="text-sm leading-6 text-slate-600">CET TEST is an independent education platform. This summary is not a substitute for the official advertisement, PDF or later amendments. <Link href="/editorial-policy" className="font-medium text-primary underline">Editorial policy</Link> · <Link href="/contact" className="font-medium text-primary underline">Report a correction</Link></p>
              </div>
              <aside className="row-start-1 min-w-0 lg:sticky lg:top-28 lg:col-start-2">
                <nav aria-label="Notification contents" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <h2 className="flex items-center gap-2 text-sm font-bold"><List className="size-4 text-primary" aria-hidden="true"/> On this page</h2>
                  <div className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                    {sections.map(([id, title]) => <a key={id} href={"#" + id} className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-primary/10 hover:text-primary lg:bg-transparent lg:text-sm">{title}</a>)}
                    <a href="#important-links" className="rounded-lg bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">Important links</a>
                  </div>
                </nav>
                {alert.sourceUrl && <a href={alert.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"><ExternalLink className="size-4" aria-hidden="true"/> Open official notice</a>}
              </aside>
            </div>
          </article>
    </div>
  )
}
