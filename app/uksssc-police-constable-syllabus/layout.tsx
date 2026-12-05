import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"

const url = "https://cettest.site/uksssc-police-constable-syllabus"
const title = "UKSSSC Police Constable Syllabus 2026 & Preparation Guide"
const description = "Explore Uttarakhand Police Constable exam preparation topics, exam pattern guidance and official UKSSSC links. Check the post-specific syllabus and latest recruitment notice before studying."

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: { title, description, url, siteName: "CET TEST", locale: "en_IN", type: "website" },
    twitter: { card: "summary", title, description },
}

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    ],
}

export default function UKSSSCPoliceForestGuardLayout({ children }: { children: ReactNode }) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: title,
        description,
        isPartOf: { "@id": "https://cettest.site/#website" },
        publisher: { "@id": "https://cettest.site/#organization" },
        inLanguage: "en-IN",
    }
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
            {children}
        </>
    )
}
