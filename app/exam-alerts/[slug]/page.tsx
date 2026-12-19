import type { Metadata } from "next"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import Footer from "@/components/footer"
import ExamAlertDetailContent from "@/components/exam-alert-detail-content"
import { getExamAlert } from "@/lib/exam-alerts"
import { examAlertPath } from "@/lib/exam-alert-details"
import { withPageMetadata } from "@/lib/seo-metadata"

export const dynamic = "force-dynamic"
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const alert = await getExamAlert(slug)
  if (!alert) return { title: "Notification not found", robots: { index: false, follow: true } }
  const meta = withPageMetadata({
    title: alert.title,
    description: alert.details?.summary ?? "Recruitment notice reference. Verified details are pending editorial review.",
  }, examAlertPath(alert.slug))
  // Reference-only pages remain available to candidates, but aren't search landing pages.
  if (!alert.details) meta.robots = { index: false, follow: true, googleBot: { index: false, follow: true } }
  return meta
}

export default async function ExamAlertDetail({ params }: Props) {
  const { slug } = await params
  return (
    <>
      <FooterLinkNavbar />
      <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <ExamAlertDetailContent slug={slug} mode="public" />
      </main>
      <Footer />
    </>
  )
}
