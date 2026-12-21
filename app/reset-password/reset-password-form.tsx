"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requestPasswordReset, completePasswordReset } from "@/lib/password-reset"

export default function ResetPasswordForm() {
  const [stage, setStage] = useState<"request" | "confirm" | "done">("request")
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [confirmation, setConfirmation] = useState("")
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setMessage("")
    if (stage === "confirm" && password !== confirmation) {
      setMessage("Passwords do not match.")
      return
    }
    setBusy(true)
    try {
      if (stage === "request") {
        const result = await requestPasswordReset(email)
        setMessage(result.message)
        setStage("confirm")
      } else if (stage === "confirm") {
        const result = await completePasswordReset(email, code, password)
        setMessage(result.message)
        if (result.success) {
          setCode(""); setPassword(""); setConfirmation(""); setStage("done")
        }
      }
    } catch {
      setMessage("Something went wrong. Please try again later.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="min-h-screen bg-background px-4 py-12 sm:py-20">
      <div className="mx-auto max-w-md rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <Link href="/login" className="text-sm font-medium text-primary underline underline-offset-4">Back to sign in</Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">{stage === "done" ? "Password changed" : "Reset your password"}</h1>
        {stage !== "done" && <p className="mt-2 text-sm text-muted-foreground">For eligible student accounts. Use the recovery code sent to your approved email address.</p>}
        {message && <p aria-live="polite" role="status" className="mt-4 rounded-lg border bg-muted/40 p-3 text-sm">{message}</p>}
        {stage === "done" ? <Button asChild className="mt-6 w-full"><Link href="/login">Sign in again</Link></Button> : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="recovery-email">Email address</Label>
              <Input id="recovery-email" name="email" type="email" autoComplete="email" maxLength={254} value={email} onChange={e => setEmail(e.target.value)} required disabled={busy} />
            </div>
            {stage === "confirm" && <>
              <div className="space-y-2">
                <Label htmlFor="recovery-code">Recovery code</Label>
                <Input id="recovery-code" type="text" autoComplete="one-time-code" autoCapitalize="none" spellCheck={false} maxLength={60} value={code} onChange={e => setCode(e.target.value)} required disabled={busy} />
                <p className="text-xs text-muted-foreground">Paste the complete code from the email. It expires after 15 minutes.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input id="new-password" type="password" autoComplete="new-password" minLength={12} maxLength={1024} value={password} onChange={e => setPassword(e.target.value)} required disabled={busy} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <Input id="confirm-password" type="password" autoComplete="new-password" minLength={12} maxLength={1024} value={confirmation} onChange={e => setConfirmation(e.target.value)} required disabled={busy} />
              </div>
            </>}
            <Button type="submit" disabled={busy} className="w-full">{busy ? "Please wait…" : stage === "request" ? "Send recovery code" : "Change password"}</Button>
            {stage === "request" ? <Button type="button" variant="outline" className="w-full" onClick={() => setStage("confirm")}>I already have a code</Button> :
              <Button type="button" variant="outline" className="w-full" disabled={busy} onClick={() => { setStage("request"); setMessage(""); setCode(""); setPassword(""); setConfirmation("") }}>Request another code</Button>}
          </form>
        )}
        <p className="mt-6 text-sm text-muted-foreground">Cannot access your approved recovery email? <Link href="/contact" className="font-medium text-primary underline underline-offset-4">Contact support</Link>.</p>
      </div>
    </main>
  )
}
