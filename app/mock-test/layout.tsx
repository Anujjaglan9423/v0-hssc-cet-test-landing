import type { Metadata } from "next"
import type { ReactNode } from "react"

// Each route supplies its own title, description, canonical, social metadata
// and collection/breadcrumb JSON-LD through CategoryPage and metadataFor.
export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
}

export default function MockTestLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
