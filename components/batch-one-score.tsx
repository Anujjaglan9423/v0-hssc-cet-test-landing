"use client"

import { useState } from "react"

type Scheme = { notice: string; mark: number; penalty: number; omr?: boolean; ntpc?: boolean }

const schemes: Record<string, Scheme> = {
  "/haryana-cet-group-c-syllabus": { notice: "HSSC CET 01/2025", mark: 1, penalty: 1, omr: true },
  "/haryana-cet-group-d-syllabus": { notice: "HSSC CET 05/2026", mark: 1, penalty: 1, omr: true },
  "/haryana-police-constable-syllabus": { notice: "HSSC 01/2026", mark: 0.97, penalty: 0.97, omr: true },
  "/uksssc-police-constable-syllabus": { notice: "UKSSSC 84/2026", mark: 1, penalty: 0.25 },
  "/exams/ssc-cgl": { notice: "CGL 2026 Tier I", mark: 2, penalty: 0.5 },
  "/exams/railway-rrb-ntpc": { notice: "NTPC CEN 07/2025", mark: 1, penalty: 1/3, ntpc: true },
}

export default function Score({path}: {path:string}) {
  const [limit,setLimit] = useState(100)
  const [correct,setCorrect] = useState("70")
  const [deduct,setDeduct] = useState("6")
  const rule = schemes[path]
  if (!rule) return null
  const valid = [correct,deduct].every(v => /^\d+$/.test(v)) && Number(correct)+Number(deduct)<=limit
  const raw = Number(correct)*rule.mark - Number(deduct)*rule.penalty
  const inputClass = "mt-2 block min-h-11 w-full rounded-lg border border-foreground/60 bg-background px-3"
  return (
    <section id="score" className="rounded-2xl border bg-card p-5">
      <h2 className="text-xl font-bold">Practice score calculator · <span lang="hi">अभ्यास अंक गणना</span></h2>
      <p className="my-3">{rule.notice} · {limit} questions · <span lang="hi">{limit} प्रश्न</span></p>
      {rule.ntpc && <label className="block max-w-xs">Stage · <span lang="hi">चरण</span>
        <select className={inputClass} value={limit} onChange={e=>setLimit(Number(e.target.value))}>
          <option value={100}>CBT 1</option><option value={120}>CBT 2</option>
        </select>
      </label>}
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        <label>Correct · <span lang="hi">सही</span>
          <input className={inputClass} inputMode="numeric" type="text" value={correct} onChange={e=>setCorrect(e.target.value)} />
        </label>
        <label>{rule.omr ? "All five bubbles blank" : "Wrong"} · <span lang="hi">{rule.omr ? "पूरी खाली पंक्तियाँ" : "गलत"}</span>
          <input className={inputClass} inputMode="numeric" type="text" value={deduct} onChange={e=>setDeduct(e.target.value)} />
        </label>
      </div>
      <output className="block font-semibold" aria-live="polite">
        {valid ? <>Raw score · <span lang="hi">कच्चे अंक</span> = {Number(correct)} × {rule.mark} − {Number(deduct)} × {rule.ntpc ? "⅓" : rule.penalty} ≈ {Number(raw.toFixed(2))}</>
        : <>Enter two non-negative whole numbers totalling at most {limit}. <span lang="hi">दोनों संख्याएँ शून्य या धनात्मक पूर्णांक हों और योग {limit} से अधिक न हो।</span></>}
      </output>
      <p className="mt-3 text-sm leading-7">Remaining questions count as zero. This estimate excludes normalisation, bonus marks and withdrawn questions.
        <span lang="hi"> शेष प्रश्नों के अंक शून्य हैं। सामान्यीकरण, बोनस और हटाए गए प्रश्न इस अनुमान में शामिल नहीं हैं।</span>
      </p>
    </section>
  )
}
