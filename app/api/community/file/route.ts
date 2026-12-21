import { get } from "@vercel/blob"
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { createAdminClient } from "@/lib/supabase/server"
import { isCommunityImagePath } from "@/lib/community-image"

export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user || user.role !== "student") return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const pathname = new URL(request.url).searchParams.get("pathname")
  if (!pathname || !isCommunityImagePath(pathname)) return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  // Community posts are shared among students; an arbitrary, unlinked private
  // object is not. Only serve attachments linked to a published doubt.
  const { data, error } = await createAdminClient().from("community_doubts").select("id").eq("image_url", pathname).limit(1)
  if (error || !data?.length) return new NextResponse("Not found", { status: 404 })
  try {
    const result = await get(pathname, { access: "private" })
    if (!result || result.statusCode !== 200 || !result.stream) return new NextResponse("Not found", { status: 404 })
    const contentType = result.blob.contentType
    if (!["image/jpeg","image/png","image/webp","image/gif"].includes(contentType)) return new NextResponse("Unsupported image", { status: 415 })
    return new NextResponse(result.stream, { headers: { "Content-Type": contentType, ETag: result.blob.etag, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; sandbox" } })
  } catch { return new NextResponse("Not found", { status: 404 }) }
}
