import ResourceSchema from "@/components/resource-schema"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = pageMetadata(
  "Haryana Fairs and Festivals: District-wise Melas & Teej",
  "Study Haryana fairs and festivals, including Surajkund Mela, Gita Mahotsav, Teej and district-wise fairs, with Hindi and English notes for HSSC CET.",
  "/haryana-gk/fairs-festivals",
)

export default function Layout({ children }: { children: React.ReactNode }) { return <><ResourceSchema path="/haryana-gk/fairs-festivals" />{children}</> }
