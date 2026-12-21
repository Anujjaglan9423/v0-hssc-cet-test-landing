import "server-only"

const uuid = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}"
// Legacy private attachments used UUID + a sanitized original filename.
const legacyPath = new RegExp(`^community/(${uuid})/${uuid}(?:-[A-Za-z0-9._-]{1,120}|\\.(?:jpg|png|webp))$`, "i")
const newPath = new RegExp(`^community/(${uuid})/${uuid}\\.(?:jpg|png|webp)$`, "i")

export function isCommunityImagePath(pathname: string) {
  return legacyPath.test(pathname)
}

export function ownedPublicCommunityImage(value: string, userId: string) {
  try {
    const url = new URL(value)
    if (url.protocol !== "https:" || url.username || url.password || url.port || url.search || url.hash ||
        !url.hostname.endsWith(".public.blob.vercel-storage.com")) return null
    const pathname = url.pathname.slice(1)
    const match = newPath.exec(pathname)
    if (!match || match[1] !== userId || url.href !== value) return null
    return { pathname, url: url.href }
  } catch { return null }
}
