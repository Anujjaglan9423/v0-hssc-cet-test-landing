import { PreviousYearPapersManager } from "@/components/admin/previous-year-papers-manager"
import { getPreviousYearPaperDownloadTrends, listAdminPreviousYearPapers } from "@/lib/actions/previous-year-papers"

export default async function AdminPreviousYearPapersPage() {
  const [papers, downloadTrends] = await Promise.all([
    listAdminPreviousYearPapers(),
    getPreviousYearPaperDownloadTrends(),
  ])

  return <PreviousYearPapersManager initialPapers={papers} initialDownloadTrends={downloadTrends} />
}
