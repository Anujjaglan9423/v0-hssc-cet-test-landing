import type { Metadata } from "next"
import { withPageMetadata } from "@/lib/seo-metadata"
import ExamAlertsContent from "@/components/exam-alerts-content"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import Footer from "@/components/footer"

export const dynamic = "force-dynamic"

export const metadata: Metadata = withPageMetadata(
  {
    title: "Government Exam Notices, Results and Admit Cards",
    description: "Browse recruitment notices, results and admit-card updates with source links when available. Confirm dates and eligibility with the recruiting authority.",
  },
  "/exam-alerts",
)

export default function ExamAlertsPage({ searchParams }: { searchParams: Promise<{ authority?: string | string[] }> }) {
  return (
    <>
      <FooterLinkNavbar />
      <main className="min-h-screen bg-slate-50 px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <ExamAlertsContent searchParams={searchParams} mode="public" />
      </main>
      <Footer />
    </>
  )
}
