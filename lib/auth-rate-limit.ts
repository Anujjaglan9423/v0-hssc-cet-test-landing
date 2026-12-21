import "server-only"
import { createHmac } from "node:crypto"
import { isIP } from "node:net"
import { headers } from "next/headers"
import type { createAdminClient } from "@/lib/supabase/server"

export type AuthRateAction = "login" | "signup" | "reset-request" | "reset-confirm"
type Result = "allowed" | "limited" | "unavailable"

function clientIdentity(raw: string | null, isVercel: boolean): string {
  // Trust the platform's own header only on Vercel. Do not accept a caller's
  // arbitrary X-Forwarded-For chain or use a random bypass for missing IPs.
  if (!isVercel || !raw || raw.includes(",") || !isIP(raw.trim())) return "unknown"
  const value = raw.trim().toLowerCase()
  // URL canonicalizes equivalent IPv6 spellings, reducing trivial bucket evasion.
  if (isIP(value) === 6) return new URL("http://[" + value + "]").hostname
  return value
}

export async function checkAuthRateLimit(
  db: ReturnType<typeof createAdminClient>,
  action: AuthRateAction,
  normalizedEmail: string,
): Promise<Result> {
  try {
    const secret = process.env.CET_AUTH_RATE_LIMIT_KEY
    if (!secret || !/^[a-fA-F0-9]{64}$/.test(secret)) return "unavailable"
    const requestHeaders = await headers()
    const identity = clientIdentity(requestHeaders.get("x-vercel-forwarded-for"), process.env.VERCEL === "1")
    const digest = (scope: string, input: string) =>
      createHmac("sha256", Buffer.from(secret, "hex")).update(scope + "\0" + input).digest("hex")
    const { data, error } = await db.rpc("cet_take_auth_attempt", {
      p_action: action,
      p_client_key: digest(action + ":client", identity),
      p_account_key: digest(action + ":account", normalizedEmail),
    })
    // A missing migration, RPC outage or unexpected response must not disable
    // protection silently. No password derivation or account query on failure.
    if (error || typeof data !== "boolean") return "unavailable"
    return data ? "allowed" : "limited"
  } catch {
    return "unavailable"
  }
}
