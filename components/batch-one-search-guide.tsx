import Link from "next/link"
import { batchOneSearch } from "@/lib/batch-one-search"
import notes from "@/lib/batch-one-notes.json"

export default function BatchOneSearchGuide({ path, children }: {
  path: string
  children?: React.ReactNode
}) {
  const item = batchOneSearch[path]
  const lesson = notes[path as keyof typeof notes]
  if (!item || !lesson) return null

  return (
    <section aria-label="Bilingual revision notes" className="batch-guidance mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {lesson.extra.length > 0 && (
        <fieldset className="flex flex-wrap gap-x-5 gap-y-2">
          <legend className="mb-1 font-semibold">Lesson language · <span lang="hi">पाठ की भाषा</span></legend>
          {["both", "en", "hi"].map((value, i) => (
            <label key={value} className="inline-flex min-h-11 cursor-pointer items-center gap-2">
              <input type="radio" name="lesson-language" value={value} defaultChecked={i === 0} />
              {["Both / दोनों", "English", "हिन्दी"][i]}
            </label>
          ))}
        </fieldset>
      )}
      {[
        {question: [item.question, item.questionHi], points: [[item.answer, item.answerHi]]},
        lesson, ...lesson.extra
      ].map(({ question, points }) => (
        <section key={question[0]} className="lesson-pair grid gap-6 rounded-2xl border bg-card p-5 sm:p-7 md:grid-cols-2">
          {["en", "hi"].map((lang, i) => (
            <div lang={lang} key={lang} className="min-w-0 space-y-3">
              <h2 className="text-xl font-semibold leading-relaxed">{question[i]}</h2>
              {points.map(point => <p className="leading-8" key={point[i]}>{point[i]}</p>)}
            </div>
          ))}
        </section>
      ))}
      {children}
      {lesson.drill.length > 0 && (
        <section className="rounded-2xl border bg-primary/5 p-5">
          <h2 className="text-lg font-bold">Check your answer · <span lang="hi">अभ्यास प्रश्न</span></h2>
          <p className="mt-3">{lesson.drill[0][0]}</p>
          <p lang="hi" className="mt-2">{lesson.drill[0][1]}</p>
          <details className="mt-3">
            <summary className="cursor-pointer py-2 underline">Answer and explanation · <span lang="hi">उत्तर और व्याख्या</span></summary>
            <p className="leading-8">{lesson.drill[1][0]}</p>
            <p className="leading-8" lang="hi">{lesson.drill[1][1]}</p>
          </details>
        </section>
      )}
      {lesson.references.length > 0 && (
        <section id="sources" className="scroll-mt-24 rounded-2xl border bg-muted/30 p-5">
          <h2 className="text-lg font-semibold">Source documents · <span lang="hi">स्रोत</span></h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            {lesson.references.map(([label, href]) => (
              <li key={href}><a className="underline underline-offset-4" href={href}>{label}</a></li>
            ))}
          </ul>
        </section>
      )}
      <nav aria-label="Related preparation resources">
        <h2 className="text-lg font-semibold">Continue studying · <span lang="hi">आगे पढ़ें</span></h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {item.links.map(link => (
            <li key={link.href}><Link className="block rounded-xl border p-4 font-medium underline underline-offset-4 hover:bg-muted" href={link.href}>{link.label}</Link></li>
          ))}
        </ul>
      </nav>
      <p className="text-sm leading-7">Independent study notes by CET TEST · <Link className="underline" href="/editorial-policy">Editorial policy</Link> · <Link className="underline" href="/contact">Report a correction</Link></p>
    </section>
  )
}
