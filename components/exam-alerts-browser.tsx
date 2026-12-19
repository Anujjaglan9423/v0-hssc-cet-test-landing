"use client"

import { useMemo, useState } from "react"
import type { ExamAlert } from "@/lib/exam-alerts"
import Link from "next/link"
import { examAlertPath, type ExamAlertMode } from "@/lib/exam-alert-details"
import { ArrowRight, ChevronDown, Search } from "lucide-react"

const CATEGORY_ORDER = ["Latest Jobs", "Results", "Admit Cards", "Exam Dates", "Answer Keys", "Syllabus", "Admissions", "Documents", "Other Updates"] as const
const LIMIT = 8

function categoryName(alert: ExamAlert): string {
  const raw = alert.category?.trim().toLowerCase() || ""
  const predefined: Record<string, string> = {
    "latest jobs": "Latest Jobs", jobs: "Latest Jobs", recruitment: "Latest Jobs",
    results: "Results", result: "Results", "admit cards": "Admit Cards", "admit card": "Admit Cards",
    "exam dates": "Exam Dates", "exam date": "Exam Dates", "answer key": "Answer Keys", "answer keys": "Answer Keys",
    syllabus: "Syllabus", admission: "Admissions", admissions: "Admissions", documents: "Documents",
  }
  if (predefined[raw]) return predefined[raw]
  if (raw && !/^(exam alerts?|general|other)$/i.test(raw)) return alert.category!.trim()
  const title = alert.title.toLowerCase()
  if (/उत्तरकुंजी|उत्तर कुंजी|answer\s*keys?|response\s*sheet/.test(title)) return "Answer Keys"
  if (/परिणाम|श्रेष्ठता सूची|result|merit\s*list|score\s*card|scorecard|cut.?off|selection\s*list/.test(title)) return "Results"
  if (/प्रवेश पत्र|admit\s*card|hall\s*ticket|city\s*intimation|call\s*letter/.test(title)) return "Admit Cards"
  if (/exam\s*date|exam\s*schedule|exam\s*calendar|exam\s*postpon|reschedul/.test(title)) return "Exam Dates"
  if (/पाठ्यक्रम|syllabus|exam\s*pattern/.test(title)) return "Syllabus"
  if (/admission|counsell?ing|seat\s*allotment/.test(title)) return "Admissions"
  if (/scrutiny|सन्निरीक्षा|अभिलेख|certificate|document\s*verification|aadhaar|aadhar|pan\s*card|voter\s*id/.test(title)) return "Documents"
  if (/विज्ञापन|विज्ञप्ति|रिक्त पद|recruitment|vacanc|notification|apply\s*online|online\s*form|registration|application\s*form/.test(title)) return "Latest Jobs"
  return "Other Updates"
}

function cleanTitle(alert: ExamAlert) {
  return alert.title.replace(/^(HSSC|HPSC|UKSSSC|UKPSC|Railway|SSC)\s*[:|–-]\s*/i, "").trim() || alert.title
}



function CategoryColumn({ name, alerts, mode }: { name: string; alerts: ExamAlert[]; mode: ExamAlertMode }) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? alerts : alerts.slice(0, LIMIT)
  const id = `alerts-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-4">
        <h3 id={id} className="text-base font-bold text-slate-900">{name}</h3>
        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold tabular-nums text-slate-600 ring-1 ring-slate-200">{alerts.length}</span>
      </div>
      <ul id={`${id}-list`} className="flex-1 divide-y divide-slate-100 px-5">
        {shown.map((alert) => {
          return (
            <li key={alert.id} className="py-3.5">
              <Link href={examAlertPath(alert.slug, mode)} className="group flex items-start gap-2 text-sm font-medium leading-6 text-slate-800 underline-offset-4 hover:text-primary hover:underline focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <span className="flex-1">{cleanTitle(alert)}</span><ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-slate-400 group-hover:text-primary" />
              </Link>
              <p className="mt-1 text-xs text-slate-500">{alert.authority} · {alert.details ? "Reviewed details" : "Details pending review"}</p>
              {alert.editorialSummary && <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-700">{alert.editorialSummary}</p>}
              <Link href={examAlertPath(alert.slug, mode)} className="mt-2 inline-block text-xs font-semibold text-primary hover:underline">View notification details</Link>
            </li>
          )
        })}
      </ul>
      {alerts.length > LIMIT && (
        <button type="button" aria-expanded={expanded} aria-controls={`${id}-list`} onClick={() => setExpanded((v) => !v)} className="flex items-center justify-center gap-2 border-t border-slate-100 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
          {expanded ? "Show fewer" : `Show all ${alerts.length}`}<ChevronDown aria-hidden="true" className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
    </section>
  )
}

export default function ExamAlertsBrowser({ alerts, initialAuthority = "All", mode = "public" }: { alerts: ExamAlert[]; initialAuthority?: string; mode?: ExamAlertMode }) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")
  const [authority, setAuthority] = useState(initialAuthority)
  const [reviewFilter, setReviewFilter] = useState<"All" | "Reviewed" | "Pending">("All")
  const authorityAlerts = useMemo(() => alerts.filter(alert => authority === "All" || alert.authority === authority), [alerts, authority])
  const reviewedCount = authorityAlerts.filter(alert => Boolean(alert.details)).length
  const authorityCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const alert of alerts) counts.set(alert.authority, (counts.get(alert.authority) ?? 0) + 1)
    return counts
  }, [alerts])
  const categories = useMemo(() => {
    const groups = new Map<string, ExamAlert[]>()
    for (const alert of authorityAlerts) {
      if (reviewFilter === "Reviewed" && !alert.details) continue
      if (reviewFilter === "Pending" && alert.details) continue
      const name = categoryName(alert)
      const group = groups.get(name)
      if (group) group.push(alert)
      else groups.set(name, [alert])
    }
    return [...groups.entries()].sort(([a], [b]) => {
      const ai = CATEGORY_ORDER.indexOf(a as (typeof CATEGORY_ORDER)[number])
      const bi = CATEGORY_ORDER.indexOf(b as (typeof CATEGORY_ORDER)[number])
      return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || a.localeCompare(b)
    })
  }, [authorityAlerts, reviewFilter])
  const visible = useMemo(() => categories.map(([name, items]) => [name, items.filter((a) => `${a.title} ${a.authority || ""} ${a.details?.advertisementNumber ?? ""} ${a.editorialSummary ?? ""}`.toLowerCase().includes(search.trim().toLowerCase()))] as const).filter(([name, items]) => items.length && (filter === "All" || name === filter)), [categories, search, filter])

  if (!alerts.length) return <div role="status" className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">No exam notices are available right now. Check again later or visit the relevant recruiting authority's website.</div>

  return (
    <section aria-labelledby="alerts-list-heading">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-sm font-semibold uppercase tracking-wider text-primary">Browse updates</p><h2 id="alerts-list-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Latest exam notices</h2><p className="mt-1 text-sm text-slate-600">{authority === "All" ? alerts.length : authorityCounts.get(authority) ?? 0} {authority === "All" ? "" : authority + " "}notices. Filter by recruiting authority, review status, category or keyword.</p></div>
        <label className="relative block w-full sm:max-w-xs"><span className="sr-only">Search exam notices</span><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notices or authorities" className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20" /></label>
      </div>
      <div role="group" aria-label="Filter notices by recruiting authority" className="mb-4 flex flex-wrap gap-2">
        {["All", ...["UKSSSC", "UKPSC", "HSSC", "HPSC", "SSC", "RRB"].filter(name => authorityCounts.has(name))].map(name => (
          <button key={name} type="button" aria-pressed={authority === name} onClick={() => { setAuthority(name); setFilter("All") }} className={`rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${authority === name ? "border-primary bg-primary text-primary-foreground" : "border-slate-200 bg-white text-slate-700 hover:border-primary/40"}`}>{name === "All" ? "All authorities" : name} <span className="ml-1 tabular-nums opacity-80">({name === "All" ? alerts.length : authorityCounts.get(name)})</span></button>
        ))}
      </div>
      <div role="group" aria-label="Filter notices by editorial review" className="mb-4 flex flex-wrap gap-2">
        {(["All", "Reviewed", "Pending"] as const).map(value => <button key={value} type="button" aria-pressed={reviewFilter === value} onClick={() => { setReviewFilter(value); setFilter("All") }} className={`rounded-lg border px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${reviewFilter === value ? "border-primary bg-primary text-primary-foreground" : "border-slate-200 bg-white text-slate-700 hover:border-primary/40"}`}>{value === "All" ? "All notices" : value === "Reviewed" ? "Reviewed details" : "Awaiting review"} ({value === "All" ? authorityAlerts.length : value === "Reviewed" ? reviewedCount : authorityAlerts.length - reviewedCount})</button>)}
      </div>
      <div role="group" aria-label="Filter notices by category" className="mb-6 flex flex-wrap gap-2">
        {["All", ...categories.map(([name]) => name)].map((name) => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${filter === name ? "border-primary bg-primary text-primary-foreground" : "border-slate-200 bg-white text-slate-700 hover:border-primary/40"}`}>{name}</button>)}
      </div>
      {visible.length ? <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">{visible.map(([name, items]) => <CategoryColumn key={authority + name} name={name} alerts={items} mode={mode} />)}</div> : <p role="status" className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">No notices match your search. Try another keyword or category.</p>}
    </section>
  )
}
