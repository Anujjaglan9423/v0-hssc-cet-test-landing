"use server"

import { createAdminDataClient } from "@/lib/supabase/protected-data"
import { revalidatePath } from "next/cache"
import { getCurrentUser } from "@/lib/auth"

function buildMonthlySignupSeries(signups: Array<{ created_at: string }>, months = 7) {
  const counts = new Map<string, number>()
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth() - (months - 1), 1)

  for (let index = 0; index < months; index++) {
    const date = new Date(start.getFullYear(), start.getMonth() + index, 1)
    counts.set(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`, 0)
  }

  for (const signup of signups) {
    const date = new Date(signup.created_at)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
    if (counts.has(key)) counts.set(key, (counts.get(key) || 0) + 1)
  }

  return Array.from(counts, ([key, count]) => ({
    month: new Date(`${key}-01T00:00:00`).toLocaleString("default", { month: "short", year: "numeric" }),
    count,
  }))
}

// Get admin dashboard stats
export async function getAdminStats() {
  const supabase = await createAdminDataClient()

  const activeSince = new Date(Date.now() - 30 * 86400000).toISOString()
  const [studentsCount, testsCount, attemptsCount, activeAttempts] =
    await Promise.all([
      supabase.from("users").select("id", { count: "exact", head: true }).eq("role", "student"),
      supabase.from("tests").select("id", { count: "exact", head: true }),
      supabase.from("test_attempts").select("id", { count: "exact", head: true }),
      fetchAllPages<{ user_id: string | null }>((from, to) =>
        supabase.from("test_attempts").select("user_id, user:users!inner(role)")
          .eq("user.role", "student")
          .gte("started_at", activeSince)
          .order("id").range(from, to),
      ),
    ])
  for (const response of [studentsCount, testsCount, attemptsCount]) {
    if (response.error) throw response.error
  }
  const totalStudents = studentsCount.count ?? 0
  const totalTests = testsCount.count ?? 0
  const totalAttempts = attemptsCount.count ?? 0
  const activeStudents = new Set(activeAttempts.map(row => row.user_id).filter(Boolean)).size

  // Get monthly signups
  const sixMonthsAgo = new Date()
  sixMonthsAgo.setDate(1)
  sixMonthsAgo.setHours(0, 0, 0, 0)
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

  const signups = await fetchAllPages<{ created_at: string }>(async (from, to) =>
    supabase
      .from("users")
      .select("created_at")
      .eq("role", "student")
      .gte("created_at", sixMonthsAgo.toISOString())
      .order("created_at", { ascending: true })
      .range(from, to),
  )

  // Group signups by year and month so months from different years are not merged.
  return {
    totalStudents: totalStudents || 0,
    activeStudents,
    totalTests: totalTests || 0,
    totalAttempts: totalAttempts || 0,
    recentStudents: [],
    monthlySignups: buildMonthlySignupSeries(signups),
  }
}

// Fetch only the rows required by the dashboard preview. The full student
// report intentionally remains separate because it includes every test result.
export async function getRecentStudents() {
  const supabase = await createAdminDataClient()
  const { data, error } = await supabase
    .from("users")
    .select(`
      id, email, full_name, plan, created_at,
      test_results (score, total_questions, time_taken, created_at)
    `)
    .eq("role", "student")
    .order("created_at", { ascending: false })
    .limit(5)

  if (error) {
    console.error("Error fetching recent students:", error)
    return []
  }

  return (data || []).map((student) => {
    const results = student.test_results || []
    const testsAttempted = results.length
    const averageScore = testsAttempted > 0
      ? Math.round(results.reduce((sum: number, result: any) => sum + ((result.score || 0) / (result.total_questions || 1)) * 100, 0) / testsAttempted)
      : 0
    const totalTime = results.reduce((sum: number, result: any) => sum + (result.time_taken || 0), 0)
    const lastActive = results.length > 0
      ? results.reduce((latest: any, result: any) => new Date(result.created_at) > new Date(latest.created_at) ? result : latest).created_at
      : student.created_at

    return {
      ...student,
      name: student.full_name,
      testsAttempted,
      averageScore,
      totalTime: `${Math.floor(totalTime / 3600)}h ${Math.floor((totalTime % 3600) / 60)}m`,
      lastActive: formatTimeAgo(lastActive),
      progress: Math.min(100, testsAttempted * 5),
    }
  })
}

// Get all students with stats
export async function getAllStudents() {
  const supabase = await createAdminDataClient()

  let students: any[]

  try {
    students = await fetchAllPages(async (from, to) =>
      supabase
        .from("users")
        .select(`
          *,
          test_results (
            score,
            total_questions,
            time_taken,
            created_at
          )
        `)
        .eq("role", "student")
        .order("created_at", { ascending: false })
        .range(from, to),
    )
  } catch (error) {
    console.error("Error fetching students:", error)
    return []
  }

  return (
    students.map((student) => {
      const results = student.test_results || []
      const testsAttempted = results.length
      const averageScore =
        testsAttempted > 0
          ? Math.round(
            results.reduce((sum: number, r: any) => sum + ((r.score || 0) / (r.total_questions || 1)) * 100, 0) /
            testsAttempted,
          )
          : 0
      const totalTime = results.reduce((sum: number, r: any) => sum + (r.time_taken || 0), 0)
      const lastActive =
        results.length > 0
          ? results.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0]
            .created_at
          : student.created_at

      return {
        ...student,
        name: student.full_name,
        testsAttempted,
        averageScore,
        totalTime: `${Math.floor(totalTime / 3600)}h ${Math.floor((totalTime % 3600) / 60)}m`,
        lastActive: formatTimeAgo(lastActive),
        progress: Math.min(100, testsAttempted * 5),
      }
    }) || []
  )
}

// Get student details with full stats
export async function getStudentDetails(studentId: string) {
  const supabase = await createAdminDataClient()

  const { data: student, error } = await supabase
    .from("users")
    .select(`
      *,
      test_results (
        *,
        test:tests (
          title,
          test_type,
          subject:subjects (name),
          topic:topics (name)
        )
      )
    `)
    .eq("id", studentId)
    .single()

  if (error) {
    console.error("Error fetching student:", error)
    return null
  }

  return student
}

// Get all tests with stats
export async function getAllTests() {
  const supabase = await createAdminDataClient()

  const { data: tests, error } = await supabase
    .from("tests")
    .select(`
      *,
      exam:exams (id, name),
      subject:subjects (id, name),
      topic:topics (id, name),
      questions (id),
      test_attempts (id),
      test_results (score, total_questions)
    `)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching tests:", error)
    return []
  }

  return (
    tests?.map((test) => ({
      ...test,
      questions_count: test.questions?.length || 0,
      attempts_count: test.test_attempts?.length || 0,
      avg_score:
        test.test_results?.length > 0
          ? Math.round(
            test.test_results.reduce(
              (sum: number, r: any) => sum + ((r.score || 0) / (r.total_questions || 1)) * 100,
              0,
            ) / test.test_results.length,
          )
          : 0,
    })) || []
  )
}

// Get exams, subjects, topics, and categories for dropdowns
export async function getExamsSubjectsTopics() {
  const supabase = await createAdminDataClient()

  const [{ data: categories }, { data: exams }, { data: subjects }, { data: topics }] = await Promise.all([
    supabase.from("exam_categories").select("*").order("display_order"),
    supabase.from("exams").select("*, category:exam_categories(id, name)").order("name"),
    supabase.from("subjects").select("*, exam:exams(name)").order("name"),
    supabase.from("topics").select("*, subject:subjects(name)").order("name"),
  ])

  return {
    categories: categories || [],
    exams: exams || [],
    subjects: subjects || [],
    topics: topics || [],
  }
}

// Create a new test with questions
export async function createTest(testData: {
  title: string
  description?: string
  test_type: "full" | "subject" | "topic"
  exam_id?: string
  subject_id?: string
  topic_id?: string
  duration: number
  difficulty: "easy" | "medium" | "hard"
  has_negative_marking?: boolean
  negative_marking_percent?: number
  questions: Array<{
    question_text: string
    option_a: string
    option_b: string
    option_c: string
    option_d: string
    correct_answer: string
    explanation?: string
    exam_source?: string
    image_url?: string
  }>
}) {
  const supabase = await createAdminDataClient()

  const user = await getCurrentUser()
  if (!user) {
    return { success: false, error: "Not authenticated" }
  }

  // Create the test
  const { data: test, error: testError } = await supabase
    .from("tests")
    .insert({
      title: testData.title,
      description: testData.description,
      test_type: testData.test_type,
      exam_id: testData.exam_id || null,
      subject_id: testData.subject_id || null,
      topic_id: testData.topic_id || null,
      duration: testData.duration,
      difficulty: testData.difficulty,
      total_questions: testData.questions.length,
      has_negative_marking: testData.has_negative_marking || false,
      negative_marking_percent: testData.negative_marking_percent || 0,
      created_by: user.id,
    })
    .select()
    .single()

  if (testError) {
    console.error("Error creating test:", testError)
    return { success: false, error: testError.message }
  }

  // Create questions
  const questions = testData.questions.map((q, index) => ({
    test_id: test.id,
    question_order: index + 1,
    question_text: q.question_text,
    option_a: q.option_a,
    option_b: q.option_b,
    option_c: q.option_c,
    option_d: q.option_d,
    correct_answer: q.correct_answer.toLowerCase(),
    explanation: q.explanation || null,
    exam_source: q.exam_source || null,
    image_url: q.image_url || null,
  }))

  const { error: questionsError } = await supabase.from("questions").insert(questions)

  if (questionsError) {
    console.error("Error creating questions:", questionsError)
    // Rollback - delete the test
    await supabase.from("tests").delete().eq("id", test.id)
    return { success: false, error: questionsError.message }
  }

  revalidatePath("/admin/tests")
  return { success: true, test }
}

// Delete a test
export async function deleteTest(testId: string) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("tests").delete().eq("id", testId)

  if (error) {
    console.error("Error deleting test:", error)
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/tests")
  return { success: true }
}

// Get test with questions
export async function getTestWithQuestions(testId: string) {
  const supabase = await createAdminDataClient()

  const { data: test, error } = await supabase
    .from("tests")
    .select(`
      *,
      exam:exams (id, name),
      subject:subjects (id, name),
      topic:topics (id, name),
      questions (*)
    `)
    .eq("id", testId)
    .single()

  if (error) {
    console.error("Error fetching test:", error)
    return null
  }

  return test
}

// Update a question
export async function updateQuestion(questionId: string, data: Record<string, any>) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("questions").update(data).eq("id", questionId)

  if (error) {
    console.error("Error updating question:", error)
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/tests")
  return { success: true }
}

// Delete a question
export async function deleteQuestion(questionId: string) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("questions").delete().eq("id", questionId)

  if (error) {
    console.error("Error deleting question:", error)
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/tests")
  return { success: true }
}

// Update a test
export async function updateTest(testId: string, data: Record<string, any>) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("tests").update(data).eq("id", testId)

  if (error) {
    console.error("Error updating test:", error)
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/tests")
  return { success: true }
}

// Add questions to existing test
export async function addQuestionsToTest(
  testId: string,
  questions: Array<{
    question_text: string
    option_a: string
    option_b: string
    option_c: string
    option_d: string
    correct_answer: string
    explanation?: string
    exam_source?: string
    image_url?: string
  }>
) {
  const supabase = await createAdminDataClient()

  // Get the current highest order number
  const { data: existingQuestions } = await supabase
    .from("questions")
    .select("question_order")
    .eq("test_id", testId)
    .order("question_order", { ascending: false })
    .limit(1)

  let startOrder = 1
  if (existingQuestions && existingQuestions.length > 0) {
    startOrder = (existingQuestions[0].question_order || 0) + 1
  }

  const newQuestions = questions.map((q, index) => ({
    test_id: testId,
    question_order: startOrder + index,
    question_text: q.question_text,
    option_a: q.option_a,
    option_b: q.option_b,
    option_c: q.option_c,
    option_d: q.option_d,
    correct_answer: q.correct_answer.toLowerCase(),
    explanation: q.explanation || null,
    exam_source: q.exam_source || null,
    image_url: q.image_url || null,
  }))

  const { error } = await supabase.from("questions").insert(newQuestions)

  if (error) {
    console.error("Error adding questions:", error)
    return { success: false, error: error.message }
  }

  // Update total_questions count
  const { count } = await supabase
    .from("questions")
    .select("*", { count: "exact", head: true })
    .eq("test_id", testId)

  await supabase.from("tests").update({ total_questions: count }).eq("id", testId)

  revalidatePath("/admin/tests")
  return { success: true }
}

// Create exam/subject/topic
export async function createExam(name: string, categoryId?: string) {
  const supabase = await createAdminDataClient()

  const { data, error } = await supabase
    .from("exams")
    .insert({ name, category_id: categoryId || null })
    .select()
    .single()

  if (error) {
    console.error("Error creating exam:", error)
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/tests")
  revalidatePath("/admin/manage")
  return { success: true, data }
}

export async function createSubject(name: string, examId: string) {
  const supabase = await createAdminDataClient()

  const { data, error } = await supabase.from("subjects").insert({ name, exam_id: examId }).select().single()

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/tests")
  return { success: true, data }
}

export async function createTopic(name: string, subjectId: string) {
  const supabase = await createAdminDataClient()

  const { data, error } = await supabase.from("topics").insert({ name, subject_id: subjectId }).select().single()

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/tests")
  return { success: true, data }
}

const ADMIN_PAGE_SIZE = 1000

async function fetchAllPages<T>(fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: any }>) {
  const rows: T[] = []

  for (let from = 0; ; from += ADMIN_PAGE_SIZE) {
    const { data, error } = await fetchPage(from, from + ADMIN_PAGE_SIZE - 1)

    if (error) {
      throw error
    }

    const page = data || []
    rows.push(...page)

    if (page.length < ADMIN_PAGE_SIZE) {
      return rows
    }
  }
}

// Helper function
function formatTimeAgo(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 60) return `${diffMins} minutes ago`
  if (diffHours < 24) return `${diffHours} hours ago`
  if (diffDays < 7) return `${diffDays} days ago`
  return date.toLocaleDateString()
}

export async function getAdminAnalytics(startDate?: string, endDate?: string) {
  const supabase = await createAdminDataClient()
  const now = new Date()
  const thirtyDaysAgo = new Date(now)
  thirtyDaysAgo.setUTCDate(thirtyDaysAgo.getUTCDate() - 29)
  thirtyDaysAgo.setUTCHours(0, 0, 0, 0)
  const rangeStart = startDate ? new Date(`${startDate}T00:00:00.000Z`) : thirtyDaysAgo
  const rangeEnd = endDate ? new Date(`${endDate}T23:59:59.999Z`) : now
  if (!Number.isFinite(rangeStart.getTime()) || !Number.isFinite(rangeEnd.getTime()) || rangeStart > rangeEnd) {
    throw new Error("Invalid analytics date range")
  }
  const inRange = (value: string) => {
    const timestamp = new Date(value).getTime()
    return (!rangeStart || timestamp >= rangeStart.getTime()) && (!rangeEnd || timestamp <= rangeEnd.getTime())
  }

  // Get all test results
  const results = await fetchAllPages(async (from, to) =>
    supabase
      .from("test_results")
      .select(`
        score,
        total_questions,
        created_at,
        test:tests (
          test_type,
          subject:subjects (name)
        )
      `)
      .order("created_at", { ascending: false })
      .range(from, to),
  )
  const percentages = results.map((r) => ((r.score || 0) / (r.total_questions || 1)) * 100)
  const selectedScores = results.filter(r => inRange(r.created_at) && r.total_questions > 0)
    .map(r => ((r.score || 0) / r.total_questions) * 100)
  const averageScore = selectedScores.length ? Math.round(selectedScores.reduce((sum, p) => sum + p, 0) / selectedScores.length) : 0
  const passRate = selectedScores.length ? Math.round(selectedScores.filter(p => p >= 60).length / selectedScores.length * 100) : 0

  // Weekly activity (last 7 days)
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const weeklyActivity = weekDays.map((day) => ({ day, attempts: 0, users: 0 }))

  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

  results
    .filter((r) => new Date(r.created_at) >= sevenDaysAgo)
    .forEach((r) => {
      const dayIndex = new Date(r.created_at).getDay()
      weeklyActivity[dayIndex].attempts++
    })

  // Score distribution - use percentage values
  const scoreRanges = [
    { range: "0-20%", min: 0, max: 20, count: 0 },
    { range: ">20–40%", min: 21, max: 40, count: 0 },
    { range: ">40–60%", min: 41, max: 60, count: 0 },
    { range: ">60–80%", min: 61, max: 80, count: 0 },
    { range: ">80–100%", min: 81, max: 100, count: 0 },
  ]

  percentages.forEach((p) => {
    const range = scoreRanges.find((sr, index) => (index === 0 ? p >= 0 : p > scoreRanges[index - 1].max) && p <= sr.max)
    if (range) range.count++
  })

  // Subject performance
  const subjectScores: Record<string, { total: number; count: number }> = {}
  results.forEach((r) => {
    const subjectName = (r.test as any)?.subject?.name || "General"
    if (!subjectScores[subjectName]) {
      subjectScores[subjectName] = { total: 0, count: 0 }
    }
    const percentage = ((r.score || 0) / (r.total_questions || 1)) * 100
    subjectScores[subjectName].total += percentage
    subjectScores[subjectName].count++
  })

  const subjectPerformance = Object.entries(subjectScores).map(([subject, data]) => ({
    subject,
    avgScore: Math.round(data.total / data.count),
  }))

  // Monthly signups
  const monthlySignupStart = new Date()
  monthlySignupStart.setDate(1)
  monthlySignupStart.setHours(0, 0, 0, 0)
  monthlySignupStart.setMonth(monthlySignupStart.getMonth() - 6)
  const users = await fetchAllPages<{ created_at: string }>(async (from, to) =>
    supabase
      .from("users")
      .select("created_at")
      .eq("role", "student")
      .gte("created_at", monthlySignupStart.toISOString())
      .order("created_at", { ascending: true })
      .range(from, to),
  )

  // Date-based activity for the admin analytics view.
  // Custom auth records signups in users and successful logins in sessions.
  // Fetch the union of the selected dates and the fixed 30-day chart window.
  const activityStart = new Date(Math.min(rangeStart.getTime(), thirtyDaysAgo.getTime()))
  const activityEnd = new Date(Math.max(rangeEnd.getTime(), now.getTime()))
  const [signupEvents, attemptEvents, studentUsers, sessionHistory, allAttempts] = await Promise.all([
    fetchAllPages<{ created_at: string }>((from, to) => supabase.from("users").select("created_at").eq("role", "student").gte("created_at", activityStart.toISOString()).lte("created_at", activityEnd.toISOString()).order("id").range(from, to)),
    fetchAllPages<{ started_at: string; user_id: string | null; status: string }>((from, to) => supabase.from("test_attempts").select("started_at, user_id, status").gte("started_at", activityStart.toISOString()).lte("started_at", activityEnd.toISOString()).order("id").range(from, to)),
    fetchAllPages<{ id: string; full_name: string; email: string; phone: string | null; created_at: string }>((from, to) => supabase.from("users").select("id, full_name, email, phone, created_at").eq("role", "student").order("id").range(from, to)),
    fetchAllPages<{ user_id: string; created_at: string }>((from, to) => supabase.from("sessions").select("user_id, created_at").order("created_at", { ascending: false }).order("id").range(from, to)),
    supabase.from("test_attempts").select("id", { count: "exact", head: true }),
  ])
  if (allAttempts.error) throw allAttempts.error
  const studentIds = new Set(studentUsers.map(student => student.id))
  const loginEvents = sessionHistory.filter(session => studentIds.has(session.user_id))

  const latestLoginByUser = sessionHistory.reduce((latest: Record<string, string>, session: any) => {
    if (session.user_id && (!latest[session.user_id] || new Date(session.created_at) > new Date(latest[session.user_id]))) {
      latest[session.user_id] = session.created_at
    }
    return latest
  }, {})
  const inactiveCutoff = new Date()
  inactiveCutoff.setDate(inactiveCutoff.getDate() - 10)
  const inactiveUsers = studentUsers
    .filter((student: any) => {
      const lastLogin = latestLoginByUser[student.id]
      return !lastLogin || new Date(lastLogin) < inactiveCutoff
    })
    .map((student: any) => ({
      id: student.id,
      name: student.full_name,
  email: student.email,
  phone: student.phone || student.mobile || student.phone_number || null,
  signupDate: student.created_at,
  lastLogin: latestLoginByUser[student.id] || null,
    }))

  

  const dailyActivity = Array.from({ length: 30 }, (_, index) => {
    const date = new Date(thirtyDaysAgo)
    date.setUTCDate(thirtyDaysAgo.getUTCDate() + index)
    const key = date.toISOString().slice(0, 10)
    const day = date.toLocaleDateString("default", { month: "short", day: "numeric" })
    const countOn = (items: any[], field: string) => items.filter((item) => String(item[field]).slice(0, 10) === key).length
    return {
      date: key,
      day,
      signups: countOn(signupEvents, "created_at"),
      logins: countOn(loginEvents, "created_at"),
      attempts: countOn(attemptEvents, "started_at"),
    }
  })

  // Test attempts by category
  const filteredSignups = signupEvents.filter((event: any) => inRange(event.created_at))
  const filteredLogins = loginEvents.filter((event: any) => inRange(event.created_at))
  const filteredAttempts = attemptEvents.filter(event => inRange(event.started_at))
  const completionRate = filteredAttempts.length
    ? Math.round(filteredAttempts.filter(event => event.status === "completed").length / filteredAttempts.length * 100)
    : 0
  const attemptsByUser = filteredAttempts.reduce((counts: Record<string, number>, attempt: any) => {
    if (attempt.user_id) counts[attempt.user_id] = (counts[attempt.user_id] || 0) + 1
    return counts
  }, {})
  const repeatedUsers = Object.values(attemptsByUser).filter((count) => count > 1).length

  const categoryAttempts: Record<string, number> = { Full: 0, Subject: 0, Topic: 0 }
  results.forEach((r) => {
    const type = (r.test as any)?.test_type || "full"
    if (type === "full") categoryAttempts.Full++
    else if (type === "subject") categoryAttempts.Subject++
    else if (type === "topic") categoryAttempts.Topic++
  })

  return {
    averageScore,
    passRate,
    completionRate,
    totalAttempts: filteredAttempts.length,
    allTimeAttempts: allAttempts.count ?? 0,
    totalSignups: filteredSignups.length,
    totalLogins: filteredLogins.length,
    repeatedUsers,
    inactiveUsers,
    dailyActivity,
    weeklyActivity,
    scoreDistribution: scoreRanges.map((r) => ({ range: r.range, count: r.count })),
    subjectPerformance,
    monthlySignups: buildMonthlySignupSeries(users),
    testAttemptsByCategory: [
      { category: "Full Exams", attempts: categoryAttempts.Full },
      { category: "Subject Tests", attempts: categoryAttempts.Subject },
      { category: "Topic Tests", attempts: categoryAttempts.Topic },
    ],
  }
}

export async function createCustomMockTest(
  title: string,
  percentages: Record<string, number>,
  totalQuestions = 100,
  duration = 120,
  hasNegativeMarking = false,
  negativeMarkingPercent = 0,
) {
  const supabase = await createAdminDataClient()
  const user = await getCurrentUser()

  if (!user) {
    return { success: false, error: "Not authenticated" }
  }

  const { data: testResults } = await supabase
    .from("tests")
    .select(`
      id,
      subject:subjects (id, name),
      questions (
        id,
        question_text,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_answer,
        explanation,
        exam_source
      )
    `)
    .not("subject_id", "is", null)
    .order("created_at", { ascending: false })

  if (!testResults || testResults.length === 0) {
    return { success: false, error: "No questions available in subject tests" }
  }

  // Group questions by subject, filtering out invalid correct answers
  const questionsBySubject: Record<string, any[]> = {}
  const validAnswers = ["a", "b", "c", "d"]

  testResults.forEach((test: any) => {
    const subjectName = test.subject?.name || "General"
    if (!questionsBySubject[subjectName]) {
      questionsBySubject[subjectName] = []
    }

    test.questions?.forEach((q: any) => {
      const lowerAnswer = q.correct_answer?.toLowerCase() || ""
      if (validAnswers.includes(lowerAnswer)) {
        questionsBySubject[subjectName].push(q)
      }
    })
  })

  // Select questions according to percentages
  const selectedQuestions: any[] = []
  Object.entries(percentages).forEach(([subject, percentage]) => {
    if (percentage === 0) return

    const targetCount = Math.round((percentage / 100) * totalQuestions)
    const subjectQuestions = questionsBySubject[subject] || []

    if (subjectQuestions.length === 0) {
      // console.log(`[v0] No valid questions found for ${subject}`)
      return
    }

    // Randomly shuffle and select
    const shuffled = [...subjectQuestions].sort(() => Math.random() - 0.5)
    const selected = shuffled.slice(0, Math.min(targetCount, shuffled.length))
    // console.log(`[v0] Selected ${selected.length} questions for ${subject} (target: ${targetCount})`)
    selectedQuestions.push(...selected)
  })

  // Shuffle final questions
  const finalQuestions = selectedQuestions.sort(() => Math.random() - 0.5).slice(0, totalQuestions)

  // console.log(`[v0] Total questions selected: ${finalQuestions.length} / ${totalQuestions}`)

  if (finalQuestions.length < totalQuestions) {
    return {
      success: false,
      error: `Only ${finalQuestions.length} questions available with valid answers, need ${totalQuestions}`,
    }
  }

  // Create test
  const { data: test, error: testError } = await supabase
    .from("tests")
    .insert({
      title,
      description: `Custom mock test - ${Object.entries(percentages)
        .filter(([, p]) => p > 0)
        .map(([s, p]) => `${s}: ${p}%`)
        .join(", ")}`,
      test_type: "full",
      duration,
      difficulty: "medium",
      total_questions: finalQuestions.length,
      has_negative_marking: hasNegativeMarking,
      negative_marking_percent: negativeMarkingPercent,
      created_by: user.id,
    })
    .select()
    .single()

  if (testError) {
    console.error("Error creating test:", testError)
    return { success: false, error: testError.message }
  }

  // Create questions in the test
  const questions = finalQuestions.map((q, index) => ({
    test_id: test.id,
    question_order: index + 1,
    question_text: q.question_text,
    option_a: q.option_a,
    option_b: q.option_b,
    option_c: q.option_c,
    option_d: q.option_d,
    correct_answer: q.correct_answer.toLowerCase(),
    explanation: q.explanation || null,
    exam_source: q.exam_source || null,
  }))

  const { error: questionsError } = await supabase.from("questions").insert(questions)

  if (questionsError) {
    console.error("Error creating questions:", questionsError)
    await supabase.from("tests").delete().eq("id", test.id)
    return { success: false, error: questionsError.message }
  }

  revalidatePath("/admin/tests")
  return { success: true, test, questionsCount: finalQuestions.length }
}

// Get paginated test results with optimized data transfer
export async function getPaginatedTestResults(
  page: number = 1,
  pageSize: number = 10,
  filters?: {
    searchTerm?: string
    testType?: string
    sortBy?: string
  }
) {
  const supabase = await createAdminDataClient()

  const filteredMode = Boolean(filters?.searchTerm?.trim()) || Boolean(filters?.testType && filters.testType !== "all") || Boolean(filters?.sortBy && filters.sortBy !== "created_at")
  const selectClause = `
    id, score, total_questions, time_taken, created_at,
    user:users (id, full_name, email),
    test:tests (id, title, test_type, subject:subjects (name), topic:topics (name))
  `

  // Filtering is intentionally done after loading every result. Supabase's default
  // response cap must not make search/filter results depend on the current page.
  let query = supabase.from("test_results").select(selectClause)
  if (!filteredMode) {
    query = query.range((page - 1) * pageSize, page * pageSize - 1)
  }
  query = query.order("created_at", { ascending: false }).order("id", { ascending: false })

  let rawResults: any[] = []
  if (filteredMode) {
    for (let from = 0; ; from += ADMIN_PAGE_SIZE) {
      const { data, error } = await supabase
        .from("test_results")
        .select(selectClause)
        .order("created_at", { ascending: false }).order("id", { ascending: false })
        .range(from, from + ADMIN_PAGE_SIZE - 1)
      if (error) {
        console.error("Error fetching filtered test results:", error)
        throw new Error("Unable to load test results")
      }
      rawResults.push(...(data || []))
      if (!data || data.length < ADMIN_PAGE_SIZE) break
    }
  } else {
    const { data, error } = await query
    if (error) {
      console.error("Error fetching paginated test results:", error)
      throw new Error("Unable to load test results")
    }
    rawResults = data || []
  }

  let formattedResults = rawResults.map((result) => ({
    id: result.id,
    studentName: result.user?.full_name || "Unknown",
    studentEmail: result.user?.email || "Unknown",
    studentId: result.user?.id,
    testTitle: result.test?.title || "Unknown Test",
    testType: result.test?.test_type || "full",
    subject: result.test?.subject?.name || "-",
    topic: result.test?.topic?.name || "-",
    score: result.score || 0,
    totalQuestions: result.total_questions || 0,
    percentage: result.total_questions > 0 ? Math.round(((result.score || 0) / result.total_questions) * 100) : 0,
    timeTaken: result.time_taken || 0,
    completedAt: result.created_at,
  }))

  if (filters?.testType && filters.testType !== "all") {
    formattedResults = formattedResults.filter((result) => result.testType === filters.testType)
  }
  if (filters?.searchTerm?.trim()) {
    const term = filters.searchTerm.trim().toLowerCase()
    formattedResults = formattedResults.filter((result) =>
      [result.studentName, result.studentEmail, result.testTitle, result.subject, result.topic]
        .join(" ")
        .toLowerCase()
        .includes(term),
    )
  }

  const sortValue = filters?.sortBy || "created_at"
  formattedResults.sort((a, b) => {
    if (sortValue === "score") return b.percentage - a.percentage
    if (sortValue === "student") return a.studentName.localeCompare(b.studentName)
    if (sortValue === "test") return a.testTitle.localeCompare(b.testTitle)
    return new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  })

  let totalCount = formattedResults.length
  if (!filteredMode) {
    const { count, error: countError } = await supabase
      .from("test_results")
      .select("id", { count: "exact", head: true })
    if (countError) {
      console.error("Error counting test results:", countError)
      throw new Error("Unable to count test results")
    } else {
      totalCount = count || 0
    }
  }
  if (filteredMode) {
    formattedResults = formattedResults.slice((page - 1) * pageSize, page * pageSize)
  }
  const totalPages = Math.ceil(totalCount / pageSize)

  return {
    results: formattedResults,
    totalCount,
    page,
    pageSize,
    totalPages,
  }
}

export async function getAllTestResults() {
  const supabase = await createAdminDataClient()

  const { data: results, error } = await supabase
    .from("test_results")
    .select(`
      id,
      score,
      total_questions,
      time_taken,
      created_at,
      user:users (
        id,
        full_name,
        email
      ),
      test:tests (
        id,
        title,
        test_type,
        subject:subjects (name),
        topic:topics (name)
      )
    `)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching test results:", error)
    return []
  }

  return (
    results?.map((result) => ({
      id: result.id,
      studentName: (result.user as any)?.full_name || "Unknown",
      studentEmail: (result.user as any)?.email || "Unknown",
      studentId: (result.user as any)?.id,
      testTitle: (result.test as any)?.title || "Unknown Test",
      testType: (result.test as any)?.test_type || "full",
      subject: (result.test as any)?.subject?.name || "-",
      topic: (result.test as any)?.topic?.name || "-",
      score: result.score || 0,
      totalQuestions: result.total_questions || 0,
      percentage: result.total_questions > 0 ? Math.round(((result.score || 0) / result.total_questions) * 100) : 0,
      timeTaken: result.time_taken || 0,
      completedAt: result.created_at,
    })) || []
  )
}

// Exam categories management
export async function getExamCategories() {
  const supabase = await createAdminDataClient()

  const { data, error } = await supabase.from("exam_categories").select("*").order("display_order", { ascending: true })

  if (error) {
    console.error("Error fetching exam categories:", error)
    return []
  }

  return data || []
}

export async function createExamCategory(data: {
  name: string
  description?: string
  slug: string
  image_url?: string
}) {
  const supabase = await createAdminDataClient()

  const { data: result, error } = await supabase
    .from("exam_categories")
    .insert({
      name: data.name,
      description: data.description,
      slug: data.slug,
      image_url: data.image_url,
      is_active: true,
    })
    .select()
    .single()

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true, data: result }
}

export async function updateExamCategory(
  id: string,
  data: {
    name?: string
    description?: string
    slug?: string
    image_url?: string
  },
) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("exam_categories").update(data).eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

export async function deleteExamCategory(id: string) {
  const supabase = await createAdminDataClient()

  // First unlink any exams from this category
  await supabase.from("exams").update({ category_id: null }).eq("category_id", id)

  const { error } = await supabase.from("exam_categories").delete().eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

// Exams management
export async function getAllExams() {
  const supabase = await createAdminDataClient()

  const { data, error } = await supabase
    .from("exams")
    .select("*, category:exam_categories(id, name)")
    .order("name", { ascending: true })

  if (error) {
    console.error("Error fetching exams:", error)
    return []
  }

  return data || []
}

export async function updateExam(
  id: string,
  data: {
    name?: string
    description?: string
    category_id?: string | null
  },
) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("exams").update(data).eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

export async function deleteExam(id: string) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("exams").delete().eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

// Subjects management
export async function getAllSubjects() {
  const supabase = await createAdminDataClient()

  const { data, error } = await supabase
    .from("subjects")
    .select("*, exam:exams(id, name)")
    .order("name", { ascending: true })

  if (error) {
    console.error("Error fetching subjects:", error)
    return []
  }

  return data || []
}

export async function updateSubject(
  id: string,
  data: {
    name?: string
    exam_id?: string
  },
) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("subjects").update(data).eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

export async function deleteSubject(id: string) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("subjects").delete().eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

// Topics management
export async function getAllTopics() {
  const supabase = await createAdminDataClient()

  const { data, error } = await supabase
    .from("topics")
    .select("*, subject:subjects(id, name)")
    .order("name", { ascending: true })

  if (error) {
    console.error("Error fetching topics:", error)
    return []
  }

  return data || []
}

export async function updateTopic(
  id: string,
  data: {
    name?: string
    subject_id?: string
  },
) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("topics").update(data).eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

export async function deleteTopic(id: string) {
  const supabase = await createAdminDataClient()

  const { error } = await supabase.from("topics").delete().eq("id", id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath("/admin/manage")
  return { success: true }
}

// Get exams with their subjects
export async function getExamsWithSubjects() {
  const supabase = await createAdminDataClient()

  const { data: exams, error: examsError } = await supabase
    .from("exams")
    .select("*")
    .order("name", { ascending: true })

  if (examsError) {
    console.error("Error fetching exams:", examsError)
    return []
  }

  // For each exam, fetch its subjects
  const examsWithSubjects = await Promise.all(
    (exams || []).map(async (exam) => {
      const { data: subjects } = await supabase
        .from("subjects")
        .select("id, name")
        .eq("exam_id", exam.id)
        .order("name", { ascending: true })

      return {
        ...exam,
        subjects: subjects || [],
      }
    }),
  )

  return examsWithSubjects
}

// Create exam-based mock test with subject-wise distribution
export async function createExamBasedMockTest(testData: {
  title: string
  exam_id: string
  percentages: Record<string, number>
  total_questions: number
  duration: number
  has_negative_marking: boolean
  negative_marking_percent: number
}) {
  const supabase = await createAdminDataClient()
  const user = await getCurrentUser()

  if (!user) {
    return { success: false, error: "Not authenticated" }
  }

  // Fetch all questions from tests that have this exam and are subject-based
  const { data: testResults } = await supabase
    .from("tests")
    .select(`
      id,
      subject:subjects (id, name),
      questions (
        id,
        question_text,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_answer,
        explanation,
        exam_source
      )
    `)
    .eq("exam_id", testData.exam_id)
    .not("subject_id", "is", null)
    .order("created_at", { ascending: false })

  if (!testResults || testResults.length === 0) {
    return { success: false, error: "No questions available for selected exam" }
  }

  // Group questions by subject
  const questionsBySubject: Record<string, any[]> = {}
  const validAnswers = ["a", "b", "c", "d"]

  testResults.forEach((test: any) => {
    const subjectName = test.subject?.name || "General"
    if (!questionsBySubject[subjectName]) {
      questionsBySubject[subjectName] = []
    }

    test.questions?.forEach((q: any) => {
      const lowerAnswer = q.correct_answer?.toLowerCase() || ""
      if (validAnswers.includes(lowerAnswer)) {
        questionsBySubject[subjectName].push(q)
      }
    })
  })

  // Select questions according to percentages
  const selectedQuestions: any[] = []
  Object.entries(testData.percentages).forEach(([subject, percentage]) => {
    if (percentage === 0) return

    const targetCount = Math.round((percentage / 100) * testData.total_questions)
    const subjectQuestions = questionsBySubject[subject] || []

    if (subjectQuestions.length === 0) {
      return
    }

    // Randomly shuffle and select
    const shuffled = [...subjectQuestions].sort(() => Math.random() - 0.5)
    const selected = shuffled.slice(0, Math.min(targetCount, shuffled.length))
    selectedQuestions.push(...selected)
  })

  // Shuffle final questions
  const finalQuestions = selectedQuestions.sort(() => Math.random() - 0.5).slice(0, testData.total_questions)

  if (finalQuestions.length < testData.total_questions) {
    return {
      success: false,
      error: `Only ${finalQuestions.length} questions available with valid answers, need ${testData.total_questions}`,
    }
  }

  // Create test
  const { data: test, error: testError } = await supabase
    .from("tests")
    .insert({
      title: testData.title,
      description: `${testData.title} - ${Object.entries(testData.percentages)
        .filter(([, p]) => p > 0)
        .map(([s, p]) => `${s}: ${p}%`)
        .join(", ")}`,
      test_type: "full",
      exam_id: testData.exam_id,
      duration: testData.duration,
      difficulty: "medium",
      total_questions: finalQuestions.length,
      has_negative_marking: testData.has_negative_marking,
      negative_marking_percent: testData.negative_marking_percent,
      created_by: user.id,
    })
    .select()
    .single()

  if (testError) {
    console.error("Error creating test:", testError)
    return { success: false, error: testError.message }
  }

  // Create questions in the test
  const questions = finalQuestions.map((q, index) => ({
    test_id: test.id,
    question_order: index + 1,
    question_text: q.question_text,
    option_a: q.option_a,
    option_b: q.option_b,
    option_c: q.option_c,
    option_d: q.option_d,
    correct_answer: q.correct_answer.toLowerCase(),
    explanation: q.explanation || null,
    exam_source: q.exam_source || null,
  }))

  const { error: questionsError } = await supabase.from("questions").insert(questions)

  if (questionsError) {
    console.error("Error creating questions:", questionsError)
    await supabase.from("tests").delete().eq("id", test.id)
    return { success: false, error: questionsError.message }
  }

  revalidatePath("/admin/tests")
  return { success: true, test, questionsCount: finalQuestions.length }
}
