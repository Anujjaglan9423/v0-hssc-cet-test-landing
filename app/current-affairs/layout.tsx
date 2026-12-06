import { batchThreeStudy } from "@/lib/batch-three-study"
import { withPageMetadata } from "@/lib/seo-metadata"
// app/current-affairs/layout.tsx
import type { Metadata } from "next"

const { title: TITLE, description: DESCRIPTION } = batchThreeStudy["current-affairs"];

export const metadata: Metadata = withPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    authors: [{ name: "CET TEST" }],
    creator: "CET TEST",
    publisher: "CET TEST",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: "https://cettest.site/current-affairs",
        siteName: "CET TEST",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "/og-current-affairs.jpg",
                width: 1200,
                height: 630,
                alt: "CET TEST Current Affairs 2026",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: TITLE,
        description: DESCRIPTION,
        images: ["/og-current-affairs.jpg"],
        creator: "@cettest",
        site: "@cettest",
    },
    alternates: {
        canonical: "https://cettest.site/current-affairs",
        languages: {
            'en': 'https://cettest.site/current-affairs',
            'hi': 'https://cettest.site/current-affairs?lang=hi',
        },
    },
    category: "current-affairs",
    classification: "Competitive Exam Current Affairs Resource - Bilingual",
}, "/current-affairs")

// Article pages provide their own canonical metadata and JSON-LD.
// Keep this layout presentation-only so the Current Affairs hub's schema
// isn't repeated on every individual topic.
export default function CurrentAffairsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <style>{`@media print {
        .no-print { display: none !important; }
        body { background: white; color: black; }
        a { text-decoration: none; color: black; }
        .rounded-xl, .rounded-2xl { border-radius: 0 !important; }
        .shadow-lg, .shadow-md, .shadow-sm { box-shadow: none !important; }
      }`}</style>
      {children}
    </>
  )
}
