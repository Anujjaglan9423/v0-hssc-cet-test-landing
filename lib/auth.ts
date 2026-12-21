"use server"

import { cookies } from "next/headers"
import { cache } from "react"
import { createAdminClient } from "@/lib/supabase/server"
import { generateSessionToken, hashPassword, isPasswordHash, sessionTokenDigest, validPasswordInput, verifyPassword } from "@/lib/auth-crypto"
import { redirect, unstable_rethrow } from "next/navigation"
import { checkAuthRateLimit } from "@/lib/auth-rate-limit"
import { normalizeEmail } from "@/lib/auth-identity"

export type User = {
  id: string
  email: string
  full_name: string
  role: "admin" | "student"
  avatar_url?: string
  phone?: string
  plan?: string
  created_at: string
}

export type AuthResult = {
  success: boolean
  message: string
  user?: User
}

const userFields = "id,email,full_name,role,avatar_url,phone,plan,created_at"
const invalidLogin = (): AuthResult => ({ success: false, message: "Invalid email or password" })
const rateLimitResult = (status: "limited" | "unavailable"): AuthResult => ({
  success: false,
  message: status === "limited" ? "Too many attempts. Please try again later." : "Sign-in services are temporarily unavailable. Please try again later.",
})

function adminEmail() {
  return normalizeEmail(process.env.CET_ADMIN_EMAIL)
}

function authorizedRole(user: User): boolean {
  return user.role === "student" || (user.role === "admin" && adminEmail() === user.email.toLowerCase())
}

function safeUser(user: User): User {
  return { id: user.id, email: user.email, full_name: user.full_name, role: user.role,
    avatar_url: user.avatar_url, phone: user.phone, plan: user.plan, created_at: user.created_at }
}

async function createSession(db: ReturnType<typeof createAdminClient>, user: User, authVersion: number): Promise<AuthResult> {
  if (!authorizedRole(user)) return invalidLogin()
  const token = generateSessionToken()
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const { data, error } = await db.rpc("cet_issue_session", {
    p_user_id: user.id, p_expected_version: authVersion, p_token_digest: sessionTokenDigest(token)!, p_expires_at: expiresAt.toISOString(),
  })
  if (error || data !== true) return { success: false, message: "Unable to create session. Please try again." }
  const cookieStore = await cookies()
  cookieStore.set("auth_token", token, { httpOnly: true, secure: true, sameSite: "lax", expires: expiresAt, path: "/" })
  return { success: true, message: "Login successful", user: safeUser(user) }
}

export async function loginUser(email: string, password: string): Promise<AuthResult> {
  const normalized = normalizeEmail(email)
  if (!normalized || !validPasswordInput(password)) return invalidLogin()
  try {
    const db = createAdminClient()
    const limit = await checkAuthRateLimit(db, "login", normalized)
    if (limit !== "allowed") return rateLimitResult(limit)
    const { data: user, error } = await db.from("users").select(userFields + ",password_hash,updated_at,auth_version").eq("email", normalized).maybeSingle()
    if (error || !user || !authorizedRole(user as unknown as User)) return invalidLogin()
    const account = user as unknown as User & { password_hash: string; updated_at: string | null; auth_version: number }
    if (account.role === "admin") {
      // Never accept the old database credential for an administrator.
      // Provision a new scrypt hash securely outside the repository.
      if (!await verifyPassword(password, process.env.CET_ADMIN_PASSWORD_HASH)) return invalidLogin()
      if (account.password_hash !== process.env.CET_ADMIN_PASSWORD_HASH) {
        const update = db.from("users").update({ password_hash: process.env.CET_ADMIN_PASSWORD_HASH, updated_at: new Date().toISOString() })
          .eq("id", account.id).eq("role", "admin").eq("auth_version", account.auth_version)
        const { data, error: updateError } = await (account.updated_at == null ? update.is("updated_at", null) : update.eq("updated_at", account.updated_at)).select("id").maybeSingle()
        if (updateError || !data) return invalidLogin()
      }
    } else {
      if (!await verifyPassword(password, account.password_hash, true)) return invalidLogin()
      if (!isPasswordHash(account.password_hash)) {
        const upgraded = await hashPassword(password)
        // Compare-and-swap prevents overwriting a concurrently changed password.
        // Never put a password or hash in a PostgREST query-string filter.
        const update = db.from("users").update({ password_hash: upgraded, updated_at: new Date().toISOString() })
          .eq("id", account.id).eq("role", "student").eq("auth_version", account.auth_version)
        const { data, error: updateError } = await (account.updated_at == null ? update.is("updated_at", null) : update.eq("updated_at", account.updated_at)).select("id").maybeSingle()
        if (updateError || !data) return invalidLogin()
      }
    }
    return await createSession(db, account, account.auth_version)
  } catch {
    return { success: false, message: "Unable to sign in. Please try again." }
  }
}

export async function signupUser(name: string, email: string, password: string, phone?: string): Promise<AuthResult> {
  const normalized = normalizeEmail(email)
  if (!normalized || typeof name !== "string" || !name.trim() || name.trim().length > 150 ||
      !validPasswordInput(password) || password.length < 8 ||
      (phone !== undefined && (typeof phone !== "string" || phone.length > 32))) {
    return { success: false, message: "Please enter valid account details and a password of at least 8 characters." }
  }
  if (normalized === adminEmail()) return { success: false, message: "Unable to create account." }
  try {
    const db = createAdminClient()
    const limit = await checkAuthRateLimit(db, "signup", normalized)
    if (limit !== "allowed") return rateLimitResult(limit)
    const { data: existing, error: lookupError } = await db.from("users").select("id").eq("email", normalized).maybeSingle()
    if (lookupError || existing) return { success: false, message: "Unable to create account. Try signing in instead." }
    const { data: newUser, error } = await db.from("users").insert({
      email: normalized, password_hash: await hashPassword(password), full_name: name.trim(), phone: phone || null, role: "student",
    }).select(userFields + ",auth_version").single()
    if (error || !newUser) return { success: false, message: "Failed to create account. Please try again." }
    const account = newUser as unknown as User & { auth_version: number }
    const result = await createSession(db, account, account.auth_version)
    return result.success ? { ...result, message: "Account created successfully" } : { success: false, message: "Account created, but sign-in failed. Please sign in." }
  } catch {
    return { success: false, message: "Unable to create account. Please try again." }
  }
}

export const getCurrentUser = cache(async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies()
    const token = sessionTokenDigest(cookieStore.get("auth_token")?.value)

    if (!token) {
      return null
    }

    const supabase = createAdminClient()

    // Resolve the session and user in one indexed query instead of two sequential round trips.
    const { data: user, error: userError } = await supabase
      .from("sessions")
      .select("expires_at, user:users (id, email, full_name, role, avatar_url, phone, plan, created_at)")
      .eq("token", token)
      .gt("expires_at", new Date().toISOString())
      .maybeSingle()

    if (userError || !user?.user) {
      return null
    }

    const sessionUser = Array.isArray(user.user) ? user.user[0] : user.user
    if (!sessionUser || !authorizedRole(sessionUser as User)) return null

    return {
      id: sessionUser.id,
      email: sessionUser.email,
      full_name: sessionUser.full_name,
      role: sessionUser.role,
      avatar_url: sessionUser.avatar_url,
      phone: sessionUser.phone,
      plan: sessionUser.plan,
      created_at: sessionUser.created_at,
    }
  } catch (error) {
    unstable_rethrow(error)
    console.error("getCurrentUser error")
    return null
  }
})

export async function logoutUser(): Promise<void> {
  try {
    const cookieStore = await cookies()
    const token = sessionTokenDigest(cookieStore.get("auth_token")?.value)

    try {
      if (token) {
        const supabase = createAdminClient()
        const { error } = await supabase.from("sessions").delete().eq("token", token)
        if (error) throw new Error("Unable to revoke session")
      }
    } finally {
      cookieStore.delete("auth_token")
    }
  } catch (error) {
    console.error("Logout error:", error)
  }
}

export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }
  return user
}

export async function requireAdmin(): Promise<User> {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }
  if (user.role !== "admin") {
    redirect("/student")
  }
  return user
}

export async function requireStudent(): Promise<User> {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }
  if (user.role !== "student") {
    redirect("/admin")
  }
  return user
}
