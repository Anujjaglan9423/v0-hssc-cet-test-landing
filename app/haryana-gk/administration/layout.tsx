import ResourceSchema from "@/components/resource-schema";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = pageMetadata(
  "Haryana Administrative Structure: Assembly, Governor & CM",
  "Study Haryana's legislature, executive, Vidhan Sabha, governors and chief ministers, with Hindi and English explanations for Haryana GK and HSSC CET.",
  "/haryana-gk/administration",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ResourceSchema path="/haryana-gk/administration" />
      {children}
    </>
  );
}
