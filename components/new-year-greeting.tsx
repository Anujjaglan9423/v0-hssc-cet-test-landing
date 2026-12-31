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
      className="fixed inset-x-3 top-[calc(4.75rem+env(safe-area-inset-top))] z-[45] mx-auto w-auto max-w-sm overflow-hidden rounded-2xl border border-amber-300/50 bg-gradient-to-br from-[#081d38] via-[#123354] to-[#174b69] text-white shadow-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-amber-300/15 blur-2xl" />
      <button
        type="button"
        aria-label="Dismiss New Year greeting"
        onClick={() => setVisibleOn(null)}
        className="absolute right-2 top-2 flex size-10 items-center justify-center rounded-full text-xl text-white/80 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        <span aria-hidden="true">×</span>
      </button>
      <div role="status" className="relative pointer-events-none px-5 py-5 pr-12">
        <div className="mb-3 inline-flex rounded-md bg-white px-2 py-1">
          <Image src="/logo.png" alt="CET TEST" width={84} height={28} className="h-6 w-auto" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.17em] text-amber-200">New year, new goals <span aria-hidden="true">✦</span></p>
        <p className="mt-1 text-2xl font-extrabold leading-tight text-white">Happy New Year <span className="text-amber-300">2027!</span></p>
        <p lang="hi" className="mt-2 text-sm leading-relaxed text-slate-100">नया साल आपके सपनों, मेहनत और सफलता का साल बने। नववर्ष की हार्दिक शुभकामनाएँ!</p>
        <p className="mt-2 text-xs font-medium text-slate-300">Keep learning. Keep growing.</p>
      </div>
    </aside>
  )
}
