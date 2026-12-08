"use client"

import { Maximize2, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFullscreen } from "@/hooks/use-fullscreen"

export function FullscreenToggle() {
  const { isFullscreen, toggle } = useFullscreen()

  return (
    <Button
      variant="outline"
      size="sm"
      aria-pressed={isFullscreen}
      onClick={() => void toggle()}
      className="gap-2 cursor-pointer"
    >
      {isFullscreen ? <Minimize2 className="w-4 h-4" aria-hidden="true" /> : <Maximize2 className="w-4 h-4" aria-hidden="true" />}
      {isFullscreen ? "Exit full screen" : "Full screen"}
    </Button>
  )
}
