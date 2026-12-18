"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import type { PublicSiteStats } from "@/lib/public-site-stats"

export default function CTASection({ stats }: { stats: PublicSiteStats }) {
  return (
    <section className="py-28 bg-primary relative">
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Tag */}
        <p className="text-xs tracking-[0.25em] text-white uppercase mb-6">
          Free preparation resources
        </p>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Stop Guessing.
          <br />
          Start Cracking Exams.
        </h2>

        {/* Subheading */}
        <p className="mt-6 text-lg text-white leading-relaxed max-w-2xl mx-auto">
          Browse available practice for <span className="text-white font-medium">HSSC CET, SSC, Railway & Banking</span>.
          Built for aspirants who want results — not distractions.
        </p>

        {/* Divider */}
        <div className="w-16 h-[2px] bg-white/40 mx-auto my-10" />

        {/* Stats (minimal + premium) */}
        <div className="flex justify-center gap-10 text-left mb-12">
          <div>
            <p className="text-2xl font-semibold text-white">{stats.students === null ? "—" : stats.students.toLocaleString("en-IN")}</p>
            <p className="text-xs text-white">Student accounts</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-white">{stats.tests === null ? "—" : stats.tests.toLocaleString("en-IN")}</p>
            <p className="text-xs text-white">Tests</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-white">{stats.questions === null ? "—" : stats.questions.toLocaleString("en-IN")}</p>
            <p className="text-xs text-white">Active test questions</p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:text-black px-8 group cursor-pointer"><Link href="/signup">
              START FREE PRACTICE
            </Link></Button>

        </div>

        {/* Trust */}
        <p className="mt-6 text-xs text-white">
          Free mock tests and study resources. Some tests require a free account
        </p>
      </div>
    </section>
  )
}
