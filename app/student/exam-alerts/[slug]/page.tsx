import ExamAlertDetailContent from "@/components/exam-alert-detail-content"

export const dynamic = "force-dynamic"

export default async function StudentExamAlertDetail({ params }: { params: Promise<{ slug: string }> }) {
  return <ExamAlertDetailContent slug={(await params).slug} mode="student" />
}
