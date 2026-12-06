import type { Metadata } from "next"
import { withPageMetadata } from "@/lib/seo-metadata"

export const metadata: Metadata = withPageMetadata(
  {
    title: "Try Free Haryana Exam Demo Tests",
    description:
      "Take a short sample test for Haryana Police, Group D or CET. Each demo has 10 questions and a 10-minute limit, with no account required.",
  },
  "/demo",
)

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
