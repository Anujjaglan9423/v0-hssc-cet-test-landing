"use client"

import type React from "react"
import type { User } from "@/lib/auth"
import { Sidebar } from "@/components/dashboard/sidebar"
import { FullscreenToggle } from "@/components/fullscreen-toggle"
import { useFullscreen } from "@/hooks/use-fullscreen"
import { cn } from "@/lib/utils"

interface StudentLayoutClientProps {
  user: User
  children: React.ReactNode
}

export function StudentLayoutClient({ user, children }: StudentLayoutClientProps) {
  const { isFullscreen } = useFullscreen()

  return (
    <div className="min-h-screen bg-background">
      {!isFullscreen && <Sidebar type="student" user={user} />}
      <main className={cn("min-h-screen transition-all duration-300", !isFullscreen && "lg:pl-64")}>
        <div className={cn("p-4 lg:p-8", !isFullscreen && "pt-20 lg:pt-8")}>
          <div className="flex justify-end mb-4">
            <FullscreenToggle />
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
