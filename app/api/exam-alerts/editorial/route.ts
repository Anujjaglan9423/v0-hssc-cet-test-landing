import { NextResponse } from "next/server"
import { createProtectedDataClient } from "@/lib/supabase/protected-data"
import { getCurrentUser } from "@/lib/auth"
import { editorialState } from "@/lib/exam-alert-editorial-workbench"
import { fetchNoticePdf, extractNoticeDraft, ManualNoticeReview } from "@/lib/exam-alert-extraction"

export const runtime = "nodejs"
export const maxDuration = 90
export const dynamic = "force-dynamic"

const fields = "id,title,slug,category,status,description,tags,featured_image_url,updated_at"
const json = (data: unknown, status = 200) => NextResponse.json(data, {
  status, headers: { "Cache-Control": "private, no-store" },
})

export async function GET() {
  if ((await getCurrentUser())?.role !== "admin") return json({ error: "Unauthorized" }, 401)
  try {
    const db = createProtectedDataClient()
    const notices = []
    const pageSize = 200
    const cap = 2000
    let truncated = false
    for (let offset = 0; offset < cap; offset += pageSize) {
      const { data, error } = await db.from("blogs").select(fields)
        .eq("category", "Exam Alert").eq("status", "publish")
        .order("created_at", { ascending: false }).order("id", { ascending: false })
        .range(offset, offset + pageSize - 1)
      if (error) return json({ error: "Unable to load editorial queue" }, 500)
      for (const row of data ?? []) notices.push({
        id: row.id, title: row.title, slug: row.slug, state: editorialState(row),
      })
      if ((data?.length ?? 0) < pageSize) break
      if (offset + pageSize === cap) truncated = true
    }
    return json({ notices, truncated })
  } catch {
    return json({ error: "Unable to load editorial queue" }, 500)
  }
}

export async function POST(request: Request) {
  let stage: "notice lookup" | "official PDF fetch" | "AI generation" = "notice lookup"
  if ((await getCurrentUser())?.role !== "admin") return json({ error: "Unauthorized" }, 401)
  try {
    const body = await request.json().catch(() => null)
    if (!body || typeof body.id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.id) ||
      body.confirmSourceReviewed !== true || typeof body.expectedUpdatedAt !== "string") {
      return json({ error: "Confirm the official PDF contains no candidate personal data and reload the editor before generating." }, 400)
    }
    const { data: row, error } = await createProtectedDataClient().from("blogs").select(fields)
      .eq("id", body.id).eq("category", "Exam Alert").eq("status", "publish").maybeSingle()
    if (error) return json({ error: "Unable to load notice" }, 500)
    if (!row) return json({ error: "Published exam alert not found" }, 404)
    if (row.updated_at !== body.expectedUpdatedAt) return json({ error: "Notice changed. Reload before generating a draft." }, 409)
    if (editorialState(row) !== "pdf") return json({ error: "This notice requires manual review or is already reviewed." }, 409)
    // The AI SDK resolves Vercel request-scoped OIDC itself, even when
    // process.env.VERCEL_OIDC_TOKEN is absent in a deployed function.
    // Do not reject valid deployments based on environment variables alone.
    stage = "official PDF fetch"
    const pdf = await fetchNoticePdf(row.featured_image_url!)
    stage = "AI generation"
    const description = await extractNoticeDraft(pdf)
    // No database writes: generated text is returned only to this admin editor.
    return json({ description, updatedAt: row.updated_at })
  } catch (error) {
    // Report only an allowlisted stage/error class and a numeric HTTP status.
    // Never log URLs, PDF bytes, model output, credentials or raw error messages.
    const kind = error instanceof Error ? error.name : "UnknownError"
    const known = ["Error", "TypeError", "AbortError", "TimeoutError", "GatewayAuthenticationError", "GatewayForbiddenError", "GatewayRateLimitError", "GatewayModelNotFoundError", "GatewayResponseError", "AI_APICallError", "AI_NoObjectGeneratedError", "ManualNoticeReview"]
    const statusCode = (error as { statusCode?: unknown } | null)?.statusCode
    console.warn("[exam-alert-editorial]", stage, known.includes(kind) ? kind : "OtherError",
      typeof statusCode === "number" ? statusCode : "")
    if (error instanceof ManualNoticeReview) return json({ error: error.message }, 422)
    if (stage === "official PDF fetch") return json({ error: "The server could not retrieve the official PDF. Open the original source and use the manual template; the live notice has not changed." }, 422)
    if (stage === "AI generation") {
      if (kind === "GatewayAuthenticationError" || kind === "GatewayForbiddenError") return json({ error: "AI Gateway authentication or permission is unavailable. Use the manual template; the live notice has not changed." }, 503)
      return json({ error: "Official PDF retrieved, but AI draft generation failed. Use manual review; the live notice has not changed." }, 422)
    }
    return json({ error: "Unable to load notice for review. Reload the editor; the live notice has not changed." }, 500)
  }
}
