import { requireAdmin } from "@/lib/auth"
import { getWhatsAppCampaignConfig } from "@/lib/campaign-providers"
import { hasConfirmationMailer } from "@/lib/student-communication-mail"
import { Card } from "@/components/ui/card"
import { readCampaignDashboard } from "./data"
import { CampaignPanel } from "./campaign-panel"

export const maxDuration = 60

export default async function CampaignsPage() {
  await requireAdmin()
  const whatsapp = getWhatsAppCampaignConfig()
  const dashboard = await readCampaignDashboard().catch(() => null)

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
        <p className="mt-1 text-sm text-muted-foreground">Send CET TEST updates to students who opted in.</p>
      </header>
      {dashboard ? (
        <CampaignPanel
          {...dashboard}
          emailReady={hasConfirmationMailer()}
          whatsappTemplate={whatsapp ? `${whatsapp.template} (${whatsapp.language})` : null}
        />
      ) : (
        <Card className="p-5 text-sm" role="alert">
          Campaigns could not load. Check that the campaign database migration has been applied, then refresh.
        </Card>
      )}
    </div>
  )
}
