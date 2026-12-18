"use server"

import { createProtectedDataClient } from "@/lib/supabase/protected-data"
import { getCurrentUser } from "@/lib/auth"

export async function submitContact(data: {
  firstName: string
  lastName: string
  email: string
  phone?: string
  subject: string
  message: string
}) {
  const supabase = createProtectedDataClient()

  try {
    const { error } = await supabase.from("contacts").insert([
      {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
        status: "new",
      },
    ])

    if (error) throw error
    return { success: true, message: "Contact submitted successfully" }
  } catch (error) {
    console.error("Error submitting contact:", error)
    return { success: false, message: "Failed to submit contact" }
  }
}

export async function submitTestFeedback(data: {
  userId: string
  testId: string
  attemptId: string
  rating: number
  difficultyLevel: string
  comments?: string
  timeSufficient: boolean
  questionQuality: string
  wouldRecommend: boolean
}) {
  const supabase = createProtectedDataClient()

  const user = await getCurrentUser()
  if (!user || user.id !== data.userId || !Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) {
    return { success: false, message: "Invalid feedback" }
  }
  const { data: attempt } = await supabase.from("test_attempts").select("id")
    .eq("id", data.attemptId).eq("user_id", user.id).eq("test_id", data.testId)
    .eq("status", "completed").maybeSingle()
  if (!attempt) return { success: false, message: "Attempt not found" }

  try {
    const { error } = await supabase.from("test_feedback").insert([
      {
        user_id: user.id,
        test_id: data.testId,
        attempt_id: data.attemptId,
        rating: data.rating,
        difficulty_level: data.difficultyLevel,
        comments: data.comments || null,
        time_sufficient: data.timeSufficient,
        question_quality: data.questionQuality,
        would_recommend: data.wouldRecommend,
      },
    ])

    if (error) throw error
    return { success: true, message: "Feedback submitted successfully" }
  } catch (error) {
    console.error("Error submitting feedback:", error)
    return { success: false, message: "Failed to submit feedback" }
  }
}

export async function getContacts() {
  if ((await getCurrentUser())?.role !== "admin") return []
  const supabase = createProtectedDataClient()

  try {
    const { data, error } = await supabase.from("contacts").select("*").order("created_at", { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error("Error fetching contacts:", error)
    return []
  }
}

export async function getTestFeedback() {
  if ((await getCurrentUser())?.role !== "admin") return []
  const supabase = createProtectedDataClient()

  try {
    const { data, error } = await supabase
      .from("test_feedback")
      .select(
        `
        *,
        user:users(full_name, email),
        test:tests(title, test_type)
      `,
      )
      .order("created_at", { ascending: false })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error("Error fetching feedback:", error)
    return []
  }
}
