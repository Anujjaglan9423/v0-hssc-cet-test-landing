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

export type NoticeDetails = Record<(typeof detailFields)[number][0], string>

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
    const field = detailFields.find(([, title]) => title.toLowerCase() === plain(match[1]).toLowerCase())
    const value = plain(match[2])
    if (field && value && !/^(enter verified information|not yet reviewed|\[.*\])$/i.test(value)) {
      if (result[field[0]]) return null // ambiguous duplicate section
      result[field[0]] = value
    }
  }
  return detailFields.every(([key]) => Boolean(result[key])) ? result as NoticeDetails : null
}

export const noticeTemplate = detailFields.map(([, label]) =>
  `<h2>${label}</h2><p>Enter verified information</p>`
).join("")

export function examAlertPath(slug: string) {
  return "/exam-alerts/" + encodeURIComponent(slug)
}
