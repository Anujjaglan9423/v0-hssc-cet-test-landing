"use client"

import { useState, useTransition } from "react"
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { RefreshCw } from "lucide-react"
import { getPreviousYearPaperDownloadTrends } from "@/lib/actions/previous-year-papers"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type DownloadTrend = { month_start: string; download_count: number }

const downloadChartConfig = {
  download_count: { label: "Downloads", color: "var(--chart-1)" },
} satisfies ChartConfig

function formatMonth(monthStart: string, includeYear = false) {
  const [year, month] = monthStart.split("-").map(Number)
  if (!year || !month || month > 12) return monthStart

  return new Intl.DateTimeFormat("en-IN", {
    month: includeYear ? "long" : "short",
    ...(includeYear ? { year: "numeric" } : {}),
  }).format(new Date(year, month - 1, 1))
}

export function PreviousYearPaperDownloadTrends({ initialTrends }: { initialTrends: DownloadTrend[] }) {
  const [trends, setTrends] = useState(initialTrends)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()
  const chartData = trends.map((trend) => ({
    month: formatMonth(trend.month_start),
    fullMonth: formatMonth(trend.month_start, true),
    download_count: trend.download_count,
  }))
  const totalDownloads = trends.reduce((total, trend) => total + trend.download_count, 0)

  function refreshTrends() {
    setError("")
    startTransition(async () => {
      try {
        setTrends(await getPreviousYearPaperDownloadTrends())
      } catch {
        setError("Could not refresh monthly download trends. Please try again.")
      }
    })
  }

  return (
    <Card className="overflow-hidden rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div className="min-w-0">
          <CardTitle>Monthly downloads</CardTitle>
          <CardDescription>Previous-year papers · last 12 months</CardDescription>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={refreshTrends} disabled={isPending} aria-busy={isPending}>
          <RefreshCw data-icon="inline-start" aria-hidden="true" className={isPending ? "animate-spin" : undefined} />
          Refresh
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">12-month total</p>
          <Badge variant="secondary">{totalDownloads.toLocaleString()} downloads</Badge>
        </div>
        <figure aria-label="Monthly previous-year paper download totals for the last 12 months">
          <ChartContainer config={downloadChartConfig} className="h-64">
            <BarChart data={chartData} accessibilityLayer margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} tickMargin={10} interval="preserveStartEnd" />
              <YAxis allowDecimals={false} width={36} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip
                labelFormatter={(label) => chartData.find((point) => point.month === String(label))?.fullMonth ?? String(label)}
                formatter={(value) => [Number(value).toLocaleString(), "Downloads"]}
                contentStyle={{ backgroundColor: "var(--popover)", borderColor: "var(--border)", borderRadius: "0.75rem", color: "var(--popover-foreground)" }}
                labelStyle={{ color: "var(--foreground)" }}
              />
              <Bar dataKey="download_count" name="Downloads" fill="var(--color-download_count)" radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ChartContainer>
          <figcaption className="sr-only">
            {chartData.map((point) => `${point.fullMonth}: ${point.download_count.toLocaleString()} downloads`).join(". ")}
          </figcaption>
        </figure>
        {totalDownloads === 0 && <p role="status" className="text-sm text-muted-foreground">No downloads recorded in the last 12 months yet.</p>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <p className="text-xs leading-relaxed text-muted-foreground">Monthly history starts when event tracking was enabled. Earlier lifetime totals can&apos;t be assigned to specific months.</p>
      </CardContent>
    </Card>
  )
}
