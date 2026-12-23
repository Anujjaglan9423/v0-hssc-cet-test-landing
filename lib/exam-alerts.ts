import { cache } from "react"
import { officialNoticeUrl, reviewedSummary } from "./exam-alert-editorial"
import { parseReviewedNoticeDetails, type NoticeDetails } from "./exam-alert-details"
import { reviewedNotices } from "./exam-alert-reviewed-notices"
import { createAdminClient } from "@/lib/supabase/server"

export type ExamAlert = {
  id: string
  title: string
  slug: string
  description: string | null
  category: string | null
  createdAt: string
  sourceUrl: string | null
  editorialSummary: string | null
  details: NoticeDetails | null
  reviewedOn: string | null
  referenceUrl: string | null
  region: "Haryana" | "Uttarakhand" | "Railway" | "SSC"
  authority: string
  categoryKey: "haryana" | "uttarakhand" | "railway" | "ssc"
}

const columns = "id,title,slug,description,category,created_at,featured_image_url,tags,status"

type AlertRow = { id: string; title: string; slug: string; description: string | null; category: string | null; created_at: string; featured_image_url: string | null; tags: unknown }

function mapAlert(item: AlertRow): ExamAlert | null {
  const sourceUrl = officialNoticeUrl(item.featured_image_url)
  if (!item.slug) return null
  // Keep legacy UKSSSC notices discoverable even when an old third-party portal
  // cannot be independently verified. Never render that unverified link.
  const isLegacyUksssc = /^UKSSSC\s*[:–-]/i.test(item.title) && Array.isArray(item.tags) && item.tags.includes("UKSSSC")
  if (!sourceUrl && !isLegacyUksssc) return null
  const host = sourceUrl ? new URL(sourceUrl).hostname : ""
  const source = `${item.title} ${sourceUrl} ${Array.isArray(item.tags) ? item.tags.join(" ") : ""}`.toLowerCase()
  const authority = /hpsc\.gov\.in$/.test(host) ? "HPSC" : /hssc\.gov\.in$/.test(host) ? "HSSC" : /psc\.uk\.gov\.in$/.test(host) ? "UKPSC" : /sssc\.uk\.gov\.in$|s3waas\.gov\.in$|ukssscrecruitment\.in$/.test(host) ? "UKSSSC" : /indianrailways\.gov\.in$|rrbcdg\.gov\.in$/.test(host) ? "RRB" : /ssc\.gov\.in$/.test(host) ? "SSC" : source.includes("uksssc") ? "UKSSSC" : "SSC"
  const categoryKey = authority === "HSSC" || authority === "HPSC" ? "haryana" : authority === "UKSSSC" || authority === "UKPSC" ? "uttarakhand" : authority === "RRB" ? "railway" : "ssc"
  const region = categoryKey === "haryana" ? "Haryana" : categoryKey === "uttarakhand" ? "Uttarakhand" : categoryKey === "railway" ? "Railway" : "SSC"
  const approved = sourceUrl ? reviewedSummary(item.description, item.tags) : null
  const editorDetails = approved ? parseReviewedNoticeDetails(item.description) : null
  const curated = sourceUrl ? reviewedNotices[sourceUrl] : undefined
  const details = editorDetails ?? curated?.details ?? null
  return {
    id: item.id, title: item.title, slug: item.slug, description: null, category: item.category,
    createdAt: item.created_at, sourceUrl,
    editorialSummary: details?.summary ?? (approved && !/<h[23]\b/i.test(item.description ?? "") ? approved : null),
    details, reviewedOn: editorDetails ? null : curated?.reviewedOn ?? null,
    referenceUrl: curated?.referenceUrl ?? null,
    authority, categoryKey, region,
  }
}

export async function getExamAlerts(limit = 20): Promise<ExamAlert[]> {
  try {
    const db = createAdminClient()
    // Scan bounded batches so invalid links do not displace valid notices.
    const alerts: ExamAlert[] = []
    for (let offset = 0; offset < 1000 && alerts.length < limit; offset += 100) {
      const { data, error } = await db.from("blogs").select(columns)
        .eq("status", "publish").eq("category", "Exam Alert")
        .order("created_at", { ascending: false }).order("id", { ascending: false }).range(offset, offset + 99)
      if (error) throw error
      for (const row of data ?? []) {
        const alert = mapAlert(row)
        if (alert) alerts.push(alert)
      }
      if (!data || data.length < 100) break
    }
    return alerts.slice(0, limit)
  } catch (error) {
    console.error("[exam-alerts] Could not load notices", error)
    return []
  }
}

// Fetch directly by slug; old articles are not limited to the latest listing.
export const getExamAlert = cache(async (slug: string): Promise<ExamAlert | null> => {
  if (!slug || slug.length > 500 || !process.env.NEXT_PUBLIC_SUPABASE_URL) return null
  const db = createAdminClient()
  const { data, error } = await db.from("blogs").select(columns)
    .eq("status", "publish").eq("category", "Exam Alert").eq("slug", slug).maybeSingle()
  if (error) throw error
  return data ? mapAlert(data) : null
})
