import Link from "next/link"
import { BellRing, ExternalLink } from "lucide-react"
import { examAlertPath } from "@/lib/exam-alert-details"
import { getExamAlerts } from "@/lib/exam-alerts"
import { AdminExamAlertSync } from "@/components/admin-exam-alert-sync"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const revalidate = 300

export default async function AdminExamAlertsPage() {
  const alerts = await getExamAlerts(50)

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center gap-3"><div className="rounded-xl bg-primary/10 p-3 text-primary"><BellRing className="h-6 w-6" /></div><div><h1 className="text-3xl font-bold tracking-tight">Exam Alerts</h1><p className="mt-1 text-muted-foreground">Live published alerts loaded from Supabase.</p></div></div>
      <Card><CardHeader><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><CardTitle>{alerts.length} published alerts</CardTitle><AdminExamAlertSync /></div></CardHeader><CardContent>{alerts.length === 0 ? <div className="py-12 text-center"><p className="font-semibold">No published alerts found</p><p className="mt-2 text-sm text-muted-foreground">Review and publish an exam alert from the blog admin.</p></div> : <div className="space-y-3">{alerts.map((alert) => <div key={alert.id} className="flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"><div><div className="mb-1 flex items-center gap-2"><Badge variant="secondary">{alert.category || "Exam update"}</Badge><span className="text-xs text-muted-foreground">{new Date(alert.createdAt).toLocaleDateString("en-IN")}</span></div><p className="font-semibold">{alert.title}</p></div><Link href={examAlertPath(alert.slug, "admin")} className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">View details <ExternalLink className="h-4 w-4" /></Link><Link href={`/admin/blog/edit/${alert.id}`} className="text-sm font-medium text-primary hover:underline">Edit details</Link></div>)}</div>}</CardContent></Card>
      <p className="text-sm text-muted-foreground">Use the sync button to fetch notices from the configured official sources. New notices are saved as drafts; the scheduled PDF extraction job prepares structured drafts each day. You can also extract a batch here. Open the official PDF, check the generated page references and publish only after editorial review. Existing edited and published content is not overwritten.</p>
    </div>
  )
}
