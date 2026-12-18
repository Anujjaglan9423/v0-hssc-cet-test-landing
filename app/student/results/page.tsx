"use client"

import { useState, useEffect } from "react"
import { ChartCard } from "@/components/dashboard/chart-card"
import { getPaginatedStudentResults, getStudentLeaderboard } from "@/lib/actions/student"
import { Button } from "@/components/ui/button"
import { Trophy, Target, Clock, TrendingUp, Eye, CheckCircle, XCircle, MinusCircle, Loader2, FileUser, Medal } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import Link from "next/link"
import { StudentResultsPagination } from "@/components/student/results-pagination"
import { StatsCard } from "@/components/dashboard/stats-card"

const COLORS = ["#10b981", "#ef4444", "#6b7280"]
const PAGE_SIZE = 10

interface TestResultItem {
  id: string
  test_id: string
  attempt_id: string | null
  score: number
  percentage?: number
  correct_answers: number
  wrong_answers: number
  unanswered: number
  total_questions: number
  time_taken: number
  rank?: number | null
  percentile?: number | null
  created_at: string
  test: {
    title: string
    test_type: string
    duration: number
  }
}

export default function StudentResultsPage() {
  const [results, setResults] = useState<TestResultItem[]>([])
  const [loadError, setLoadError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedResult, setSelectedResult] = useState<TestResultItem | null>(null)
  const [leaderboardResult, setLeaderboardResult] = useState<TestResultItem | null>(null)
  const [leaderboard, setLeaderboard] = useState<{ topResults: Array<{ rank: number; userId: string; name?: string; score: number; totalQuestions: number; percentage: number }>; currentStudent: { rank: number; userId: string; name?: string; score: number; totalQuestions: number; percentage: number } | null } | null>(null)
  const [isLeaderboardLoading, setIsLeaderboardLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalCount, setTotalCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    setLoadError(false)
    const timer = setTimeout(async () => {
      try {
        const data = await getPaginatedStudentResults(currentPage, PAGE_SIZE, search)
        if (cancelled) return
        setResults(data.results || [])
        setTotalPages(data.totalPages)
        setTotalCount(data.totalCount)
      } catch {
        if (!cancelled) { setResults([]); setTotalCount(0); setTotalPages(0); setLoadError(true) }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }, search ? 300 : 0)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [currentPage, search])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleLeaderboard = async (result: TestResultItem) => {
    setLeaderboardResult(result)
    setLeaderboard(null)
    setIsLeaderboardLoading(true)
    try {
      const data = await getStudentLeaderboard(result.test_id)
      setLeaderboard(data)
    } catch { setLeaderboard(null) } finally { setIsLeaderboardLoading(false) }
  }

  const filteredResults = results
  const displayCount = totalCount
  const percent = (r: TestResultItem) => r.percentage ?? (r.total_questions > 0 ? r.score / r.total_questions * 100 : 0)
  const pageAvgScore = filteredResults.length ? Math.round(filteredResults.reduce((sum, r) => sum + percent(r), 0) / filteredResults.length) : 0
  const pageBestScore = filteredResults.length ? Math.round(Math.max(...filteredResults.map(percent))) : 0
  const pageTime = filteredResults.reduce((acc, r) => acc + (r.time_taken || 0), 0)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      <div className="space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-semibold text-foreground">
            My Results
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your test performance
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
          <StatsCard title={search.trim() ? "Matching results" : "Tests taken"} value={displayCount} change="All history" icon={Target} color="primary" />
          <StatsCard title="Average score" value={`${pageAvgScore}%`} change="Current page" icon={TrendingUp} color="accent" />
          <StatsCard title="Best score" value={`${pageBestScore}%`} change="Current page" icon={Trophy} color="warning" />
          <StatsCard title="Total time" value={`${Math.floor(pageTime / 60)}m`} change="Current page" icon={Clock} color="destructive" />
        </div>
      </div>

      <ChartCard title={`All Test Results - Page ${currentPage} (${filteredResults.length} entries)`}>
        <div className="flex items-center justify-start mb-4">
          <input
            type="text"
            placeholder="Search test..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
            className="w-full md:w-80 px-4 py-2 rounded-lg border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
        {isLoading ? <div className="flex justify-center py-12"><Loader2 className="size-8 animate-spin text-primary" /></div> : loadError ? <p role="alert" className="py-8 text-center text-muted-foreground">Unable to load results. Please refresh and try again.</p> : filteredResults.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {/* CARDS */}
              {filteredResults.map((result) => {
                const percentage = percent(result)

                return (
                  <div
                    key={result.id}
                    className="flex h-full flex-col rounded-2xl border border-border/60 bg-background/80 p-5 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      {/* LEFT */}
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground">
                          {result.test?.title || "Unknown Test"}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          {new Date(result.created_at).toLocaleDateString()}
                        </p>

                        {/* STATS */}
                        <div className="flex flex-wrap gap-4 text-sm mt-2">
                          {/* Score */}
                          <span
                            className={`font-semibold ${percentage >= 80 ? "text-emerald-600" : percentage >= 60 ? "text-amber-500" : "text-red-500"}`}
                          >
                            Score: {result.score}/{result.total_questions}
                          </span>

                          {/* Correct */}
                          <span className="text-emerald-600">
                            Correct: {result.correct_answers}/{result.total_questions}
                          </span>

                          {/* Time */}
                          <span className="text-muted-foreground">
                            Time: {Math.floor((result.time_taken || 0) / 60)}m
                          </span>

                          {/* Rank */}
                          <span className="flex items-center gap-1 text-amber-500">
                            <Trophy className="w-4 h-4" />
                            {result.rank ? `#${result.rank}` : "—"}
                          </span>
                        </div>
                      </div>

                      {/* RIGHT ACTIONS */}
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {result.rank != null && <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleLeaderboard(result)}
                          className="cursor-pointer"
                          aria-label={`View leaderboard for ${result.test?.title || "this test"}`}
                        >
                          <Medal className="w-4 h-4 mr-1" />
                          <span className="hidden xl:block">Leaderboard</span>
                        </Button>}

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedResult(result)}
                          className="cursor-pointer"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          <span className="block lg:hidden xl:block">Quick View</span>
                        </Button>

                        {result.attempt_id && <Button size="sm" asChild className="cursor-pointer">
                          <Link href={`/student/results/${result.attempt_id}`}>
                            <FileUser className="w-4 h-4 mr-1 lg:block hidden xl:hidden" />
                            <span className="block lg:hidden xl:block">View Full</span>
                          </Link>
                        </Button>}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Pagination */}
            <StudentResultsPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              isLoading={isLoading}
            />
          </>
        ) : (
          <div className="text-center py-12">
            <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              {search.trim() ? "No matching tests found." : "No test results yet. Take a test to see your results!"}
            </p>
            <Button className="mt-4 cursor-pointer" asChild>
              <Link href="/student/tests">Browse Tests</Link>
            </Button>
          </div>
        )}
      </ChartCard>
      {/* Leaderboard Modal */}
      <Dialog open={!!leaderboardResult} onOpenChange={() => setLeaderboardResult(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-hidden rounded-2xl p-0">
          <DialogHeader className="border-b px-6 py-5">
            <DialogTitle className="flex items-center gap-2">
              <Trophy className="text-amber-500" />
              Current Leaderboard — Top 10
            </DialogTitle>
            <p className="text-sm text-muted-foreground">{leaderboardResult?.test?.title} · Current ranking by score, not saved attempt rank</p>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto px-6 py-5">
            {isLeaderboardLoading ? (
              <div className="flex justify-center py-10"><Loader2 className="animate-spin text-primary" /></div>
            ) : leaderboard ? (
              <div className="flex flex-col gap-2">
                {leaderboard.topResults.map((entry) => (
                  <div key={`${entry.userId}-${entry.rank}`} className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${entry.userId === leaderboard.currentStudent?.userId ? "border-primary bg-primary/10" : "border-border"}`}>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-bold">{entry.rank}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{entry.name || "Student"}{entry.userId === leaderboard.currentStudent?.userId ? " (You)" : ""}</p>
                      <p className="text-xs text-muted-foreground">{entry.percentage}% score</p>
                    </div>
                    <span className="font-semibold">{entry.score}/{entry.totalQuestions}</span>
                  </div>
                ))}
                {leaderboard.currentStudent && leaderboard.currentStudent.rank > 10 && (
                  <>
                    <div className="py-1 text-center text-xs text-muted-foreground">...</div>
                    <div className="flex items-center gap-3 rounded-xl border border-primary bg-primary/10 px-3 py-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{leaderboard.currentStudent.rank}</span>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{leaderboard.currentStudent.name || "You"} (You)</p>
                        <p className="text-xs text-muted-foreground">Your best current rank</p>
                      </div>
                      <span className="font-semibold">{leaderboard.currentStudent.score}/{leaderboard.currentStudent.totalQuestions}</span>
                    </div>
                  </>
                )}
                {!leaderboard.currentStudent && <p className="py-8 text-center text-sm text-muted-foreground">Your rank is not available for this test.</p>}
              </div>
            ) : <p role="alert" className="py-8 text-center text-sm text-muted-foreground">Unable to load leaderboard. Please try again.</p>}
          </div>
        </DialogContent>
      </Dialog>

      {/* Result Detail Modal */}
      <Dialog open={!!selectedResult} onOpenChange={() => setSelectedResult(null)}>

        <DialogContent className="max-w-3xl w-full max-h-[85vh] overflow-hidden p-0 rounded-2xl flex flex-col">

          {selectedResult && (
            <>
              {/* Header */}
              <DialogHeader className="border-b px-6 py-4">
                <DialogTitle className="text-xl font-semibold">
                  {selectedResult.test?.title}
                </DialogTitle>
              </DialogHeader>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                {/* YOUR CONTENT HERE */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 bg-blue-50 rounded-xl text-center shadow-sm">
                    <p className="text-3xl font-bold text-blue-600">
                      {selectedResult.score}/{selectedResult.total_questions}
                    </p>
                    <p className="text-sm text-gray-500">Score</p>
                  </div>

                  <div className="p-5 bg-yellow-50 rounded-xl text-center shadow-sm">
                    <p className="text-3xl font-bold text-yellow-600">
                      {selectedResult.rank ? `#${selectedResult.rank}` : "—"}
                    </p>
                    <p className="text-sm text-gray-500">Saved rank</p>
                  </div>

                  <div className="p-5 bg-green-50 rounded-xl text-center shadow-sm">
                    <p className="text-3xl font-bold text-green-600">
                      {selectedResult.percentile != null ? `${selectedResult.percentile}%` : "—"}
                    </p>
                    <p className="text-sm text-gray-500">Estimated percentile</p>
                  </div>
                </div>

                {/* Analysis Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  {/* Left */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-gray-900">
                      Question Analysis
                    </h4>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <span className="flex items-center gap-2 text-gray-700">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          Correct
                        </span>
                        <span className="font-bold text-green-600">
                          {selectedResult.correct_answers}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                        <span className="flex items-center gap-2 text-gray-700">
                          <XCircle className="w-5 h-5 text-red-600" />
                          Wrong
                        </span>
                        <span className="font-bold text-red-600">
                          {selectedResult.wrong_answers}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-gray-100 rounded-lg">
                        <span className="flex items-center gap-2 text-gray-700">
                          <MinusCircle className="w-5 h-5 text-gray-500" />
                          Unattempted
                        </span>
                        <span className="font-bold text-gray-600">
                          {selectedResult.unanswered}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Chart */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-gray-900">
                      Distribution
                    </h4>

                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "Correct", value: selectedResult.correct_answers },
                            { name: "Wrong", value: selectedResult.wrong_answers },
                            { name: "Unattempted", value: selectedResult.unanswered },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {["#22c55e", "#ef4444", "#9ca3af"].map((color, index) => (
                            <Cell key={index} fill={color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 border-t pt-4">
                  <div>
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="font-medium">
                      {new Date(selectedResult.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Time Taken</p>
                    <p className="font-medium">
                      {Math.floor((selectedResult.time_taken || 0) / 60)}m
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Total Questions</p>
                    <p className="font-medium">{selectedResult.total_questions}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Accuracy</p>
                    <p className="font-medium">
                      {selectedResult.correct_answers + selectedResult.wrong_answers > 0 ? Math.round(selectedResult.correct_answers / (selectedResult.correct_answers + selectedResult.wrong_answers) * 100) : 0}
                      %
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="border-t px-6 py-4 bg-white">
                {selectedResult.attempt_id ? <Button asChild className="w-full">
                  <Link href={`/student/results/${selectedResult.attempt_id}`}>View Detailed Solutions</Link>
                </Button> : <p className="text-sm text-muted-foreground">Summary only — detailed answers are not available for this older result.</p>}
              </div>
            </>
          )}

        </DialogContent>
      </Dialog>
    </div>
  )
}
