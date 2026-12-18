"use client"

import { useState } from "react"
import { CheckCircle2, FileText, Loader2, RefreshCw, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SyncResult {
  source: string
  ok: boolean
  discovered?: number
  inserted?: number
  warnings?: string[]
  error?: string
}

interface SyncResponse {
  fetchedAt?: string
  results?: SyncResult[]
  error?: string
}

export function AdminExamAlertSync() {
  const [isSyncing, setIsSyncing] = useState(false)
  const [extracting, setExtracting] = useState(false)
  const [extraction, setExtraction] = useState<{ processed?: number; ready?: number; manual?: number; results?: { id: string; title: string; status: string; reason?: string }[]; error?: string } | null>(null)
  async function handleExtract() {
    setExtracting(true)
    setExtraction(null)
    try {
      const result = await fetch("/api/exam-alerts/extract", { method: "POST" })
      const data = await result.json()
      if (!result.ok) throw new Error(data.error || "Extraction failed")
      setExtraction(data)
    } catch (error) {
      setExtraction({ error: error instanceof Error ? error.message : "Extraction failed" })
    } finally { setExtracting(false) }
  }

  const [response, setResponse] = useState<SyncResponse | null>(null)

  async function handleSync() {
    setIsSyncing(true)
    setResponse(null)
    try {
      const result = await fetch("/api/exam-alerts/sync", { method: "POST" })
      const data = (await result.json()) as SyncResponse
      if (!result.ok) throw new Error(data.error || "Sync failed")
      setResponse(data)
    } catch (error) {
      setResponse({ error: error instanceof Error ? error.message : "Sync failed" })
    } finally {
      setIsSyncing(false)
    }
  }

  const inserted = response?.results?.reduce((total, result) => total + (result.inserted ?? 0), 0) ?? 0
  const failed = response?.results?.filter((result) => !result.ok).length ?? 0

  return (
    <div className="space-y-3">
      <Button type="button" onClick={handleSync} disabled={isSyncing || extracting} className="gap-2">
        {isSyncing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
        {isSyncing ? "Syncing official sources…" : "Sync official sources"}
      </Button>
      <Button type="button" variant="outline" onClick={handleExtract} disabled={extracting || isSyncing} className="gap-2">
        {extracting ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
        {extracting ? "Reading official PDFs…" : "Extract pending PDF drafts"}
      </Button>
      {extraction && <div className="rounded-lg border bg-muted/30 p-3 text-sm" aria-live="polite">
        {extraction.error ? <p className="text-destructive">{extraction.error}</p> : <>
          <p className="font-medium">{extraction.ready ?? 0} draft(s) ready for editorial review, {extraction.manual ?? 0} need manual review.</p>
          {extraction.processed === 0 && <p>No queued, untouched drafts found.</p>}
          {extraction.results?.map(item => <p key={item.id} className="mt-2"><a className="text-primary underline" href={`/admin/blog/edit/${item.id}`}>{item.title}</a> — {item.status}{item.reason ? `: ${item.reason}` : ""}</p>)}
        </>}
      </div>}
      {response && (
        <div className="rounded-lg border bg-muted/30 p-3 text-sm" aria-live="polite">
          {response.error ? (
            <p className="flex items-center gap-2 text-destructive"><XCircle className="h-4 w-4" />{response.error}</p>
          ) : (
            <>
              <p className="flex items-center gap-2 font-medium"><CheckCircle2 className="h-4 w-4 text-emerald-600" />Sync finished: {inserted} new alerts added{failed ? `, ${failed} source${failed === 1 ? "" : "s"} failed` : ""}.</p>
              <div className="mt-2 grid gap-1 text-muted-foreground sm:grid-cols-2">
                {response.results?.map((result) => <span key={result.source}>{result.source}: {result.ok ? `${result.discovered ?? 0} found, ${result.inserted ?? 0} added` : result.error}</span>)}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
