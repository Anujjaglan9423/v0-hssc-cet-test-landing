import type React from "react"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { AdminLayoutClient } from "@/components/admin-layout-client"

export const dynamic = "force-dynamic"
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  if (user.role !== "admin") {
    redirect("/student")
  }

  return <AdminLayoutClient user={user}>{children}</AdminLayoutClient>
}
