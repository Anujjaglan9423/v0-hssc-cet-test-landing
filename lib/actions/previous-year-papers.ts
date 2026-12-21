"use server"

import { HeadObjectCommand, type S3Client } from "@aws-sdk/client-s3"
import { GetObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { getCurrentUser } from "@/lib/auth"
import { createAdminClient } from "@/lib/supabase/server"
import { getR2Config } from "@/lib/r2-storage"

const MAX_PDF_BYTES = 50 * 1024 * 1024
const paperKey = /^previous-year-papers\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\.pdf$/i
const paperFields = z.object({
  title: z.string().trim().min(2).max(160),
  exam_name: z.string().trim().min(2).max(120),
  sub_exam_name: z.string().trim().max(120).optional().nullable(),
  paper_type: z.enum(["full", "subject", "topic"]),
  subject: z.string().trim().max(120).optional().nullable(),
  topic: z.string().trim().max(120).optional().nullable(),
  exam_year: z.coerce.number().int().min(1950).max(2100),
  file_name: z.string().trim().min(1).max(255),
  file_size_bytes: z.number().int().min(5).max(MAX_PDF_BYTES),
})

async function requireAdmin() {
  const user = await getCurrentUser()
  if (!user || user.role !== "admin") throw new Error("Unauthorized")
  return user
}

const batchPaperFields = paperFields.extend({
  storage_key: z.string().regex(paperKey),
})

// Verify content as well as the caller-controlled Content-Type and length.
// Range request is pinned to the HEAD ETag, and never reads the whole PDF.
// PDF magic is a format check, not a malware/structural scanner.
async function verifyUploadedPdf(client: S3Client, bucket: string, key: string, size: number) {
  const object = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
  if (object.ContentType !== "application/pdf" || object.ContentLength !== size || !object.ETag) {
    throw new Error("The uploaded file could not be verified as a PDF.")
  }
  const part = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key, Range: "bytes=0-4", IfMatch: object.ETag }))
  if (part.ContentLength !== 5 || part.ContentRange !== `bytes 0-4/${size}` || !part.Body) {
    const body = part.Body as { destroy?: () => void } | undefined
    body?.destroy?.()
    throw new Error("The uploaded file could not be verified as a PDF.")
  }
  const bytes = await part.Body.transformToByteArray()
  if (bytes.length !== 5 || Buffer.from(bytes).toString("ascii") !== "%PDF-") {
    throw new Error("The uploaded file could not be verified as a PDF.")
  }
}

function validatePaperScope(input: z.infer<typeof paperFields>) {
  if (input.paper_type === "full" && (input.subject || input.topic)) throw new Error("Full exam PDFs cannot have a subject or topic.")
  if (input.paper_type === "subject" && (!input.subject || input.topic)) throw new Error("Choose a subject for a subject-wise PDF.")
  if (input.paper_type === "topic" && (!input.subject || !input.topic)) throw new Error("Choose both a subject and topic for a topic-wise PDF.")
}

export async function listActivePreviousYearPapers() {
  try {
    const db = createAdminClient()
    const { data, error } = await db.from("previous_year_papers")
      .select("id, title, exam_name, sub_exam_name, paper_type, subject, topic, exam_year, file_name, file_size_bytes, created_at")
      .eq("is_active", true).order("exam_year", { ascending: false }).order("created_at", { ascending: false })
    if (error) throw error
    return data ?? []
  } catch (error) {
    console.error("Unable to load previous-year papers:", error)
    return []
  }
}

export async function savePreviousYearPaper(rawInput: unknown, storageKey: string) {
  const user = await requireAdmin()
  const input = paperFields.parse(rawInput)
  validatePaperScope(input)
  if (!paperKey.test(storageKey)) throw new Error("Invalid storage key.")

  const { bucket, client } = getR2Config()
  await verifyUploadedPdf(client, bucket, storageKey, input.file_size_bytes)

  const db = createAdminClient()
  const { error } = await db.from("previous_year_papers").insert({
    ...input,
    sub_exam_name: input.sub_exam_name || null,
    subject: input.subject || null,
    topic: input.topic || null,
    storage_key: storageKey,
    created_by: user.id,
    is_active: true,
  })
  if (error) {
    // Failed/ambiguous DB writes must not delete a possibly linked object.
    throw new Error("Could not save this paper. Check the exam details and try again.")
  }
  revalidatePath("/previous-year-papers")
  revalidatePath("/admin/previous-year-papers")
  return { success: true }
}

export async function savePreviousYearPapersBatch(rawInput: unknown) {
  const user = await requireAdmin()
  const papers = z.array(batchPaperFields).min(1).max(50).parse(rawInput)
  const storageKeys = papers.map((paper) => paper.storage_key)
  const { bucket, client } = getR2Config()
  try {
    if (new Set(storageKeys).size !== storageKeys.length) throw new Error("Each CSV row must reference a different PDF file.")
    papers.forEach(validatePaperScope)

    for (let offset = 0; offset < papers.length; offset += 5) {
      const group = papers.slice(offset, offset + 5)
      await Promise.all(group.map((paper) => verifyUploadedPdf(client, bucket, paper.storage_key, paper.file_size_bytes)))
    }

    const db = createAdminClient()
    const { error } = await db.from("previous_year_papers").insert(papers.map(({ storage_key, ...paper }) => ({
      ...paper,
      sub_exam_name: paper.sub_exam_name || null,
      subject: paper.subject || null,
      topic: paper.topic || null,
      storage_key,
      created_by: user.id,
      is_active: true,
    })))
    if (error) throw new Error("Could not save these papers. Check the CSV data and try again.")
  } catch (error) {
    // Preserve objects: DB and R2 cannot be mutated in one transaction.
    throw error instanceof Error ? error : new Error("Could not import these papers.")
  }

  revalidatePath("/previous-year-papers")
  revalidatePath("/admin/previous-year-papers")
  return { success: true, count: papers.length }
}

export async function cleanupUnlinkedPreviousYearPaperUploads(rawInput: unknown) {
  await requireAdmin()
  z.array(z.string().regex(paperKey)).max(50).parse(rawInput)
  // Defer physical cleanup until an offline reference reconciliation. A
  // live check-then-delete can race another save or an ambiguous DB response.
  return { success: true, deferred: true }
}

export async function getPreviousYearPaperUrl(id: string, disposition: "inline" | "attachment" = "inline") {
  const parsedId = z.string().uuid().parse(id)
  const parsedDisposition = z.enum(["inline", "attachment"]).parse(disposition)
  const db = createAdminClient()
  const { data, error } = await db.from("previous_year_papers").select("storage_key, file_name").eq("id", parsedId).eq("is_active", true).maybeSingle()
  if (error || !data || !paperKey.test(data.storage_key)) throw new Error("This paper is no longer available.")
  const { bucket, client } = getR2Config()
  const safeFileName = data.file_name.replace(/[^a-zA-Z0-9._-]/g, "_")
  const url = await getSignedUrl(client, new GetObjectCommand({ Bucket: bucket, Key: data.storage_key, ResponseContentDisposition: `${parsedDisposition}; filename="${safeFileName}"` }), { expiresIn: 900 })
  if (parsedDisposition === "attachment") {
    try {
      const { error: trackingError } = await db.rpc("increment_previous_year_paper_download_count", { paper_id: parsedId })
      if (trackingError) console.error("[previous-year-papers] Could not record a download request.", trackingError)
    } catch (trackingError) {
      console.error("[previous-year-papers] Could not record a download request.", trackingError)
    }
  }
  return { url }
}

export async function listAdminPreviousYearPapers() {
  await requireAdmin()
  const db = createAdminClient()
  const { data, error } = await db.from("previous_year_papers")
    .select("id, title, exam_name, sub_exam_name, paper_type, subject, topic, exam_year, file_name, file_size_bytes, download_count, is_active, created_at")
    .order("created_at", { ascending: false })
  if (error) throw new Error("Could not load the question-paper list.")
  return data ?? []
}

export async function setPreviousYearPaperActive(id: string, isActive: boolean) {
  await requireAdmin()
  const parsedId = z.string().uuid().parse(id)
  const db = createAdminClient()
  const { error } = await db.from("previous_year_papers").update({ is_active: isActive }).eq("id", parsedId)
  if (error) throw new Error("Could not update this paper.")
  revalidatePath("/previous-year-papers")
  revalidatePath("/admin/previous-year-papers")
  return { success: true }
}

export async function deletePreviousYearPaper(id: string) {
  await requireAdmin()
  const parsedId = z.string().uuid().parse(id)
  const db = createAdminClient()
  const { data, error } = await db.from("previous_year_papers").delete().eq("id", parsedId).select("storage_key").single()
  if (error) throw new Error("Could not delete this paper.")
  // Remove listing immediately; retain object for controlled reconciliation.
  revalidatePath("/previous-year-papers")
  revalidatePath("/admin/previous-year-papers")
  return { success: true }
}

export async function getPreviousYearPaperDownloadTrends() {
  await requireAdmin()
  const db = createAdminClient()
  const { data, error } = await db.rpc("get_previous_year_paper_download_trends", { p_months: 12 })
  if (error) throw new Error("Could not load monthly download trends.")

  const trends = (data ?? []) as Array<{ month_start: string; download_count: number | string }>
  return trends.map((trend) => ({
    month_start: trend.month_start,
    download_count: Number(trend.download_count),
  }))
}
