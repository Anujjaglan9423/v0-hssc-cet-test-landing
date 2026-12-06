import ResourceSchema from "@/components/resource-schema"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = pageMetadata("Haryana District-wise GK: District Profiles & Census 2011", "Study Haryana district profiles in Hindi and English: formation, population, area, administrative divisions, rivers and notable places. Census 2011 figures are labelled by their historical boundaries.", "/haryana-gk/district-profile")

export default function Layout({ children }: { children: React.ReactNode }) { return <><ResourceSchema path="/haryana-gk/district-profile" />{children}</> }
