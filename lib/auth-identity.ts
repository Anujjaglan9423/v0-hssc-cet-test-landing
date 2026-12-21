/** Shared server-side input normalization; rejects header injection and whitespace. */
export function normalizeEmail(email: unknown): string | null {
  if (typeof email !== "string" || /[\r\n]/.test(email)) return null
  const value = email.trim().toLowerCase()
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null
}
