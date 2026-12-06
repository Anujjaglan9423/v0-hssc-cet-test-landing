import { Card, CardContent } from "@/components/ui/card"
import AgencyLogo from "@/components/agency-logo"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const examCategories = [
  { name: "Haryana Exams", label: "HSSC CET, Haryana Police", key: "haryana", logo: "/exam-logos/hssc.svg" },
  { name: "Uttarakhand Exams", label: "UKSSSC, VDO, Patwari", key: "uttarakhand", logo: "/exam-logos/uksssc.svg" },
  { name: "SSC Exams", label: "CGL, CHSL, MTS", key: "ssc", logo: "/exam-logos/ssc.svg" },
  { name: "Railway Exams", label: "RRB NTPC, Group D, ALP", key: "railway", logo: "/exam-logos/railway.svg" },
  { name: "Banking Exams", label: "IBPS, SBI, RBI", key: "bank", logo: "/exam-logos/bank.svg" },
] as const

export default function ExamsSection({ layout = "carousel" }: { layout?: "carousel" | "grid" }) {
  const isGrid = layout === "grid"
  return (
    <section id="exams" className="bg-gradient-to-b from-white via-slate-50 to-white px-4 py-14 sm:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">Choose Your Exam Preparation</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">Select your exam category and open its available mock tests.</p>
        </div>
        <div className={isGrid ? "grid grid-cols-1 gap-4 py-3 sm:grid-cols-2 lg:grid-cols-3" : "flex gap-4 overflow-x-auto snap-x snap-mandatory py-3 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}>
          {examCategories.map((exam) => (
            <Link
              key={exam.key}
              href={`/mock-test/${exam.key}`}
              aria-label={`Open ${exam.name} mock tests`}
              className={`cursor-pointer group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isGrid ? "min-w-0" : "w-max shrink-0 snap-start"}`}
            >
              <Card className="h-full gap-0 rounded-2xl py-0 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"><CardContent className="flex min-h-[100px] items-center gap-3 p-4 text-left">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5">
                <AgencyLogo fallback={exam.logo} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-base font-bold text-slate-900 transition-colors group-hover:text-primary ${isGrid ? "break-words" : "whitespace-nowrap"}`}>{exam.name}</span>
                <span className={`mt-1 block text-xs leading-5 text-slate-500 ${isGrid ? "break-words" : "whitespace-nowrap"}`}>{exam.label}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-primary" />
              </CardContent></Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
