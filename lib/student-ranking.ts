export type CohortEntry = {
  resultId: string
  testId: string
  userId: string | null
  score: number
  createdAt: string | null
}

export type CohortStanding = {
  rank: number
  total: number
  percentile: number | null
  countsForLeaderboard: boolean
}

const byCreatedThenId = (a: CohortEntry, b: CohortEntry) =>
  (a.createdAt ?? "").localeCompare(b.createdAt ?? "") || a.resultId.localeCompare(b.resultId)

// Only a student's first completed attempt per test is ranked. Reattempts stay in
// the student's history but do not change the leaderboard position.
// Ties share a rank (competition ranking: 1, 2, 2, 4) and percentile is the share
// of ranked students who scored strictly lower. Percentile is null when fewer than
// two students are ranked, because a comparison is not meaningful then.
export function computeCohortStandings(entries: CohortEntry[]): Map<string, CohortStanding> {
  const standings = new Map<string, CohortStanding>()
  const entriesByTest = new Map<string, CohortEntry[]>()

  for (const entry of entries) {
    const list = entriesByTest.get(entry.testId) ?? []
    list.push(entry)
    entriesByTest.set(entry.testId, list)
  }

  for (const testEntries of entriesByTest.values()) {
    const firstAttemptByUser = new Map<string, CohortEntry>()
    for (const entry of [...testEntries].sort(byCreatedThenId)) {
      if (!entry.userId || firstAttemptByUser.has(entry.userId)) continue
      firstAttemptByUser.set(entry.userId, entry)
    }

    const ranked = [...firstAttemptByUser.values()]
    const total = ranked.length

    for (const entry of testEntries) {
      const isRankedAttempt = entry.userId !== null && firstAttemptByUser.get(entry.userId)?.resultId === entry.resultId
      if (!isRankedAttempt) {
        standings.set(entry.resultId, { rank: 0, total, percentile: null, countsForLeaderboard: false })
        continue
      }

      const higher = ranked.filter((other) => other.score > entry.score).length
      const lower = ranked.filter((other) => other.score < entry.score).length
      standings.set(entry.resultId, {
        rank: higher + 1,
        total,
        percentile: total > 1 ? Math.round((lower / total) * 1000) / 10 : null,
        countsForLeaderboard: true,
      })
    }
  }

  return standings
}

export function cohortEntriesFromRows(
  rows: ReadonlyArray<{
    id: string
    test_id: string
    user_id: string | null
    score: number | string | null
    created_at: string | null
  }>,
): CohortEntry[] {
  return rows.map((row) => ({
    resultId: row.id,
    testId: row.test_id,
    userId: row.user_id,
    score: Number(row.score ?? 0),
    createdAt: row.created_at,
  }))
}
