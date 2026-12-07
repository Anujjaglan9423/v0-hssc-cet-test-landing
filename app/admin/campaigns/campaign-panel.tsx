"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { Loader2, Mail, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { sendCampaignBatch, startCampaign } from "./actions"
import { campaignChannels, campaignInProgress, type CampaignChannel, type CampaignSummary } from "./types"

const subjectDefault = "CET TEST पर तैयारी कैसे शुरू करें?"
const bodyDefault = `नमस्ते,

अपनी परीक्षा चुनें और CET TEST पर एक फ्री मॉक टेस्ट दें। जिन विषयों में गलतियाँ हुईं, उनकी दोबारा तैयारी करें।

HSSC और UKSSSC के विषयवार पिछले वर्षों के प्रश्न और करंट अफेयर्स भी देखें।

CET TEST टीम`
const channelNames = { email: "Email", whatsapp: "WhatsApp" }
const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata",
})

interface CampaignPanelProps {
  campaigns: CampaignSummary[]
  recipients: Record<CampaignChannel, number>
  emailReady: boolean
  whatsappTemplate: string | null
}

export function CampaignPanel({ campaigns, recipients, emailReady, whatsappTemplate }: CampaignPanelProps) {
  const [runs, setRuns] = useState(campaigns)
  const [email, setEmail] = useState(emailReady && recipients.email > 0)
  const [whatsapp, setWhatsapp] = useState(Boolean(whatsappTemplate && recipients.whatsapp > 0))
  const [subject, setSubject] = useState(subjectDefault)
  const [body, setBody] = useState(bodyDefault)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [startUncertain, setStartUncertain] = useState(false)
  const mounted = useRef(false)
  const running = useRef(false)

  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  const active = runs.find(campaignInProgress)
  const selected = campaignChannels.filter((channel) => channel === "email" ? email : whatsapp)

  function showCampaign(summary: CampaignSummary) {
    setRuns((previous) => [summary, ...previous.filter(({ id }) => id !== summary.id)].slice(0, 10))
  }

  async function dispatch(campaignId: string) {
    while (mounted.current) {
      const result = await sendCampaignBatch(campaignId)
      if (!mounted.current) return
      if (!result.campaign) {
        setError(result.error ?? "The campaign is unavailable. Refresh and try again.")
        return
      }

      const summary = result.campaign
      showCampaign(summary)
      if (!campaignInProgress(summary)) return
      if (!result.processed) await new Promise((resolve) => setTimeout(resolve, 3_000))
    }
  }

  async function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (running.current || active || !selected.length || startUncertain) return

    running.current = true
    setBusy(true)
    setError("")
    let started = false
    try {
      const result = await startCampaign({ id: crypto.randomUUID(), email, whatsapp, subject, body })
      if (!result.campaign) {
        setError(result.error ?? "The campaign is unavailable. Refresh and try again.")
        return
      }
      started = true
      showCampaign(result.campaign)
      await dispatch(result.campaign.id)
    } catch {
      if (!started) setStartUncertain(true)
      setError(started
        ? "Sending paused. Use Resume campaign to continue."
        : "Could not verify the start. Refresh the page to check the campaign status.")
    } finally {
      running.current = false
      setBusy(false)
    }
  }

  async function resume(campaignId: string) {
    if (running.current) return

    running.current = true
    setBusy(true)
    setError("")
    try {
      await dispatch(campaignId)
    } catch {
      setError("Sending paused. Try resuming this campaign again.")
    } finally {
      running.current = false
      setBusy(false)
    }
  }

  return (
    <>
      <Card className="p-5 sm:p-6">
        <form className="space-y-5" onSubmit={run}>
          <h2 className="text-xl font-semibold">New campaign</h2>
          <fieldset disabled={busy} className="min-w-0 space-y-3">
            <legend className="font-medium">Channels</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex min-w-0 gap-3 rounded-lg border p-4">
                <input type="checkbox" aria-label="Email" aria-describedby="email-channel-status"
                  className="mt-1 size-4 shrink-0 accent-primary"
                  checked={email} disabled={!emailReady || !recipients.email} onChange={(event) => setEmail(event.target.checked)} />
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-medium"><Mail className="size-4" /> Email</span>
                  <span id="email-channel-status" className="mt-1 block text-sm text-muted-foreground">
                    {recipients.email} confirmed {recipients.email === 1 ? "recipient" : "recipients"}
                    {!emailReady && " · Finish Gmail setup to enable sending"}
                  </span>
                </span>
              </label>
              <label className="flex min-w-0 gap-3 rounded-lg border p-4">
                <input type="checkbox" aria-label="WhatsApp" aria-describedby="whatsapp-channel-status"
                  className="mt-1 size-4 shrink-0 accent-primary"
                  checked={whatsapp} disabled={!whatsappTemplate || !recipients.whatsapp}
                  onChange={(event) => setWhatsapp(event.target.checked)} />
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-medium"><MessageCircle className="size-4" /> WhatsApp</span>
                  <span id="whatsapp-channel-status" className="mt-1 block text-sm text-muted-foreground">
                    {recipients.whatsapp} opted-in {recipients.whatsapp === 1 ? "recipient" : "recipients"}
                    <span className="mt-1 block break-words text-xs">
                      {whatsappTemplate ? `Template ${whatsappTemplate}` : "Connect the Meta Business API and an approved template to enable sending"}
                    </span>
                  </span>
                </span>
              </label>
            </div>
          </fieldset>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="campaign-subject">Email subject</Label>
              <Input id="campaign-subject" value={subject} onChange={(event) => setSubject(event.target.value)}
                maxLength={140} required={email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="campaign-message">Email message</Label>
              <Textarea id="campaign-message" value={body} onChange={(event) => setBody(event.target.value)}
                rows={7} maxLength={4000} required={email} />
              <p className="text-xs text-muted-foreground">Includes the CET TEST logo and a link to manage email preferences.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" className="h-auto min-h-9 max-w-full whitespace-normal" disabled={busy || Boolean(active) || !selected.length || startUncertain}>
              {busy ? <Loader2 className="animate-spin" /> : <Send />}
              {busy ? "Sending…" : selected.length ? `Run ${selected.map((channel) => channelNames[channel]).join(" + ")} campaign` : "Run campaign"}
            </Button>
            {whatsapp && <p className="text-xs text-muted-foreground">Meta may charge for WhatsApp marketing messages.</p>}
          </div>
          {busy && <p role="status" className="text-sm text-muted-foreground">Keep this tab open while the campaign sends.</p>}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </form>
      </Card>

      <section aria-labelledby="campaign-history" className="space-y-3">
        <h2 id="campaign-history" className="text-xl font-semibold">Recent campaigns</h2>
        {!runs.length && <p className="text-sm text-muted-foreground">No campaigns yet.</p>}
        {runs.map((campaign) => (
          <Card key={campaign.id} className="gap-4 p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="break-words font-medium">{campaign.email_subject || campaign.whatsapp_template}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{dateFormat.format(new Date(campaign.created_at))} IST</p>
                {campaign.email_subject && campaign.whatsapp_template && (
                  <p className="mt-1 break-words text-xs text-muted-foreground">WhatsApp template {campaign.whatsapp_template}</p>
                )}
              </div>
              {!busy && campaignInProgress(campaign) && (
                <Button variant="outline" size="sm" onClick={() => resume(campaign.id)}>Resume campaign</Button>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full whitespace-nowrap text-left text-sm" aria-label="Campaign results">
                <thead className="text-xs text-muted-foreground">
                  <tr>
                    {["Channel", "Accepted", "Pending", "Failed", "Skipped", "Unverified"].map((label) => (
                      <th key={label} scope="col" className="border-b p-2 font-medium">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {campaignChannels.filter((channel) => channel === "email" ? campaign.email_subject : campaign.whatsapp_template)
                    .map((channel) => {
                      const counts = campaign.counts[channel]
                      return (
                        <tr key={channel}>
                          <th scope="row" className="p-2 font-medium">{channelNames[channel]}</th>
                          <td className="p-2 tabular-nums">{counts.accepted ?? 0}</td>
                          <td className="p-2 tabular-nums">{(counts.queued ?? 0) + (counts.sending ?? 0)}</td>
                          <td className="p-2 tabular-nums">{counts.failed ?? 0}</td>
                          <td className="p-2 tabular-nums">{counts.skipped ?? 0}</td>
                          <td className="p-2 tabular-nums">{counts.unverified ?? 0}</td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            </div>
            {campaignChannels.some((channel) => campaign.counts[channel].unverified) && (
              <p className="text-xs text-muted-foreground">Unverified messages may have been accepted. They are excluded from retries.</p>
            )}
          </Card>
        ))}
      </section>
    </>
  )
}
