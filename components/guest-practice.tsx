"use client"

import { useState } from "react"
import Link from "next/link"
import { guestPractice } from "@/lib/guest-practice"
import type { TabKey } from "@/app/mock-test/category-seo"

export default function GuestPractice({ category }: { category: TabKey }) {
  const set = guestPractice[category]
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [review, setReview] = useState(false)
  const correct = set.questions.filter((item, index) => answers[index] === item.answer).length
  return (
    <section id="guest-practice" aria-labelledby="guest-practice-title" className="mt-8 scroll-mt-28 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <h2 id="guest-practice-title" className="text-2xl font-bold">{set.title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">10 original practice questions with worked explanations. No account, payment or timer required. These are sample learning questions, not an official paper or a prediction of the exam pattern.</p>
      <p className="mt-3 text-sm font-medium" aria-live="polite">{Object.keys(answers).length} of {set.questions.length} answered</p>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {set.questions.map((item, index) => (
          <fieldset key={index} className="min-w-0 rounded-xl border border-border p-4" disabled={review}>
            <legend className="px-1 text-xs font-semibold text-primary">{index + 1}. {item.topic}</legend>
            <p className="mb-3 font-medium">{item.prompt}</p>
            <div className="grid gap-2">
              {item.options.map((option, optionIndex) => (
                <label key={optionIndex} className="flex cursor-pointer items-start gap-2 rounded-lg border border-border p-2.5 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input className="mt-1 accent-primary" type="radio" name={`guest-${category}-${index}`} checked={answers[index] === optionIndex} onChange={() => setAnswers(previous => ({ ...previous, [index]: optionIndex }))} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {review && <div className="mt-3 rounded-lg bg-muted p-3 text-sm leading-6">
              <strong>{answers[index] === item.answer ? "Correct" : answers[index] === undefined ? "Skipped" : "Incorrect"} · Answer: {item.options[item.answer]}</strong>
              <p>{item.explanation}</p>
            </div>}
          </fieldset>
        ))}
      </div>
      {review ? (
        <div className="mt-5" role="status">
          <p className="font-bold">Score: {correct}/{set.questions.length} · {Object.keys(answers).length - correct} incorrect · {set.questions.length - Object.keys(answers).length} skipped</p>
          <p className="mt-1 text-sm text-muted-foreground">Review missed topics before attempting a full test. Guest results are not saved to your account or leaderboard.</p>
          <button type="button" className="mt-3 rounded-lg border border-border px-4 py-2 font-medium" onClick={() => { setAnswers({}); setReview(false); document.getElementById("guest-practice")?.scrollIntoView() }}>Try again</button>
        </div>
      ) : <button type="button" className="mt-5 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground" onClick={() => setReview(true)}>Check answers & explanations</button>}
      <p className="mt-4 text-sm text-muted-foreground">Want saved progress and further tests? <Link href="/signup" className="font-semibold text-primary underline">Create a free account</Link>.</p>
    </section>
  )
}
