# Published exam alert editorial workbench

Open Admin → Blog Management → Published alert editorial review. Existing published
notices are classified using the same structured content and curated notices as
the public exam alert renderer. The workbench has search, pagination and separate
counts for reviewed, PDF-eligible and manual-review notices (up to the latest
2,000 published rows; the UI discloses the cap).

1. Open a pending notice and inspect its official source. Do not send documents
   containing candidates' personal information to AI. Result/merit/candidate
   list titles, unverified URLs and non-document links are routed to manual review.
2. If eligible, confirm the source inspection and generate a single PDF draft.
   Existing AI Gateway setup is reused; no keys or settings are modified.
   The AI SDK discovers request-scoped Vercel OIDC or an existing API key. If the server cannot retrieve a public PDF, download the exact PDF using the official link, inspect every page, and select it in the temporary upload field (maximum 3 MB). Confirm that it is the exact official document and contains no candidate-level records; the file is not stored. If AI access still fails, use the manual notification template.
3. Explicitly apply the temporary draft to the editor. Compare every field and
   suggested page reference against the PDF; correct omissions and errors,
   add original candidate guidance, and verify links. Then mark editorially
   reviewed and save as Published. A revision check prevents an edited or
   removed record from silently being overwritten by this workflow.
4. Check the public detail page. Do not claim coverage is complete until the
   pending queue has been reviewed. Generating a draft never changes any row.

This does not run a historical bulk backfill, change the new-notice ingestion
cron schedule (the shared candidate-record exclusion is more conservative), add tables, modify Auth, or submit an AdSense review. The AI draft is
temporary browser state; closing/reloading the editor discards it.
