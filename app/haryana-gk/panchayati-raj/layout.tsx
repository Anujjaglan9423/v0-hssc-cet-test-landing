import ResourceSchema from "@/components/resource-schema"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = pageMetadata(
  "Panchayati Raj in Haryana: 1994 Act & Local Government",
  "Revise Haryana Panchayati Raj, the Gram Panchayat, Panchayat Samiti, Zila Parishad, the 1994 Act and urban local bodies for HSSC CET.",
  "/haryana-gk/panchayati-raj",
)

export default function Layout({ children }: { children: React.ReactNode }) { return <><ResourceSchema path="/haryana-gk/panchayati-raj" />{children}</> }
