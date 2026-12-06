import ResourceSchema from "@/components/resource-schema"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = pageMetadata("Haryana Geography GK: Physical Divisions, Area & Boundaries", "Learn Haryana geography in Hindi and English: geographical extent, state boundaries, geology, Shivalik hills, Aravalli, alluvial plains and the five natural topographic divisions.", "/haryana-gk/geographical-structure")

export default function Layout({ children }: { children: React.ReactNode }) { return <><ResourceSchema path="/haryana-gk/geographical-structure" />{children}</> }
