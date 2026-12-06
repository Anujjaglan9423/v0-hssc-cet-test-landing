import ResourceSchema from "@/components/resource-schema"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = pageMetadata(
  "Haryana Judiciary: High Court, District Courts & Lok Adalats",
  "Study Haryana's judiciary, Punjab and Haryana High Court, district courts, Lok Adalats and legal institutions in Hindi and English for HSSC CET.",
  "/haryana-gk/judiciary",
)

export default function Layout({ children }: { children: React.ReactNode }) { return <><ResourceSchema path="/haryana-gk/judiciary" />{children}</> }
