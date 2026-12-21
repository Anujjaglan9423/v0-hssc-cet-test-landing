import "server-only"
import sharp from "sharp"

// Leave space for multipart overhead within Vercel's 4.5 MB request limit.
export const MAX_UPLOAD_IMAGE_BYTES = 4 * 1024 * 1024
const formats = { "image/jpeg": "jpeg", "image/png": "png", "image/webp": "webp" } as const
export class InvalidUploadImage extends Error {
  constructor(message: string, public status = 400) { super(message) }
}

export async function normalizeUploadImage(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || !Object.hasOwn(formats, file.type)) {
    throw new InvalidUploadImage("Choose a JPEG, PNG or WebP image.")
  }
  if (!file.size || file.size > MAX_UPLOAD_IMAGE_BYTES) throw new InvalidUploadImage("Image must be between 1 byte and 4 MB.", 413)
  const bytes = Buffer.from(await file.arrayBuffer())
  const format = formats[file.type as keyof typeof formats]
  // Reject a mislabeled file before passing it to a decoder (including SVG).
  const validSignature = format === "jpeg" ? bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
    : format === "png" ? bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))
    : bytes.toString("ascii",0,4) === "RIFF" && bytes.toString("ascii",8,12) === "WEBP"
  if (!validSignature) throw new InvalidUploadImage("Image content does not match its file type.")
  try {
    const image = sharp(bytes, { limitInputPixels: 16_000_000, failOn: "warning" })
    const metadata = await image.metadata()
    if (metadata.format !== format || (metadata.pages ?? 1) !== 1) throw new InvalidUploadImage("Animated or invalid images are not supported.")
    // Decode and re-encode, removing metadata and trailing arbitrary bytes.
    const normalized = await image.rotate().toFormat(format, { quality: 92 }).toBuffer()
    if (!normalized.length || normalized.length > MAX_UPLOAD_IMAGE_BYTES) throw new InvalidUploadImage("Processed image exceeds 4 MB.", 413)
    return { bytes: normalized, extension: format === "jpeg" ? "jpg" : format, contentType: file.type }
  } catch (error) {
    if (error instanceof InvalidUploadImage) throw error
    throw new InvalidUploadImage("The image could not be decoded.")
  }
}
