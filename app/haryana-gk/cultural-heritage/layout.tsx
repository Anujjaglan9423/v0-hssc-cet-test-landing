import ResourceSchema from "@/components/resource-schema"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = pageMetadata(
  "Haryana Cultural Heritage: Traditional Dress, Food & Jewellery",
  "Explore Haryana's traditional dress, ornaments, cuisine, Haryanvi proverbs and cultural customs through Hindi and English GK notes for HSSC CET.",
  "/haryana-gk/cultural-heritage",
)

export default function Layout({ children }: { children: React.ReactNode }) { return <><ResourceSchema path="/haryana-gk/cultural-heritage" />{children}</> }
