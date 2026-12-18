import type { createAdminClient } from "@/lib/supabase/server"
import { noticeTemplate } from "./exam-alert-details"
import { REVIEW_TAG } from "./exam-alert-editorial"
import { EXTRACTION_PENDING, EXTRACTION_READY, EXTRACTION_MANUAL } from "./exam-alert-extraction-status"
import { ManualNoticeReview, fetchNoticePdf, extractNoticeDraft } from "./exam-alert-extraction"

export const EXTRACTION_BATCH_SIZE = 6

export async function processNoticeExtractionQueue(
  db: ReturnType<typeof createAdminClient>,
  readDraft: (url: string) => Promise<string> = async url => extractNoticeDraft(await fetchNoticePdf(url)),
) {
  const { data, error } = await db.from("blogs")
    .select("id,title,featured_image_url,description,tags,updated_at")
    .eq("category", "Exam Alert").eq("status", "draft")
    .eq("description", noticeTemplate).contains("tags", [EXTRACTION_PENDING])
    .order("created_at", { ascending: true }).limit(EXTRACTION_BATCH_SIZE)
  if (error) throw new Error("Unable to load the PDF extraction queue")

  const results = await Promise.all((data ?? []).map(async row => {
    const tags: string[] = Array.isArray(row.tags) ? row.tags : []
    if (tags.includes(REVIEW_TAG)) return { id: row.id, title: row.title, status: "skipped" }
    let description = noticeTemplate
    let state = EXTRACTION_READY
    let reason: string | undefined
    try {
      // Candidate-level lists are better reviewed locally rather than
      // transmitting bulk individual records to the model.
      if (/merit list|candidate[s]? list|list of candidate|roll number list|selection list|shortlist|result|परिणाम|अभ्यर्थियों की सूची/i.test(row.title)) {
        throw new ManualNoticeReview("Candidate lists/results require manual review")
      }
      description = await readDraft(row.featured_image_url ?? "")
    } catch (error) {
      state = EXTRACTION_MANUAL
      reason = error instanceof ManualNoticeReview ? error.message : "PDF fetch or AI generation failed; retry manually"
      console.warn("[exam-alert-extraction]", row.id, reason)
    }

    // Compare-and-set: never change an edited or published row or one completed
    // by another request. The cron does not set status, review tag, title or URL.
    let update = db.from("blogs").update({
      description,
      tags: [...tags.filter(tag => ![EXTRACTION_PENDING, EXTRACTION_READY, EXTRACTION_MANUAL, REVIEW_TAG].includes(tag)), state],
      updated_at: new Date().toISOString(),
    }).eq("id", row.id).eq("category", "Exam Alert").eq("status", "draft")
      .eq("description", noticeTemplate).contains("tags", [EXTRACTION_PENDING])
    update = row.updated_at ? update.eq("updated_at", row.updated_at) : update.is("updated_at", null)
    const { data: saved, error: saveError } = await update.select("id").maybeSingle()
    if (saveError) return { id: row.id, title: row.title, status: "error", reason: "Draft update failed" }
    return { id: row.id, title: row.title, status: saved ? (state === EXTRACTION_READY ? "ready" : "manual") : "skipped", reason }
  }))
  return { processed: results.length, ready: results.filter(r => r.status === "ready").length, manual: results.filter(r => r.status === "manual").length, results }
}
