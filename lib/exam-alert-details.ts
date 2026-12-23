// Structured editorial information lives in the existing blog description field.
// All values are rendered as plain text, never as arbitrary HTML.
export const detailFields = [
  ["summary", "Summary"],
  ["notificationDate", "Official notification date"],
  ["advertisementNumber", "Advertisement number"],
  ["importantDates", "Important dates"],
  ["eligibility", "Eligibility"],
  ["applicationProcess", "Application process"],
  ["examinationDetails", "Examination details"],
  ["nextSteps", "What candidates should do next"],
] as const

export const optionalDetailFields = [
  ["applicationFee", "Application fee"],
  ["objectionFee", "Objection fee"],
  ["ageLimit", "Age limit"],
  ["vacancyDetails", "Vacancy details"],
  ["categoryVacancies", "Category-wise vacancies"],
  ["selectionProcess", "Selection process"],
  ["importantLinks", "Additional official links"],
  ["faq", "Frequently asked questions"],
] as const

export type NoticeDetails = Record<(typeof detailFields)[number][0], string>
  & Partial<Record<(typeof optionalDetailFields)[number][0], string>>

// A line containing "label | value" becomes a table row. Ordinary paragraphs
// are retained as text, so older reviewed records remain compatible.
export function noticeRows(value: string): [string, string][] | null {
  const lines = value.split("\n").map(line => line.trim()).filter(Boolean)
  const rows = lines.map(line => line.split("|").map(part => part.trim()))
  return rows.length && rows.every(row => row.length === 2 && row.every(Boolean))
    ? rows as [string, string][] : null
}

function plain(value: string) {
  return value.replace(/<br\s*\/?\s*>|<\/(?:p|li|div)>/gi, "\n")
    .replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/\r/g, "").trim()
}

export function parseNoticeDetails(html: string | null | undefined): NoticeDetails | null {
  if (typeof html !== "string") return null
  const result: Partial<NoticeDetails> = {}
  for (const match of html.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]\s*>([\s\S]*?)(?=<h[23]\b|$)/gi)) {
    const field = [...detailFields, ...optionalDetailFields].find(([, title]) => title.toLowerCase() === plain(match[1]).toLowerCase())
    const value = plain(match[2])
    if (field && value && !/^(enter verified information|not yet reviewed|\[.*\])$/i.test(value)) {
      if (result[field[0]]) return null // ambiguous duplicate section
      result[field[0]] = value
    }
  }
  return detailFields.every(([key]) => Boolean(result[key])) ? result as NoticeDetails : null
}

// Parsing a draft and approving it for public indexing are separate operations.
// Allow notice-specific explanations that a field is inapplicable; reject the
// extraction workflow's generic placeholders even when an editor adds the tag.
export function parseReviewedNoticeDetails(html: string | null | undefined): NoticeDetails | null {
  const details = parseNoticeDetails(html)
  if (!details) return null
  const normalized = (text: string) => text.replace(/\s+/g, " ").trim().toLowerCase()
  const placeholder = /^(?:not stated in this notice\. confirm against the original advertisement before publishing\.?|enter verified information|not yet reviewed|pending(?: editorial)? review|tbd|to be confirmed|n\/?a|unknown|not available|[-–—]+)[.!]?$/i
  for (const [key] of detailFields) {
    if (placeholder.test(normalized(details[key]))) return null
  }
  // Repeating the same filler in several sections is not substantive coverage.
  const values = detailFields.map(([key]) => normalized(details[key]))
  if (values.some(value => values.filter(other => other === value).length >= 3)) return null
  for (const [key] of optionalDetailFields) {
    if (details[key] && placeholder.test(normalized(details[key]!))) delete details[key]
  }
  return details
}

export const noticeTemplate = [...detailFields, ...optionalDetailFields].map(([, label]) =>
  `<h2>${label}</h2><p>Enter verified information</p>`
).join("")

export type ExamAlertMode = "public" | "student" | "admin"

export function examAlertBasePath(mode: ExamAlertMode = "public") {
  return mode === "student" ? "/student/exam-alerts" : mode === "admin" ? "/admin/alerts" : "/exam-alerts"
}

export function examAlertPath(slug: string, mode: ExamAlertMode = "public") {
  return examAlertBasePath(mode) + "/" + encodeURIComponent(slug)
}
