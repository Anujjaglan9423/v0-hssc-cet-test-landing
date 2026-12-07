import type { User } from "@/lib/auth"
import { createAdminClient } from "@/lib/supabase/server"

export const communicationChannels = ["email", "sms", "whatsapp"] as const
export type CommunicationChannel = (typeof communicationChannels)[number]

export const communicationConsentVersion = "student-updates-v1"
export const communicationPreferencesTable = "student_communication_preferences"

export interface CommunicationPreference {
  channel: CommunicationChannel
  destination: string | null
  consent_version: string | null
  opted_in_at: string | null
  opted_out_at: string | null
  confirmed_at: string | null
}

export function getCommunicationDb() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Student communication settings require server database access")
  }
  return createAdminClient()
}

export function communicationDestination(user: User, channel: CommunicationChannel) {
  if (channel === "email") {
    const email = user.email.trim().toLowerCase()
    return /^[^\s@<>\x00-\x1f\x7f]+@[^\s@<>\x00-\x1f\x7f]+\.[^\s@<>\x00-\x1f\x7f]+$/.test(email) && email.length <= 254
      ? email
      : null
  }

  const phone = user.phone?.trim()
  if (!phone || !/^(?:\+|00)?[\d\s().-]+$/.test(phone)) return null

  const digits = phone.replace(/\D/g, "")
  const local = digits.replace(/^(?:0091|91|0)(?=[6-9]\d{9}$)/, "")
  if (/^[6-9]\d{9}$/.test(local)) return `+91${local}`

  const international = phone.startsWith("+") ? digits : phone.startsWith("00") ? digits.slice(2) : ""
  return /^[1-9]\d{7,14}$/.test(international) ? `+${international}` : null
}
