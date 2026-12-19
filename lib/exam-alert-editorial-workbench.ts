import { parseNoticeDetails } from "./exam-alert-details"
import { officialNoticeUrl, reviewedSummary, REVIEW_TAG } from "./exam-alert-editorial"
import { initialExtractionTag, EXTRACTION_PENDING } from "./exam-alert-extraction-status"
import { reviewedNotices } from "./exam-alert-reviewed-notices"

export type EditorialNotice = {
  title: string
  category: string | null
  status: string
  description: string | null
  tags: unknown
  featured_image_url: string | null
}

export function isCandidateRecordNotice(title: string) {
  return /merit|candidate[s]? list|list of candidate|roll number list|selection list|shortlist|result|recommendation|document verification|परिणाम|अभ्यर्थियों की सूची|चयन सूची|मेरिट|प्रमाणपत्र सत्यापन/i.test(title)
}

export function editorialState(row: EditorialNotice): "reviewed" | "pdf" | "manual" | "not-applicable" {
  if (row.category !== "Exam Alert" || row.status !== "publish") return "not-applicable"
  const source = officialNoticeUrl(row.featured_image_url)
  if (source && ((reviewedSummary(row.description, row.tags) && parseNoticeDetails(row.description)) || reviewedNotices[source])) return "reviewed"
  // Don't send candidate records, questionable sources or partially reviewed
  // articles for automatic extraction. Their existing content stays intact.
  if (!source || isCandidateRecordNotice(row.title) || initialExtractionTag(source) !== EXTRACTION_PENDING ||
      (Array.isArray(row.tags) && row.tags.includes(REVIEW_TAG))) return "manual"
  return "pdf"
}
