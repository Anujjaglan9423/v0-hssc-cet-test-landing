import BatchThreeAnswerGuide from "@/components/batch-three-answer-guide"
import Link from "next/link"
import { batchThreeStudy, type BatchThreeStudyKey, type BatchThreeStudyNote } from "@/lib/batch-three-study"

export default function BatchThreeStudyNotes({ studyKey }: { studyKey: BatchThreeStudyKey }) {
  const note: BatchThreeStudyNote = batchThreeStudy[studyKey]
  const headingId = `study-notes-${studyKey}`

  return (
    <>
      <BatchThreeAnswerGuide studyKey={studyKey} />
      <section aria-labelledby={headingId} className="my-8 rounded-2xl border bg-card p-5 sm:p-7">
        <h2 id={headingId} className="text-xl font-bold sm:text-2xl">
          <span lang="en" className="block">{note.heading[0]}</span>
          <span lang="hi" className="mt-1 block text-lg">{note.heading[1]}</span>
        </h2>
        <div className="mt-4 grid gap-3 text-sm leading-relaxed md:grid-cols-2">
          <p lang="en">{note.overview[0]}</p>
          <p lang="hi">{note.overview[1]}</p>
        </div>
        <h3 className="mt-5 font-semibold">
          <span lang="en">{note.studyHeading[0]}</span>
          {" / "}
          <span lang="hi">{note.studyHeading[1]}</span>
        </h3>
        <div className="mt-2 grid gap-3 text-sm leading-relaxed md:grid-cols-2">
          <p lang="en">{note.studyNote[0]}</p>
          <p lang="hi">{note.studyNote[1]}</p>
        </div>
        <ul className="mt-4 space-y-1 text-sm text-primary underline underline-offset-4">
          <li>
            <Link href={note.related.href}>
              <span lang="en">{note.related.label[0]}</span>
              {" / "}
              <span lang="hi">{note.related.label[1]}</span>
            </Link>
          </li>
          {note.source && (
            <li>
              <a href={note.source.href}>
                <span lang="en">{note.source.label[0]}</span>
                {" / "}
                <span lang="hi">{note.source.label[1]}</span>
              </a>
            </li>
          )}
        </ul>
      </section>
    </>
  )
}
