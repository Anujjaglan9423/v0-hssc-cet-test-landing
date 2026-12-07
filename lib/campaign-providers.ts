import "server-only"

import { GmailSubmissionError, sendCETTestEmail } from "@/lib/student-communication-mail"

const website = "https://cettest.site"
const settings = `${website}/student/settings`
const logoCid = "cettest-logo@cettest.site"

export function getWhatsAppCampaignConfig() {
  const graphVersion = process.env.CETTEST_WHATSAPP_GRAPH_VERSION?.trim()
  const accessToken = process.env.CETTEST_WHATSAPP_ACCESS_TOKEN?.trim()
  const phoneNumberId = process.env.CETTEST_WHATSAPP_PHONE_NUMBER_ID?.trim()
  const template = process.env.CETTEST_WHATSAPP_CAMPAIGN_TEMPLATE?.trim()
  const language = process.env.CETTEST_WHATSAPP_CAMPAIGN_LANGUAGE?.trim()
  if (!graphVersion || !/^v[0-9]+\.0$/.test(graphVersion) || !accessToken ||
      !phoneNumberId || !/^[0-9]+$/.test(phoneNumberId) ||
      !template || !/^[a-z0-9_]+$/.test(template) || !language || !/^[a-z]{2,3}(?:_[A-Z]{2})?$/.test(language)) {
    return null
  }
  return { graphVersion, accessToken, phoneNumberId, template, language }
}

type WhatsAppConfig = NonNullable<ReturnType<typeof getWhatsAppCampaignConfig>>

export async function sendCampaignWhatsApp(config: WhatsAppConfig, to: string, template: string, language: string) {
  try {
    const response = await fetch(`https://graph.facebook.com/${config.graphVersion}/${config.phoneNumberId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: to.slice(1),
        type: "template",
        template: { name: template, language: { code: language } },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    })
    if (!response.ok) return response.status >= 400 && response.status < 500 ? "failed" : "unverified"

    const result: { messages?: { id?: string }[] } = await response.json()
    return result.messages?.[0]?.id ? "accepted" : "unverified"
  } catch {
    return "unverified"
  }
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}

export async function sendCampaignEmail(to: string, subject: string, body: string, logo: Buffer) {
  const text = `${body}\n\nOpen CET TEST: ${website}\nManage email preferences: ${settings}`
  const html = `<div style="max-width:560px;margin:auto;padding:24px;font-family:Arial,sans-serif;line-height:1.6">
    <img src="cid:${logoCid}" alt="CET TEST" width="120" style="display:block;width:120px;height:auto">
    <h1 style="font-size:22px;margin-top:24px">${escapeHtml(subject)}</h1>
    <p>${escapeHtml(body).replace(/\r?\n/g, "<br>")}</p>
    <p><a href="${website}" style="display:inline-block;background:#174b91;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Open CET TEST</a></p>
    <p style="font-size:13px"><a href="${settings}">Manage email preferences</a></p>
  </div>`

  try {
    await sendCETTestEmail({
      to,
      subject,
      text,
      html,
      attachments: [{ filename: "logo.png", cid: logoCid, content: logo, contentType: "image/png" }],
    })
    return "accepted"
  } catch (error) {
    if (error instanceof GmailSubmissionError && error.definitive) return "failed"
    if (typeof error === "object" && error && "responseCode" in error &&
        typeof error.responseCode === "number" && error.responseCode >= 400) return "failed"
    return "unverified"
  }
}
