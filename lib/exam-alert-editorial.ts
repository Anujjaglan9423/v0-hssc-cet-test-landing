// Exact domains only (including their subdomains). A string containing a
// government hostname is not proof that the link actually points there.
const officialHosts = ["ssc.gov.in", "hssc.gov.in", "hpsc.gov.in", "sssc.uk.gov.in", "psc.uk.gov.in", "indianrailways.gov.in", "rrbcdg.gov.in"]

export function officialNoticeUrl(value: string | null | undefined): string | null {
  try {
    const url = new URL(value ?? "")
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null
    const host = url.hostname.toLowerCase()
    if (host === "cdnbbsr.s3waas.gov.in" && /^\/s34ffd0e19d2069412274bd3025b0e176c\/uploads\//.test(url.pathname)) return url.href
    if (["admitcard.ukssscrecruitment.in", "admitcard2.ukssscrecruitment.in"].includes(host) && /^\/Home\/AdmitCard\/index\/\d+(?:-\d+)?\/?$/i.test(url.pathname)) return url.href
    if (host === "ukssscrecruitment.in" && /^\/UKSSSC_PAGES\/Instructions\.aspx$/i.test(url.pathname)) return url.href
    return officialHosts.some(domain => host === domain || host.endsWith("." + domain)) ? url.href : null
  } catch { return null }
}

export const REVIEW_TAG = "Editorially reviewed"

export function reviewedSummary(description: string | null, tags: unknown): string | null {
  if (!Array.isArray(tags) || !tags.includes(REVIEW_TAG)) return null
  const text = description?.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim()
  if (!text || /this update was discovered|official update discovered|draft imported from a source link/i.test(text)) return null
  return text
}
