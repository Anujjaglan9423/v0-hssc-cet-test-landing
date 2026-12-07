export const campaignChannels = ["email", "whatsapp"] as const
export type CampaignChannel = (typeof campaignChannels)[number]
export type DeliveryOutcome = "accepted" | "failed" | "skipped" | "unverified"
export type DeliveryStatus = DeliveryOutcome | "queued" | "sending"

export interface CampaignSummary {
  id: string
  created_at: string
  email_subject: string | null
  whatsapp_template: string | null
  counts: Record<CampaignChannel, Partial<Record<DeliveryStatus, number>>>
}

export interface CampaignDraft {
  id: string
  email: boolean
  whatsapp: boolean
  subject: string
  body: string
}

export function campaignInProgress(campaign: CampaignSummary) {
  return campaignChannels.some((channel) => campaign.counts[channel].queued || campaign.counts[channel].sending)
}
