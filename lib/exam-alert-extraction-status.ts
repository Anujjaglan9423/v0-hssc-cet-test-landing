// Leave room for multipart overhead below the serverless request-body limit.
export const MAX_EDITORIAL_UPLOAD_BYTES = 3 * 1024 * 1024

export const EXTRACTION_PENDING = "PDF extraction pending"
export const EXTRACTION_READY = "AI draft - review required"
export const EXTRACTION_MANUAL = "PDF extraction needs manual review"

// Only likely document links enter the AI queue. General navigation and
// credential-based portals are left for manual review.
export function initialExtractionTag(url: string) {
  try {
    const { pathname } = new URL(url)
    return /\.pdf$/i.test(pathname) || /\/(?:file|api\/attachment|download|viewpdf)(?:\/|\.|$)/i.test(pathname)
      ? EXTRACTION_PENDING : EXTRACTION_MANUAL
  } catch { return EXTRACTION_MANUAL }
}

export function removeExtractionReviewNotes(html: string) {
  return html.replace(/<h[23]\b[^>]*>PDF source references for editorial review<\/h[23]\s*>[\s\S]*$/i, "").trim()
}

// Conservative routing, not a guarantee that a document contains no personal
// records. An editor must inspect the complete source before on-demand AI use.
// Match Hindi variants and common misspellings observed in official titles.
export function isCandidateRecordNotice(title: string, source?: string | null) {
  const normalized = title.normalize("NFKC").replace(/[\u200b-\u200d\ufeff]/g, "")
  if (/merit|\blists?\b|roll[\s_-]*no|short[\s_-]*list|result|recomm[aeo]n?d|recommend|document[\s_-]*verif|scrutiny|allocation|withhold|rejection|response[\s_-]*sheet|marks[\s_-]*(?:obtained|secured|sheet)|परिणाम|सूची|सुची|सूचि|श्रेष्ठता|प्रवीणता|मेरिट|चयन संस्तुति|चयन संस्तूति|संस्तुति|सन्निरीक्षा|सन्निरिक्षा|सन्निरीक्षण|सन्निरिक्षण|अभिलेख\s*(?:सत्यापन|परीक्षण|संवीक्षा)|अभ्यर्थन\s*निरस्तीकरण|अनुक्रमांक|प्रमाणपत्र\s*सत्यापन/i.test(normalized)) return true
  // URLs sometimes identify result files even when the title does not.
  try {
    const path = decodeURIComponent(new URL(source ?? "").pathname).replace(/[-_]/g, " ")
    return /\b(?:results?|merit|shortlist|roll\s*no|allocation|recommendation|marksheet)\b/i.test(path)
  } catch { return false }
}
