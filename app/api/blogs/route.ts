import { EXTRACTION_PENDING, EXTRACTION_READY, EXTRACTION_MANUAL, removeExtractionReviewNotes } from "@/lib/exam-alert-extraction-status"
import { parseReviewedNoticeDetails } from "@/lib/exam-alert-details"
import { officialNoticeUrl, reviewedSummary } from "@/lib/exam-alert-editorial"
import { NextRequest, NextResponse } from "next/server"
import { createProtectedDataClient } from "@/lib/supabase/protected-data"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const supabase = createProtectedDataClient()
    const searchParams = request.nextUrl.searchParams
    
    const search = searchParams.get("search")
    const status = searchParams.get("status")
    const category = searchParams.get("category")
    const requestedLimit = Number.parseInt(searchParams.get("limit") ?? "20", 10)
    const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 100) : 20
    const publicOnly = searchParams.get("public") === "true" || (await getCurrentUser())?.role !== "admin"
    
    // Select only necessary fields instead of * (reduces payload by ~60%)
    const selectFields = "id,title,slug,description,status,meta_title,meta_description,category,created_at,featured_image_url"
    
    let query = supabase
      .from("blogs")
      .select(publicOnly ? selectFields : selectFields + ",tags")
      .order("created_at", { ascending: false })
    
    // If public, only show published posts
    if (publicOnly) {
      query = query.eq("status", "publish")
    } else if (status && status !== "all") {
      query = query.eq("status", status)
    }
    
    if (search) {
      query = query.ilike("title", `%${search}%`)
    }
    
    if (category) {
      query = query.eq("category", category)
    }
    
    query = query.limit(limit)
    
    const { data: blogs, error } = await query
    
    if (error) {
      console.error("Error fetching blogs:", error)
      return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 })
    }
    
    // Add aggressive caching headers for public blog lists
    const response = NextResponse.json({ blogs: blogs || [] })
    
    if (publicOnly) {
      // Cache published blogs for 1 hour at CDN edge, revalidate in background
      response.headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400")
    } else {
      // Admin views: no caching
      response.headers.set("Cache-Control", "private, no-cache, no-store")
    }
    
    return response
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const supabase = createProtectedDataClient()
    const body = await request.json()
    
    const {
      title,
      slug,
      description,
      status,
      meta_title,
      meta_description,
      focus_keyword,
      tags,
      category,
      featured_image_url,
    } = body
    
    // Validate required fields
    if (!title || !slug || !description) {
      return NextResponse.json(
        { error: "Title, slug, and description are required" },
        { status: 400 }
      )
    }
    
    if (category === "Exam Alert" && status === "publish" &&
        (!officialNoticeUrl(featured_image_url) || !reviewedSummary(description, tags) || !parseReviewedNoticeDetails(description))) {
      return NextResponse.json({ error: "Exam alerts require a government source URL, eight completed, source-specific sections (replace draft placeholders) and the Editorially reviewed tag before publishing." }, { status: 400 })
    }

    // Check if slug already exists
    const { data: existingBlog } = await supabase
      .from("blogs")
      .select("id")
      .eq("slug", slug)
      .maybeSingle()
    
    if (existingBlog) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 400 })
    }
    
    // Create blog post
    const { data: blog, error } = await supabase
      .from("blogs")
      .insert({
        title,
        slug,
        description: category === "Exam Alert" && status === "publish" ? removeExtractionReviewNotes(description) : description,
        status: status || "draft",
        meta_title: meta_title || title,
        meta_description,
        focus_keyword,
        tags: category === "Exam Alert" && status === "publish" ? tags.filter((tag: string) => ![EXTRACTION_PENDING, EXTRACTION_READY, EXTRACTION_MANUAL].includes(tag)) : tags || [],
        category,
        featured_image_url,
        created_by: user.id,
      })
      .select()
      .single()
    
    if (error) {
      console.error("Error creating blog:", error)
      return NextResponse.json({ error: "Failed to create blog" }, { status: 500 })
    }
    
    return NextResponse.json({ blog })
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
