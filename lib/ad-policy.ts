/**
 * Default-deny advertising policy. Only reviewed routes with an intentional
 * manual placement are eligible. Expand this list after a page-level review.
 * Auto ads must remain disabled in the AdSense dashboard.
 */
const reviewedManualAdPaths = new Set(["/"])

export function isAdEligiblePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  const path = pathname.split("?")[0].replace(/\/$/, "") || "/"
  return reviewedManualAdPaths.has(path)
}

/**
 * Keep serving disabled until the operator has configured and verified the
 * required consent solution and disabled Auto ads. This flag is not consent
 * itself and does not replace a certified CMP or its runtime consent signals.
 */
export function isAdServingEnabled(): boolean {
  return process.env.NODE_ENV === "production"
    && process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
    && process.env.NEXT_PUBLIC_ADSENSE_READY === "true"
}
