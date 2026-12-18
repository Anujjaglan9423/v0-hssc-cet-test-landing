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
