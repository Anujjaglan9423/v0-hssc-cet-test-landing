/**
 * Conservative ad eligibility filter; keep private, test and utility pages free
 * from ad units. This is not a substitute for the AdSense dashboard page exclusions.
 */
const blockedPrefixes = [
  "/admin", "/api", "/student", "/auth", "/login", "/signup",
  "/mock-test-attempt", "/mock-test-results", "/take-test",
  "/profile", "/dashboard", "/settings", "/forgot-password",
  "/reset-password", "/verify", "/notifications",
  "/demo", "/contact", "/careers", "/community", "/privacy-policy",
  "/terms-of-service", "/refund-policy", "/editorial-policy",
  "/mock-test", "/previous-year-papers", "/haryana-previous-year-papers",
]

export function isAdEligiblePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  const path = pathname.split("?")[0].replace(/\/$/, "") || "/"
  if (blockedPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) return false
  // Catalog and download screens are intentionally excluded, including descendants.
  return true
}

/** Production-only flag supplied by server components; never send test ad requests in previews. */
export function isProductionAdEnvironment(): boolean {
  return process.env.VERCEL_ENV === "production"
}
