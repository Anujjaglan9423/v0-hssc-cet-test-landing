"use server"

import { createHash, randomBytes } from "node:crypto"
import { redirect } from "next/navigation"
import { requireStudent } from "@/lib/auth"
import {
  communicationChannels,
  communicationConsentVersion,
  communicationDestination,
  communicationPreferencesTable,
  getCommunicationDb,
} from "@/lib/student-communication"
import { hasConfirmationMailer, sendStudentEmailConfirmation } from "@/lib/student-communication-mail"

const settingsPath = "/student/settings"
const resendDelayMs = 60_000
const codeValidityMs = 24 * 60 * 60 * 1_000

function backToSettings(status: string): never {
  redirect(`${settingsPath}?status=${status}`)
}

function hashCode(code: string) {
  return createHash("sha256").update(code).digest("hex")
}

export async function saveCommunicationPreference(formData: FormData) {
  const user = await requireStudent()
  const channel = communicationChannels.find((value) => value === formData.get("channel"))
  const choice = formData.get("choice")
  if (!channel || (choice !== "enable" && choice !== "disable")) backToSettings("invalid")

  const enabled = choice === "enable"
  const destination = communicationDestination(user, channel)
  if (enabled && !destination) backToSettings("missing-contact")

  try {
    const { error } = await getCommunicationDb().rpc("set_student_communication_preference", {
      p_user_id: user.id,
      p_channel: channel,
      p_destination: destination,
      p_enabled: enabled,
      p_consent_version: communicationConsentVersion,
    })
    if (error) throw error
  } catch {
    backToSettings("save-error")
  }

  backToSettings(enabled && channel === "email" ? "email-opt-in" : "saved")
}

export async function enableAllCommunicationPreferences() {
  const user = await requireStudent()
  const email = communicationDestination(user, "email")
  const phone = communicationDestination(user, "sms")

  if (!email && !phone) backToSettings("missing-contact")

  try {
    const { error } = await getCommunicationDb().rpc("enable_student_communication_channels", {
      p_user_id: user.id,
      p_email: email,
      p_phone: phone,
      p_consent_version: communicationConsentVersion,
    })
    if (error) throw error
  } catch {
    backToSettings("save-error")
  }

  backToSettings("all-enabled")
}

async function requestCode(userId: string, email: string) {
  const code = randomBytes(10).toString("hex").toUpperCase()
  const now = Date.now()
  const { data, error } = await getCommunicationDb()
    .from(communicationPreferencesTable)
    .update({
      confirmation_hash: hashCode(code),
      confirmation_expires_at: new Date(now + codeValidityMs).toISOString(),
      confirmation_requested_at: new Date(now).toISOString(),
    })
    .eq("user_id", userId)
    .eq("channel", "email")
    .eq("destination", email)
    .eq("consent_version", communicationConsentVersion)
    .not("opted_in_at", "is", null)
    .is("opted_out_at", null)
    .is("confirmed_at", null)
    .or(`confirmation_requested_at.is.null,confirmation_requested_at.lte.${new Date(now - resendDelayMs).toISOString()}`)
    .select("channel")
    .maybeSingle()

  if (error) throw error
  return data ? code : null
}

export async function requestEmailConfirmation() {
  const user = await requireStudent()
  const email = communicationDestination(user, "email")
  if (!email) backToSettings("missing-contact")
  if (!hasConfirmationMailer()) backToSettings("email-unavailable")

  let code
  try {
    code = await requestCode(user.id, email)
  } catch {
    backToSettings("save-error")
  }
  if (!code) backToSettings("email-wait")

  try {
    await sendStudentEmailConfirmation(email, code)
  } catch {
    backToSettings("email-send-error")
  }
  backToSettings("email-sent")
}

export async function confirmEmailPreference(formData: FormData) {
  const user = await requireStudent()
  const email = communicationDestination(user, "email")
  const code = formData.get("code")
  if (!email || typeof code !== "string") backToSettings("invalid-code")

  const normalizedCode = code.trim().toUpperCase()
  if (!/^[A-F0-9]{20}$/.test(normalizedCode)) backToSettings("invalid-code")

  const now = new Date().toISOString()
  let confirmed = false
  try {
    const { data, error } = await getCommunicationDb()
      .from(communicationPreferencesTable)
      .update({ confirmed_at: now, confirmation_hash: null, confirmation_expires_at: null })
      .eq("user_id", user.id)
      .eq("channel", "email")
      .eq("destination", email)
      .eq("consent_version", communicationConsentVersion)
      .not("opted_in_at", "is", null)
      .is("opted_out_at", null)
      .is("confirmed_at", null)
      .eq("confirmation_hash", hashCode(normalizedCode))
      .gt("confirmation_expires_at", now)
      .select("channel")
      .maybeSingle()

    if (error) throw error
    confirmed = Boolean(data)
  } catch {
    backToSettings("save-error")
  }

  backToSettings(confirmed ? "email-confirmed" : "invalid-code")
}
