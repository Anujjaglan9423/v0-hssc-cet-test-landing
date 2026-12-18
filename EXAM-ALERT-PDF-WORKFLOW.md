# Official notice PDF draft automation

The existing discovery cron (/api/exam-alerts/sync at 20:30 UTC daily) inserts
new official notices as drafts, tagging likely PDF links as PDF extraction pending and other links for manual review.
A separate daily cron (/api/exam-alerts/extract at 21:00 UTC, 02:30 IST the
following day) processes up to six untouched queued drafts, oldest first.
Administrators can run another bounded batch from Admin > Exam Alerts.
Both endpoints require CRON_SECRET or an authenticated admin. Configure a strong random CRON_SECRET in the Vercel production environment and redeploy before relying on either cron. Do not put the secret in source control. The current project environment inventory did not expose this key.
AI Gateway authentication uses the existing Vercel OIDC token or
AI_GATEWAY_API_KEY. No new database columns or keys are required.

The extraction uses the PDF itself (including scanned pages where readable),
never follows a redirect outside the official-source allowlist, caps downloads
at 5 MB, checks the PDF signature and limits the model call to 35 seconds.
It creates a structured summary in original wording, in English, and a separate
set of AI-suggested page references, through the existing AI SDK / Gateway.
The chosen model is google/gemini-3.1-flash-lite. Model calls consume Gateway
credits; a run is bounded to six requests with no automatic model retries.
Unreadable files, HTML portals, bulk candidate lists/results and failed
extractions are marked for manual review instead of fabricating information.

Go to Admin > Blog Management, open the marked draft, verify every fact,
date, fee, vacancy, link and suggested PDF page against the official source,
correct omissions, then mark it
Editorially reviewed (internal source-review notes are removed), choose Published and Save Changes. The existing publish
guard still requires the official URL, complete eight sections and explicit
editorial tag. The AI queue NEVER sets published status or the review tag.
Inapplicable optional details remain absent. Published and human-edited
records are not overwritten; old alerts are not automatically backfilled.
If an unchanged failed draft should be retried, use the Requeue option in its
edit form, save and then run extraction again. Concurrent runs may duplicate
model requests but the conditional database update protects edited content.
Cron scheduling starts only once deployed to production; branch previews
can be manually tested by an authorized admin. No AdSense settings are changed.

Local verification: run the focused extraction regression script and existing
notice tests. Live Gateway authentication, model quality on official PDFs,
and cron execution require a configured deployed runtime.
