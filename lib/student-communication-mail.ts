const senderAddress = "cettest.education@gmail.com"

interface GmailMessage {
  to: string
  subject: string
  text: string
  html?: string
  attachments?: { filename: string; content: Buffer; cid: string; contentType: string }[]
}

export class GmailSubmissionError extends Error {
  constructor(message: string, readonly definitive: boolean) {
    super(message)
  }
}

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

export function sendStudentEmailConfirmation(email: string, code: string) {
  return sendCETTestEmail({
    to: email,
    subject: "Your CET TEST code",
    text: `${code}\r\n\r\nEnter this code in Student Settings within 24 hours.`,
  })
}

export async function sendCETTestEmail(message: GmailMessage) {
  const from = { name: "CET TEST", address: senderAddress }
  const credentials = gmailCredentials()
  if (!credentials) {
    const appPassword = gmailAppPassword()
    if (!appPassword) throw new GmailSubmissionError("Email is not configured", true)

    const { createTransport } = await import("nodemailer")
    const smtp = createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: senderAddress, pass: appPassword },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 15_000,
      disableFileAccess: true,
      disableUrlAccess: true,
    })
    const delivery = await smtp.sendMail({ from, ...message })
    if (!delivery.accepted.length) throw new GmailSubmissionError("Gmail could not send the email", true)
    return
  }

  let accessToken: string | undefined
  try {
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
    if (tokenResponse.ok) {
      const token: { access_token?: string } = await tokenResponse.json()
      accessToken = token.access_token
    }
  } catch {
    throw new GmailSubmissionError("Gmail authorization failed", true)
  }
  if (!accessToken) throw new GmailSubmissionError("Gmail authorization returned no access token", true)

  let raw: Buffer
  if (message.html || message.attachments?.length) {
    const { createTransport } = await import("nodemailer")
    const mime = createTransport({ streamTransport: true, buffer: true, newline: "windows" })
    const result = await mime.sendMail({ from, ...message })
    if (!Buffer.isBuffer(result.message)) throw new GmailSubmissionError("Could not prepare the email", true)
    raw = result.message
  } else {
    // Keep the plain-text verification code format.
    raw = Buffer.from([
      `From: CET TEST <${senderAddress}>`,
      `To: ${message.to}`,
      `Subject: ${message.subject}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      message.text,
    ].join("\r\n"))
  }

  const delivery = await fetch(`https://gmail.googleapis.com/gmail/v1/users/${senderAddress}/messages/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: raw.toString("base64url") }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  })
  if (!delivery.ok) {
    throw new GmailSubmissionError("Gmail could not send the email", delivery.status >= 400 && delivery.status < 500)
  }
}
