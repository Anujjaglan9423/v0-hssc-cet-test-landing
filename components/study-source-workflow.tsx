import Link from "next/link"

const authorities = [
  { name: "HSSC / Haryana", href: "https://www.hssc.gov.in/examsyllabus", source: "Official HSSC syllabus", guide: "/haryana-exam-syllabus", practice: "/mock-test/haryana", check: "Match the advertisement, group or post and exam stage. Do not assume the CET syllabus applies unchanged to every subsequent recruitment." },
  { name: "SSC", href: "https://ssc.gov.in/for-candidates/syllabus", source: "Official SSC syllabus", guide: "/exams/ssc", practice: "/mock-test/ssc", check: "Choose the relevant exam and tier; check the applicable subject distribution and marking instructions in its notice." },
  { name: "UKSSSC / Uttarakhand", href: "https://sssc.uk.gov.in/document-category/syllabus/", source: "Official UKSSSC syllabus", guide: "/exams/uksssc", practice: "/mock-test/uttarakhand", check: "Match the advertised post, such as police constable or forest guard, rather than using another post's syllabus." },
  { name: "Railway RRB", href: "https://www.rrbcdg.gov.in/", source: "Official RRB Chandigarh", guide: "/exams/railway", practice: "/mock-test/railway", check: "Use your regional RRB's official website and the applicable Centralised Employment Notice (CEN). Check the stage and any separate aptitude requirements." },
]

export default function StudySourceWorkflow() {
  return (
    <section aria-labelledby="official-syllabus-heading" className="border-t border-border py-10 sm:py-14">
      <h2 id="official-syllabus-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Match your preparation to the official syllabus</h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Before choosing a mock test, write down your exam name, advertisement or CEN number, stage, and syllabus publication date. Check any later amendments on the recruiting body's official website. CET TEST guides are independent preparation resources.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {authorities.map((authority) => (
          <article key={authority.name} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 className="text-lg font-semibold">{authority.name}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{authority.check}</p>
            <a href={authority.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-2">{authority.source}</a>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <Link href={authority.guide} className="font-medium text-primary underline">CET TEST {authority.name} guide</Link>
              <Link href={authority.practice} className="font-medium text-primary underline">{authority.name} mock tests</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-border bg-muted/30 p-5 sm:p-6">
        <h3 className="text-lg font-semibold">Turn a mock-test result into your next revision task</h3>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">Example: you answer 14 correctly, 4 incorrectly and skip 2 in a 20-question practice set. Attempt accuracy is 14 ÷ 18 ≈ 77.8%; coverage is 18 ÷ 20 = 90%. These measures are for practice analysis, not official marks or an eligibility threshold.</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>For concept errors, find the exact syllabus topic, revise the rule, and solve two new questions without notes.</li>
          <li>For calculation or reading errors, redo the original question slowly and note the step where the mistake occurred.</li>
          <li>For skipped questions, decide whether you lacked knowledge or time. Try another short timed set after revision and compare both accuracy and coverage.</li>
        </ul>
        <Link href="/previous-year-papers" className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-2">Review previous-year paper resources</Link>
      </div>
    </section>
  )
}
