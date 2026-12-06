import { withPageMetadata } from "@/lib/seo-metadata"
// app/haryana-gk-study-material/layout.tsx
import type { Metadata, Viewport } from "next";

// ============================================
// 1. SEO + AEO + GEO OPTIMIZED METADATA
// ============================================
export const metadata: Metadata = withPageMetadata({
    title: "Haryana GK Study Material: Topic-wise Notes for HSSC CET",
    description: "Explore Haryana GK study chapters on history, geography, districts, culture, administration, economy and sports. Use this independent study guide alongside the official HSSC syllabus.",
    authors: [{ name: "CET TEST", url: "https://cettest.site" }],
    creator: "CET TEST",
    publisher: "CET TEST",
    formatDetection: { email: false, address: false, telephone: false },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-snippet": 300,
            "max-image-preview": "large",
            "max-video-preview": -1,
            notranslate: false,
        },
        nocache: false,
    },
}, "/haryana-gk");

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    ],
};

// ============================================
// 2. LAYOUT COMPONENT WITH STRUCTURED DATA
// ============================================
// Hub metadata is declared above. Individual chapters use their own
// metadata and schema; do not inject the entire hub's JSON-LD on every page.
export default function HaryanaGKLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
