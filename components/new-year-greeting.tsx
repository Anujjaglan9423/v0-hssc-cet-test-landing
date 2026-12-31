"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

const START = Date.parse("2027-01-01T00:00:00+05:30")
const END = Date.parse("2027-01-04T00:00:00+05:30")
const SESSION_KEY = "cettest:new-year-2027:shown"

// Restrict the greeting to browsing pages, never test attempts, auth or admin.
const PUBLIC_PAGES = new Set([
  "/", "/mock-test", "/mock-test/haryana", "/mock-test/uttarakhand",
  "/mock-test/ssc", "/mock-test/railway", "/mock-test/bank",
  "/syllabus", "/exams",
  "/haryana-gk", "/study-materials-hub", "/previous-year-papers",
  "/current-affairs", "/exam-alerts", "/blog", "/about", "/contact",
])
const PUBLIC_SECTIONS = ["/exam-alerts/", "/blog/"]

function isEligible(pathname: string, now: number) {
  return now >= START && now < END &&
    (PUBLIC_PAGES.has(pathname) || PUBLIC_SECTIONS.some((section) => pathname.startsWith(section)))
}

export function NewYearGreeting() {
  const pathname = usePathname()
  const [visibleOn, setVisibleOn] = useState<string | null>(null)
  const shown = useRef(false)

  useEffect(() => {
    if (!pathname || shown.current || !isEligible(pathname, Date.now())) return
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return
    } catch {
      // In restricted browser storage, still show once per mounted application.
    }

    let dismissTimer: number | undefined
    const showTimer = window.setTimeout(() => {
      if (!isEligible(pathname, Date.now())) return
      shown.current = true
      try {
        sessionStorage.setItem(SESSION_KEY, "1")
      } catch {
        // Storage is optional; the greeting must never block the page.
      }
      setVisibleOn(pathname)
      dismissTimer = window.setTimeout(() => setVisibleOn(null), 12000)
    }, 700)

    return () => {
      window.clearTimeout(showTimer)
      if (dismissTimer !== undefined) window.clearTimeout(dismissTimer)
      setVisibleOn(null)
    }
  }, [pathname])

  if (!pathname || visibleOn !== pathname) return null

  return (
    <aside
      aria-label="New Year greeting from CET TEST"
      className="fixed inset-x-3 top-[calc(4.5rem+env(safe-area-inset-top))] z-[45] mx-auto max-h-[calc(100dvh-5.5rem-env(safe-area-inset-top))] w-auto max-w-[420px] overflow-y-auto rounded-[26px] border border-amber-200/50 bg-[#08172d] text-white shadow-[0_24px_80px_-18px_rgba(3,12,30,0.8),0_0_0_4px_rgba(255,220,145,0.12)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:slide-in-from-top-3"
    >
      <div className="relative isolate overflow-hidden rounded-t-[25px] border-b border-[#ebcd85]/25 bg-[radial-gradient(ellipse_at_50%_95%,#24496d_0%,#102944_45%,#08172d_75%)] px-5 pb-5 pt-6 text-center">
        {/* CSS-only fireworks and fine metallic detailing keep this greeting lightweight. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-16 -top-16 size-48 rounded-full border border-amber-200/20" />
          <div className="absolute -left-10 -top-10 size-36 rounded-full border border-amber-200/15" />
          <div className="absolute -bottom-20 -right-14 size-56 rounded-full border border-amber-200/15" />
          <div className="absolute -bottom-14 -right-8 size-44 rounded-full border border-amber-200/10" />
          <div className="absolute left-[8%] top-[35%] size-[76px] rounded-full bg-[repeating-conic-gradient(from_10deg,transparent_0deg_14deg,#f7d58b_15deg_17deg,transparent_18deg_30deg)] [mask-image:radial-gradient(circle,transparent_0%,transparent_16%,black_19%,black_48%,transparent_69%)] opacity-60 motion-safe:animate-pulse" />
          <div className="absolute right-[6%] top-[22%] size-24 rounded-full bg-[repeating-conic-gradient(from_4deg,transparent_0deg_13deg,#eace86_14deg_16deg,transparent_17deg_30deg)] [mask-image:radial-gradient(circle,transparent_0%,transparent_14%,black_18%,black_48%,transparent_70%)] opacity-50 motion-safe:animate-pulse" />
          <span className="absolute left-[12%] top-[70%] rotate-12 text-sm text-amber-200/80">✦</span>
          <span className="absolute right-[14%] top-[68%] text-lg text-amber-200/90">✦</span>
          <span className="absolute left-[23%] top-[22%] text-[9px] text-amber-100">✧</span>
          <span className="absolute right-[24%] top-[15%] text-[10px] text-amber-200/80">✦</span>
          <span className="absolute left-[6%] top-[18%] size-1 rounded-full bg-amber-100 shadow-[0_0_8px_#fde68a]" />
          <span className="absolute right-[8%] bottom-[16%] size-1 rounded-full bg-amber-100/90 shadow-[0_0_8px_#fde68a]" />
          <span className="absolute bottom-[8%] left-[24%] size-1 rounded-full bg-amber-200/70" />
        </div>

        <button
          type="button"
          aria-label="Dismiss New Year greeting"
          onClick={() => setVisibleOn(null)}
          className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-2xl font-light leading-none text-white/90 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="mx-auto inline-flex items-center justify-center rounded-lg bg-white px-3 py-1.5 shadow-lg">
          <Image src="/logo.png" alt="CET TEST" width={108} height={36} className="h-7 w-auto object-contain" />
        </div>
        <div role="status">
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f8e6b7] sm:text-xs">Happy New Year</p>
          <p className="mt-1 bg-[linear-gradient(180deg,#fff5cc_10%,#f7d889_43%,#c8913e_82%,#f9da8e_100%)] bg-clip-text text-[clamp(4rem,19vw,6rem)] font-black leading-[0.98] tracking-[-0.07em] text-transparent drop-shadow-[0_3px_10px_rgba(234,199,115,0.15)]">2027</p>
          <div aria-hidden="true" className="mx-auto mt-4 flex max-w-[180px] items-center justify-center gap-2 text-[#eac97d]">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#eac97d]" />
            <span className="text-[10px]">◆</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#eac97d]" />
          </div>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-[#102640] to-[#09192e] px-6 pb-6 pt-5 text-center sm:px-8">
        <p lang="hi" className="text-lg font-bold leading-relaxed text-[#ffdf96] sm:text-xl">नववर्ष की हार्दिक शुभकामनाएँ!</p>
        <p lang="hi" className="mx-auto mt-2.5 max-w-[310px] text-[14px] font-normal leading-[1.8] text-slate-200 sm:text-[15px]">इस नए साल में आपकी मेहनत रंग लाए, सपने साकार हों और हर कदम सफलता की ओर बढ़े।</p>
        <p className="mt-3 text-xs font-medium text-slate-300">New year. New goals. Let's make it count.</p>
        <button
          type="button"
          onClick={() => setVisibleOn(null)}
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#ffeab1]/70 bg-gradient-to-b from-[#fae2a0] to-[#e8b85d] px-4 py-2.5 text-sm font-bold text-[#17243a] shadow-[0_6px_20px_-5px_rgba(235,190,94,0.45)] transition-colors hover:from-[#fff0c5] hover:to-[#f3cb7d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09192e]"
        >
          Let's make 2027 our year <span aria-hidden="true">→</span>
        </button>
      </div>
    </aside>
  )
}
