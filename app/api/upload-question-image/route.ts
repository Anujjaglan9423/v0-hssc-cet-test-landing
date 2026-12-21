import { put } from "@vercel/blob"
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { InvalidUploadImage, normalizeUploadImage } from "@/lib/upload-image"

export const runtime = "nodejs"

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user || user.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const file = (await request.formData()).get("file")
    const image = await normalizeUploadImage(file)
    const blob = await put(`question-images/${crypto.randomUUID()}.${image.extension}`, image.bytes, {
      access: "public", contentType: image.contentType, addRandomSuffix: false,
    })
    return NextResponse.json({ url: blob.url })
  } catch (error) {
    if (error instanceof InvalidUploadImage) return NextResponse.json({ error: error.message }, { status: error.status })
    console.error("Question image upload failed")
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
