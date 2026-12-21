"use server"

import { createAdminClient } from "@/lib/supabase/server"
import { checkAuthRateLimit } from "@/lib/auth-rate-limit"
import { normalizeEmail } from "@/lib/auth-identity"
import { generatePasswordResetCode, passwordResetDigest, hashPassword, validPasswordInput } from "@/lib/auth-crypto"
import { after } from "next/server"
import { hasConfirmationMailer, sendCETTestEmail } from "@/lib/student-communication-mail"

const generic = "If your account is eligible for recovery, you will receive a code. Check your inbox or contact support."
const invalidCode = "The code could not be used. Request a new code or contact support."
const minResponseMs = 600
function normalizeRecoveryEmail(value: unknown) {
  const normalized = normalizeEmail(value)
  // The mailer must never interpret the recipient as a list/display name.
  return normalized && /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9.-]+$/.test(normalized) ? normalized : null
}

export async function requestPasswordReset(email: string): Promise<{ message: string }> {
  const started = Date.now()
  try {
    const normalized = normalizeRecoveryEmail(email)
    if (!normalized || process.env.CET_PASSWORD_RESET_ENABLED !== "true" || !hasConfirmationMailer()) return { message: generic }
    const db = createAdminClient()
    if (await checkAuthRateLimit(db, "reset-request", normalized) !== "allowed") return { message: generic }
    const code = generatePasswordResetCode()
    const { data, error } = await db.rpc("cet_request_password_reset", {
      p_email: normalized, p_token_digest: passwordResetDigest(code)!,
    })
    if (error || data !== true) return { message: generic }
    // RPC only approves the exact reviewed recovery address. Use a static site URL;
    // never place the secret in any URL, query string, or application log.
    // Use best-effort after-response delivery so SMTP latency does not reveal
    // eligibility in the response. A failed delivery can be retried by the user.
    after(async () => { try { await sendCETTestEmail({
      to: normalized,
      subject: "CET TEST password reset",
      text: "A password reset was requested for your CET TEST student account.\n\n" +
        "Enter this single-use code at https://cettest.site/reset-password within 15 minutes:\n\n" +
        code + "\n\nIf you did not request this, ignore this message. Never share the code.",
    }) } catch { /* generic response; no address or code in logs */ } })
    return { message: generic }
  } catch {
    // Do not expose whether a student exists or whether mail delivery failed.
    return { message: generic }
  } finally {
    const remaining = minResponseMs - (Date.now() - started)
    if (remaining > 0) await new Promise(resolve => setTimeout(resolve, remaining))
  }
}

export async function completePasswordReset(email: string, code: string, password: string): Promise<{ success: boolean; message: string }> {
  const failure = { success: false, message: invalidCode }
  const normalized = normalizeRecoveryEmail(email)
  const digest = typeof code === "string" ? passwordResetDigest(code.trim()) : null
  if (!normalized || !digest || process.env.CET_PASSWORD_RESET_ENABLED !== "true") return failure
  if (!validPasswordInput(password) || password.length < 12) return { success: false, message: "Use a new password with at least 12 characters." }
  try {
    const db = createAdminClient()
    if (await checkAuthRateLimit(db, "reset-confirm", normalized) !== "allowed") return failure
    const { data, error } = await db.rpc("cet_complete_password_reset", {
      p_email: normalized, p_token_digest: digest, p_password_hash: await hashPassword(password),
    })
    if (error || data !== true) return failure
    return { success: true, message: "Your password has been changed. Sign in again on all devices." }
  } catch {
    return failure
  }
}
