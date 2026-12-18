import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth"
import { processNoticeExtractionQueue } from "@/lib/exam-alert-extraction-queue"

export const maxDuration = 90
export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!(secret && request.headers.get("authorization") === `Bearer ${secret}`) &&
      (await getCurrentUser())?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  // On Vercel, OIDC is preferred; local deployments can use an existing API key.
  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN) {
    return NextResponse.json({ error: "AI Gateway credentials are not configured. Pending drafts were not changed." }, { status: 503 })
  }
  try {
    return NextResponse.json(await processNoticeExtractionQueue(createAdminClient()))
  } catch {
    return NextResponse.json({ error: "Unable to process the extraction queue" }, { status: 500 })
  }
}

export const POST = GET
