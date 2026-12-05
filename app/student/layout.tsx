import type React from "react"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { StudentLayoutClient } from "@/components/student-layout-client"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  if (user.role !== "student") {
    redirect("/admin")
  }

  return <StudentLayoutClient user={user}>{children}</StudentLayoutClient>
}
