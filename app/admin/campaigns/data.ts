import "server-only"

import { getCommunicationDb } from "@/lib/student-communication"
import type { CampaignChannel, CampaignSummary, DeliveryStatus } from "./types"

const campaignColumns = "id, created_at, email_subject, whatsapp_template"

export async function readCampaignDashboard() {
  const db = getCommunicationDb()
  const [campaigns, audience] = await Promise.all([
    db.from("student_campaigns").select(campaignColumns).order("created_at", { ascending: false }).limit(10),
    db.from("student_campaign_audience_counts").select("channel, recipients"),
  ])
  if (campaigns.error || audience.error) throw new Error("Campaign data is unavailable")

  const recipients: Record<CampaignChannel, number> = { email: 0, whatsapp: 0 }
  for (const row of audience.data) recipients[row.channel as CampaignChannel] = row.recipients

  return { campaigns: await withProgress(campaigns.data), recipients }
}

export async function readCampaignSummary(campaign: Omit<CampaignSummary, "counts">) {
  const [summary] = await withProgress([campaign])
  return summary
}

async function withProgress(campaigns: Omit<CampaignSummary, "counts">[]) {
  if (!campaigns.length) return []

  const db = getCommunicationDb()
  const { data, error } = await db.from("student_campaign_progress")
    .select("campaign_id, channel, status, recipients")
    .in("campaign_id", campaigns.map(({ id }) => id))

  if (error) throw new Error("Campaign progress is unavailable")

  return campaigns.map((campaign): CampaignSummary => {
    const counts: CampaignSummary["counts"] = { email: {}, whatsapp: {} }
    for (const row of data) {
      if (row.campaign_id === campaign.id) counts[row.channel as CampaignChannel][row.status as DeliveryStatus] = row.recipients
    }
    return { ...campaign, counts }
  })
}
