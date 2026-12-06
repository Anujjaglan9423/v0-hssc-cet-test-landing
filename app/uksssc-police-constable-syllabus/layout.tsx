import type { Metadata, Viewport } from "next";
import { pageMetadata, canonicalUrl, jsonLd, WEBSITE_ID, resolveSeoCopy } from "@/lib/seo-metadata";
const path = "/uksssc-police-constable-syllabus";
export const metadata: Metadata = pageMetadata("UKSSSC Police Constable Syllabus", "Post-specific syllabus and selection guidance.", path);
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5, userScalable: true, themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" }] };
export default function Layout({ children }: { children: React.ReactNode }) {
 const url = canonicalUrl(path);
 const copy = resolveSeoCopy(path);
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "WebPage", "@id": url + "#webpage", url, name: copy.title, description: copy.description, inLanguage: "en-IN", isPartOf: { "@id": WEBSITE_ID } }) }} />{children}</>;
}
