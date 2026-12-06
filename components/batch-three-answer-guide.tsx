import Link from "next/link"
import { ANSWERS_UPDATED, batchThreeAnswers, type StudyAnswer } from "@/lib/batch-three-answers"
import type { BatchThreeStudyKey } from "@/lib/batch-three-study"
import { EDITORIAL_ID, ORGANIZATION_ID, SITE_URL, jsonLd } from "@/lib/seo-metadata"

function StudyAnswerBody({ item }: { item: StudyAnswer }) {
  return (
    <div className="mt-2 space-y-2 text-sm leading-relaxed sm:text-base">
      <p lang="en">{item.answer[0]}</p>
      <p lang="hi">{item.answer[1]}</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-primary underline underline-offset-4">
        {item.sources.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>
              <span lang="en">{label[0]}</span>{" / "}<span lang="hi">{label[1]}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function BatchThreeAnswerGuide({ studyKey }: { studyKey: BatchThreeStudyKey }) {
  const guide = batchThreeAnswers[studyKey]
  const [direct, followup] = guide.items
  const sectionId = `study-answers-${studyKey}`
  const pageUrl = new URL(guide.path, SITE_URL).href
  const sectionUrl = `${pageUrl}#${sectionId}`
  const citations = [...new Set(guide.items.flatMap(({ sources }) =>
    sources.map(({ href }) => new URL(href, SITE_URL).href)
  ))]
  const updateLabel = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(ANSWERS_UPDATED))
  const updateLabelHi = new Intl.DateTimeFormat("hi-IN", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(ANSWERS_UPDATED))
  const schema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "@id": sectionUrl,
    url: sectionUrl,
    name: direct.question[0],
    description: direct.answer[0],
    inLanguage: ["en-IN", "hi-IN"],
    isPartOf: pageUrl,
    learningResourceType: "Study questions and answers",
    educationalUse: "Exam preparation",
    dateModified: ANSWERS_UPDATED,
    isAccessibleForFree: true,
    citation: citations,
    author: {
      "@type": "Organization",
      "@id": EDITORIAL_ID,
      name: "CET TEST Editorial Team",
      url: `${SITE_URL}/editorial-policy`,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "CET TEST",
      url: SITE_URL,
    },
  }

  return (
    <section id={sectionId} aria-labelledby={`${sectionId}-heading`} className="my-8 scroll-mt-24 rounded-2xl border bg-card p-5 sm:p-7">
      <script
        id={`${sectionId}-schema`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <h2 id={`${sectionId}-heading`} className="text-xl font-bold sm:text-2xl">
        <span lang="en" className="block">{direct.question[0]}</span>
        <span lang="hi" className="mt-1 block text-lg">{direct.question[1]}</span>
      </h2>
      <StudyAnswerBody item={direct} />
      <article className="mt-5 border-t pt-5">
        <h3 className="font-semibold">
          <span lang="en" className="block">{followup.question[0]}</span>
          <span lang="hi" className="block">{followup.question[1]}</span>
        </h3>
        <StudyAnswerBody item={followup} />
      </article>
      <footer className="mt-5 border-t pt-4 text-sm text-muted-foreground">
        <p lang="en">
          CET TEST Editorial Team · Answers updated <time dateTime={ANSWERS_UPDATED}>{updateLabel}</time>
        </p>
        <p lang="hi">
          CET TEST संपादकीय टीम · उत्तर अपडेट किए गए <time dateTime={ANSWERS_UPDATED}>{updateLabelHi}</time>
        </p>
        <p lang="en" className="mt-2">CET TEST publishes these study explanations. Follow the linked records for official information.</p>
        <p lang="hi">ये अध्ययन व्याख्याएँ CET TEST प्रकाशित करता है। आधिकारिक जानकारी के लिए दिए गए स्रोत देखें।</p>
        <nav aria-label="Editorial policy and corrections" className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-primary underline underline-offset-4">
          <Link href="/editorial-policy"><span lang="en">Editorial policy</span>{" / "}<span lang="hi">संपादकीय नीति</span></Link>
          <Link href="/contact"><span lang="en">Report a correction</span>{" / "}<span lang="hi">सुधार भेजें</span></Link>
        </nav>
      </footer>
    </section>
  )
}
