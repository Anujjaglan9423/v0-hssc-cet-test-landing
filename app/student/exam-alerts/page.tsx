import ExamAlertsContent from "@/components/exam-alerts-content"

export const dynamic = "force-dynamic"

export default function StudentExamAlertsPage({ searchParams }: { searchParams: Promise<{ authority?: string | string[] }> }) {
  return <ExamAlertsContent searchParams={searchParams} mode="student" />
}
