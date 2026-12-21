import { put } from "@vercel/blob"
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { InvalidUploadImage, normalizeUploadImage } from "@/lib/upload-image"

export const runtime = "nodejs"

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user || user.role !== "student") return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const image = await normalizeUploadImage((await request.formData()).get("file"))
    const blob = await put(`community/${user.id}/${crypto.randomUUID()}.${image.extension}`, image.bytes, {
      access: "public", addRandomSuffix: false, contentType: image.contentType,
    })
    return NextResponse.json({ pathname: blob.pathname, url: blob.url })
  } catch (error) {
    if (error instanceof InvalidUploadImage) return NextResponse.json({ error: error.message }, { status: error.status })
    console.error("Community image upload failed")
    return NextResponse.json({ error: "Image upload failed. Please try again." }, { status: 500 })
  }
}
