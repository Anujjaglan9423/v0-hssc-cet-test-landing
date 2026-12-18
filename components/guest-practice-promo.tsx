import Link from "next/link"
import { guestPractice } from "@/lib/guest-practice"
import type { TabKey } from "@/app/mock-test/category-seo"

export default function GuestPracticePromo() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="guest-promo-title">
      <h2 id="guest-promo-title" className="text-3xl font-bold tracking-tight">Start practising without an account</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">Choose a short practice set. Attempt 10 questions and immediately review the worked answers.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(guestPractice) as TabKey[]).map(key => (
          <Link key={key} href={`/mock-test/${key}#guest-practice`} className="rounded-xl border border-border bg-card p-4 hover:border-primary">
            <h3 className="font-semibold text-foreground">{guestPractice[key].title}</h3>
            <p className="mt-2 text-sm font-medium text-primary">10 questions · Start practice →</p>
          </Link>
        ))}
      </div>
      <article className="mt-5 rounded-xl border border-border bg-muted/30 p-4">
        <h3 className="font-semibold">Worked example: percentages</h3>
        <p className="mt-2 text-sm leading-6">A bag marked ₹800 is sold at 15% off. Find 10% (₹80) plus 5% (₹40) to calculate the discount of ₹120. Subtract from the marked price: ₹680. In exam questions, distinguish the discount from the amount you actually pay.</p>
      </article>
    </section>
  )
}
