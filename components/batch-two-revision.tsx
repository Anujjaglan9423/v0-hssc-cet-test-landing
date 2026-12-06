import data from "@/lib/batch-two-revision.json"
import search from "@/lib/batch-two-search.json"
import { resources } from "@/lib/resource-catalog"
import Link from "next/link"

export default function BatchTwoRevision({ slug }: { slug: keyof typeof data }) {
  const lesson = data[slug]
  const topic = search[slug]
  const related = resources.find(resource => resource.path === `/haryana-gk/${topic.related}`)
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6" aria-label="Bilingual source-based revision">
      <div className="rounded-2xl border bg-card p-5 sm:p-8">
        <h2 className="text-2xl font-bold text-foreground"><span lang="en">{lesson.en}</span><span lang="hi" className="mt-1 block text-lg">{lesson.hi}</span></h2>
        <p className="mt-3 font-medium" lang="hi">{topic.headingHi}</p>
        <h3 className="mt-5 text-lg font-semibold"><span lang="en">{topic.question}</span><span lang="hi" className="block">{topic.questionHi}</span></h3>
        <div className="mt-5 space-y-5">
          {lesson.points.slice(0, 1).map(([en,hi]) => <div key={en} className="grid gap-4 rounded-xl border border-primary/30 bg-primary/5 p-4 leading-7 md:grid-cols-2"><p lang="en">{en}</p><p lang="hi">{hi}</p></div>)}
          <h3 className="text-lg font-semibold"><span lang="en">Further revision</span> / <span lang="hi">अतिरिक्त पुनरावृत्ति</span></h3>
          {lesson.points.slice(1).map(([en,hi]) => <div key={en} className="grid gap-4 rounded-xl border p-4 leading-7 md:grid-cols-2"><p lang="en">{en}</p><p lang="hi">{hi}</p></div>)}
        </div>
        <h3 className="mt-6 font-semibold"><span lang="en">References and related reading</span> / <span lang="hi">संदर्भ एवं संबंधित अध्ययन</span></h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
          {lesson.refs.map(([label,href]) => <li key={href}><a href={href} className="break-words text-foreground underline underline-offset-4">{label}</a></li>)}
        </ul>
        <nav aria-label="Related Haryana GK study topics" className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm">
          <Link className="underline underline-offset-4" href="/haryana-gk">All Haryana GK chapters</Link>
          {related && <Link className="underline underline-offset-4" href={related.path}>{related.title.split("|")[0].trim()}</Link>}
          <Link className="underline underline-offset-4" href="/mock-test/haryana">Haryana CET practice tests</Link>
          <Link className="underline underline-offset-4" href="/previous-year-papers">HSSC previous-year question papers</Link>
        </nav>
        <p className="mt-4 text-sm text-muted-foreground"><Link href="/editorial-policy" className="font-medium underline underline-offset-4">CET TEST editorial policy</Link><span lang="hi"> — संपादकीय नीति</span></p>
        <p className="mt-4 text-sm text-muted-foreground">Source-linked revision notes; historical figures retain their reference year. Additional legacy details may require further verification. <span lang="hi">स्रोत-आधारित पुनरावृत्ति; ऐतिहासिक आँकड़ों का संदर्भ वर्ष बनाए रखा गया है। अन्य पुराने विवरणों की अतिरिक्त पुष्टि आवश्यक हो सकती है।</span></p>
      </div>
    </section>
  )
}
