import "server-only"
import { createAdminClient } from "@/lib/supabase/server"
import { getCurrentUser } from "@/lib/auth"

// Never fall back to the anonymous key for data whose RLS is server-only.
export function createProtectedDataClient() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Missing server-only Supabase service role key")
  }
  return createAdminClient()
}

// Reuse the existing custom session; do not change auth or session storage.
export async function createAdminDataClient() {
  const user = await getCurrentUser()
  if (user?.role !== "admin") throw new Error("Unauthorized")
  return createProtectedDataClient()
}
