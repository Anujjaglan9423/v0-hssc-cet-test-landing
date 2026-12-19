"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

type Notice = { id: string; title: string; slug: string; state: "reviewed" | "pdf" | "manual" }
const labels = { reviewed: "Reviewed", pdf: "PDF draft eligible", manual: "Manual review" }

export default function EditorialWorkbench() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [filter, setFilter] = useState<"pending" | Notice["state"]>("pending")
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [truncated, setTruncated] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch("/api/exam-alerts/editorial", { signal: controller.signal, cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error("Unable to load editorial queue. Check your admin session and reload.")
        const data = await response.json()
        setNotices(data.notices)
        setTruncated(data.truncated)
      })
      .catch(e => { if (!controller.signal.aborted) setError(e.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [])
  const counts = notices.reduce((acc, row) => ({ ...acc, [row.state]: acc[row.state] + 1 }), { reviewed: 0, pdf: 0, manual: 0 })
  const filtered = notices.filter(row => (filter === "pending" ? row.state !== "reviewed" : row.state === filter)
    && row.title.toLowerCase().includes(search.toLowerCase()))
  return <div className="space-y-5">
    <Link href="/admin/blog" className="text-sm text-primary underline">Back to blog management</Link>
    <h1 className="text-2xl font-bold">Published exam alert editorial review</h1>
    <p className="text-muted-foreground">Improve existing alerts without taking them offline. AI drafts are local to the editor until you verify and save them.</p>
    {loading ? <p>Loading published alerts…</p> : error ? <p role="alert" className="text-destructive">{error}</p> : <>
      {truncated && <p role="alert">Showing the newest 2,000 published alerts. Counts are limited to this set.</p>}
      <div className="flex flex-wrap gap-2">
        {([["pending", "Needs review", counts.pdf + counts.manual], ["pdf", "PDF draft", counts.pdf], ["manual", "Manual", counts.manual], ["reviewed", "Reviewed", counts.reviewed]] as const).map(([key, label, count]) =>
          <Button key={key} variant={filter === key ? "default" : "outline"} onClick={() => { setFilter(key); setPage(0) }}>{label}: {count}</Button>)}
      </div>
      <input aria-label="Search notifications" className="w-full rounded-md border bg-background p-2" placeholder="Search notifications" value={search} onChange={e => { setSearch(e.target.value); setPage(0) }} />
      {filtered.slice(page * 25, (page + 1) * 25).map(row => <Card key={row.id}>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="min-w-0 flex-1"><p className="font-medium">{row.title}</p><Badge variant="outline">{labels[row.state]}</Badge></div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm"><Link href={"/exam-alerts/" + encodeURIComponent(row.slug)} target="_blank" rel="noopener noreferrer">View public page</Link></Button>
            <Button asChild size="sm"><Link href={"/admin/blog/edit/" + encodeURIComponent(row.id)}>{row.state === "reviewed" ? "Open editor" : "Review notice"}</Link></Button>
          </div>
        </CardContent>
      </Card>)}
      {!filtered.length && <p>No matching alerts.</p>}
      <div className="flex items-center gap-3">
        <Button variant="outline" disabled={page === 0} onClick={() => setPage(p => p - 1)}>Previous</Button>
        <span>{filtered.length ? page * 25 + 1 : 0}–{Math.min((page + 1) * 25, filtered.length)} of {filtered.length}</span>
        <Button variant="outline" disabled={(page + 1) * 25 >= filtered.length} onClick={() => setPage(p => p + 1)}>Next</Button>
      </div>
    </>}
  </div>
}
