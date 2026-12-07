import { SITE_URL } from "@/lib/seo-metadata"

const senderAddress = "cettest.education@gmail.com"
const subject = "Confirm your CET TEST email updates"

function gmailCredentials() {
  const clientId = process.env.CETTEST_GMAIL_CLIENT_ID
  const clientSecret = process.env.CETTEST_GMAIL_CLIENT_SECRET
  const refreshToken = process.env.CETTEST_GMAIL_REFRESH_TOKEN

  return clientId && clientSecret && refreshToken ? { clientId, clientSecret, refreshToken } : null
}

function gmailAppPassword() {
  return process.env.CETTEST_GMAIL_APP_PASSWORD?.replace(/\s/g, "") || null
}

export function hasConfirmationMailer() {
  return Boolean(gmailCredentials() || gmailAppPassword())
}

export async function sendStudentEmailConfirmation(email: string, code: string) {
  const text = [
    "Use this code to confirm email updates in your CET TEST student settings.",
    "",
    code,
    "",
    `Open ${SITE_URL}/student/settings and enter the code. It expires after 24 hours.`,
    "If you did not request email updates, you can ignore this message.",
  ].join("\r\n")

  const credentials = gmailCredentials()
  if (!credentials) {
    const appPassword = gmailAppPassword()
    if (!appPassword) throw new Error("Email confirmation is not configured")

    const { createTransport } = await import("nodemailer")
    const smtp = createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: senderAddress, pass: appPassword },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 15_000,
    })
    const delivery = await smtp.sendMail({
      from: { name: "CET TEST", address: senderAddress },
      to: email,
      subject,
      text,
    })
    if (!delivery.accepted.length) throw new Error("Gmail could not send the confirmation")
    return
  }

  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: credentials.clientId,
      client_secret: credentials.clientSecret,
      refresh_token: credentials.refreshToken,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  })
  if (!tokenResponse.ok) throw new Error("Gmail authorization failed")

  const { access_token: accessToken }: { access_token?: string } = await tokenResponse.json()
  if (!accessToken) throw new Error("Gmail authorization returned no access token")

  const message = [
    `From: CET TEST <${senderAddress}>`,
    `To: ${email}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    text,
  ].join("\r\n")

  const delivery = await fetch(`https://gmail.googleapis.com/gmail/v1/users/${senderAddress}/messages/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: Buffer.from(message).toString("base64url") }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  })
  if (!delivery.ok) throw new Error("Gmail could not send the confirmation")
}
