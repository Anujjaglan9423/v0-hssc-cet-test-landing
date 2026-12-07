import type { Metadata } from "next"
import { Mail, MessageCircle, Smartphone } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requireStudent } from "@/lib/auth"
import {
  communicationChannels,
  communicationConsentVersion,
  communicationDestination,
  communicationPreferencesTable,
  getCommunicationDb,
  type CommunicationPreference,
} from "@/lib/student-communication"
import { hasConfirmationMailer } from "@/lib/student-communication-mail"
import {
  confirmEmailPreference,
  enableAllCommunicationPreferences,
  requestEmailConfirmation,
  saveCommunicationPreference,
} from "./actions"

export const metadata: Metadata = { title: "Settings" }

const channelDetails = {
  email: { title: "Email", icon: Mail, missing: "No valid email address is saved on your account." },
  sms: { title: "SMS", icon: Smartphone, missing: "No valid mobile number is saved on your account." },
  whatsapp: { title: "WhatsApp", icon: MessageCircle, missing: "No valid mobile number is saved on your account." },
}

const notices = {
  saved: "Your preference was saved.",
  "all-enabled": "Your available channels were saved. If email confirmation is pending, finish it below.",
  "email-opt-in": "Email preference saved. Confirm your email address to finish.",
  "email-confirmed": "Email updates are now enabled.",
  "email-sent": "Confirmation code sent. Check your email and enter the code below.",
  "email-wait": "Wait one minute before requesting another code, or check whether email is already confirmed.",
  "email-unavailable": "Confirmation emails are currently unavailable. Your preference is still pending.",
  "email-send-error": "We could not confirm that the code was sent. Check your inbox or try again in one minute.",
  "invalid-code": "That code is invalid or expired. Check it or request a new code.",
  "missing-contact": "A valid contact detail is required to turn on this channel.",
  "save-error": "We could not save the change. Try again.",
  invalid: "Choose a valid notification preference.",
}

export default async function StudentSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>
}) {
  const user = await requireStudent()
  const { status } = await searchParams
  const notice = typeof status === "string" && Object.hasOwn(notices, status)
    ? notices[status as keyof typeof notices]
    : null

  let preferences: CommunicationPreference[]
  try {
    const { data, error } = await getCommunicationDb()
      .from(communicationPreferencesTable)
      .select("channel, destination, consent_version, opted_in_at, opted_out_at, confirmed_at")
      .eq("user_id", user.id)

    if (error) throw error
    preferences = data ?? []
  } catch {
    return (
      <div className="max-w-3xl space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Settings</h1>
        <p role="alert" className="rounded-lg border bg-card p-4">Settings could not load. Please try again later.</p>
      </div>
    )
  }

  const emailDeliveryAvailable = hasConfirmationMailer()
  const channels = communicationChannels.map((channel) => {
    const destination = communicationDestination(user, channel)
    const preference = preferences.find((item) => item.channel === channel)
    const enabled = Boolean(
      destination && preference?.destination === destination &&
      preference.consent_version === communicationConsentVersion &&
      preference.opted_in_at && !preference.opted_out_at,
    )
    const needsConfirmation = channel === "email" && enabled && !preference?.confirmed_at

    return { channel, destination, enabled, needsConfirmation }
  })
  const availableChannels = channels.filter(({ destination }) => destination !== null)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Choose where to receive CET TEST tips, mock-test announcements and exam updates.
          You can turn each channel off at any time.
        </p>
      </header>

      {notice && <p role="status" className="rounded-lg border bg-muted p-3 text-sm">{notice}</p>}

      {availableChannels.some(({ enabled }) => !enabled) && (
        <Card className="gap-3 py-4">
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p id="all-communication-details" className="text-sm text-muted-foreground">
              Receive CET TEST study and exam updates via{" "}
              {new Intl.ListFormat("en", { type: "conjunction" }).format(
                availableChannels.map(({ channel }) => channelDetails[channel].title),
              )}.
            </p>
            <form action={enableAllCommunicationPreferences}>
              <Button size="sm" type="submit" aria-describedby="all-communication-details">
                Turn on all available channels
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {channels.map(({ channel, destination, enabled, needsConfirmation }) => {
          const { title, icon: Icon, missing } = channelDetails[channel]

          return (
            <Card key={channel} className="gap-4">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                  <CardTitle className="text-base">{title}</CardTitle>
                  <Badge variant={enabled && !needsConfirmation ? "default" : "secondary"}>
                    {needsConfirmation ? "Confirmation pending" : enabled ? "On" : "Off"}
                  </Badge>
                </div>
                <CardDescription className="break-all">{destination ?? missing}</CardDescription>
              </CardHeader>
              {destination && (
                <CardContent className="space-y-4">
                  <form action={saveCommunicationPreference}>
                    <input type="hidden" name="channel" value={channel} />
                    <input type="hidden" name="choice" value={enabled ? "disable" : "enable"} />
                    <Button size="sm" type="submit" variant={enabled ? "outline" : "default"}>
                      {enabled ? "Turn off" : "Turn on"} {title}
                    </Button>
                  </form>

                  {needsConfirmation && (
                    <div className="space-y-3 border-t pt-4">
                      <form action={requestEmailConfirmation}>
                        <Button size="sm" type="submit" variant="outline" disabled={!emailDeliveryAvailable}>
                          Send confirmation code
                        </Button>
                      </form>
                      {!emailDeliveryAvailable && (
                        <p className="text-sm text-muted-foreground">Confirmation emails are currently unavailable.</p>
                      )}
                      <form action={confirmEmailPreference} className="space-y-2">
                        <Label htmlFor="email-confirmation-code">Email confirmation code</Label>
                        <div className="flex flex-wrap gap-2">
                          <Input
                            className="w-full sm:w-64"
                            id="email-confirmation-code"
                            name="code"
                            autoComplete="one-time-code"
                            spellCheck={false}
                            maxLength={20}
                            pattern="[A-Fa-f0-9]{20}"
                            required
                          />
                          <Button type="submit">Confirm email</Button>
                        </div>
                      </form>
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
