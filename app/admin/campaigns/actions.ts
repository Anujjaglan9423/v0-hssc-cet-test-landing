"use server"

import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { requireAdmin } from "@/lib/auth"
import { getWhatsAppCampaignConfig, sendCampaignEmail, sendCampaignWhatsApp } from "@/lib/campaign-providers"
import { getCommunicationDb } from "@/lib/student-communication"
import { hasConfirmationMailer } from "@/lib/student-communication-mail"
import { readCampaignSummary } from "./data"
import type { CampaignChannel, CampaignDraft, DeliveryOutcome } from "./types"

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function startCampaign(draft: CampaignDraft) {
  const admin = await requireAdmin()
  if (!draft || typeof draft.id !== "string" || !uuid.test(draft.id) ||
      typeof draft.email !== "boolean" || typeof draft.whatsapp !== "boolean" ||
      (!draft.email && !draft.whatsapp)) {
    return { error: "Select at least one channel." }
  }

  const subject = typeof draft.subject === "string" ? draft.subject.trim() : ""
  const body = typeof draft.body === "string" ? draft.body.trim() : ""
  if (draft.email && (!subject || subject.length > 140 || /[\x00-\x1f\x7f]/.test(subject) ||
      !body || body.length > 4_000)) {
    return { error: "Enter an email subject of up to 140 characters and a message of up to 4,000 characters." }
  }

  const whatsapp = draft.whatsapp ? getWhatsAppCampaignConfig() : null
  if ((draft.email && !hasConfirmationMailer()) || (draft.whatsapp && !whatsapp)) {
    return { error: "A selected channel needs provider configuration." }
  }

  const db = getCommunicationDb()
  const { data, error } = await db.rpc("start_student_campaign", {
    p_id: draft.id,
    p_admin: admin.id,
    p_email_subject: draft.email ? subject : null,
    p_email_body: draft.email ? body : null,
    p_whatsapp_template: whatsapp?.template ?? null,
    p_whatsapp_language: whatsapp?.language ?? null,
  })

  if (error) throw new Error("Could not verify the campaign start")
  if (data === "empty") return { error: "Nobody is currently opted in on the selected channels." }
  if (data === "active") return { error: "A campaign is already in progress. Refresh to see its status." }
  const { data: campaign, error: summaryError } = await db.from("student_campaigns")
    .select("id, created_at, email_subject, whatsapp_template")
    .eq("id", draft.id)
    .single()
  if (summaryError || !campaign) throw new Error("Could not load the new campaign")
  return { campaign: await readCampaignSummary(campaign) }
}

interface ClaimedDelivery {
  id: string
  channel: CampaignChannel
  destination: string | null
}

export async function sendCampaignBatch(campaignId: string) {
  await requireAdmin()
  if (typeof campaignId !== "string" || !uuid.test(campaignId)) return { error: "Invalid campaign." }

  const db = getCommunicationDb()
  const { data: campaign, error } = await db.from("student_campaigns")
    .select("id, created_at, email_subject, email_body, whatsapp_template, whatsapp_language")
    .eq("id", campaignId)
    .single()
  if (error || !campaign) return { error: "Could not load this campaign." }

  const { id, created_at, email_subject, email_body, whatsapp_template, whatsapp_language } = campaign
  const summary = { id, created_at, email_subject, whatsapp_template }
  const whatsapp = getWhatsAppCampaignConfig()
  if ((email_subject && !hasConfirmationMailer()) || (whatsapp_template && !whatsapp)) {
    return { error: "Restore the selected provider configuration to resume this campaign." }
  }

  // Load the image before claiming messages so a packaging error leaves the queue intact.
  const logo = email_subject ? await readFile(join(process.cwd(), "public", "logo.png")) : null
  const { data, error: claimError } = await db.rpc("claim_student_campaign_batch", { p_campaign_id: campaignId })
  if (claimError) throw new Error("Could not claim the next campaign batch")

  const deliveries: ClaimedDelivery[] = data
  if (deliveries.length) {
    const results = await Promise.all(deliveries.map(async ({ id, channel, destination }) => {
      let status: DeliveryOutcome = "skipped"
      if (destination && channel === "email" && logo && email_subject && email_body) {
        status = await sendCampaignEmail(destination, email_subject, email_body, logo)
      }
      if (destination && channel === "whatsapp" && whatsapp && whatsapp_template && whatsapp_language) {
        status = await sendCampaignWhatsApp(whatsapp, destination, whatsapp_template, whatsapp_language)
      }
      return { id, status }
    }))

    const { error: finishError } = await db.rpc("finish_student_campaign_batch", {
      p_campaign_id: campaignId,
      p_results: results,
    })
    if (finishError) throw new Error("Could not save the campaign results")
  }

  return { campaign: await readCampaignSummary(summary), processed: deliveries.length }
}
