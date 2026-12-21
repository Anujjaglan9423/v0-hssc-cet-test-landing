import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto"

// OWASP scrypt alternative profile: N=2^15, r=8, p=3 (32 MiB memory).
const params = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }
const prefix = "scrypt-v1"
export const validPasswordInput = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0 && Buffer.byteLength(value, "utf8") <= 1024

function derive(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password, salt, 64, params, (error, result) => error ? reject(error) : resolve(result)),
  )
}

export async function hashPassword(password: string): Promise<string> {
  if (!validPasswordInput(password)) throw new Error("Invalid password")
  const salt = randomBytes(16)
  return [prefix, salt.toString("hex"), (await derive(password, salt)).toString("hex")].join("$")
}

export function isPasswordHash(value: unknown): boolean {
  return typeof value === "string" && /^scrypt-v1\$[0-9a-f]{32}\$[0-9a-f]{128}$/.test(value)
}

export async function verifyPassword(password: string, stored: unknown, allowLegacy = false): Promise<boolean> {
  if (!validPasswordInput(password) || typeof stored !== "string") return false
  if (isPasswordHash(stored)) {
    const [, salt, digest] = stored.split("$")
    return timingSafeEqual(await derive(password, Buffer.from(salt, "hex")), Buffer.from(digest, "hex"))
  }
  // Compatibility only for existing student accounts until the migration is complete.
  // A malformed versioned hash must never be accepted as a literal password.
  if (!allowLegacy || stored.startsWith(prefix + "$") || !validPasswordInput(stored)) return false
  const a = createHash("sha256").update(password).digest()
  const b = createHash("sha256").update(stored).digest()
  return timingSafeEqual(a, b)
}

export function generateSessionToken(): string {
  return "v2." + randomBytes(32).toString("base64url")
}

export function sessionTokenDigest(token: unknown): string | null {
  if (typeof token !== "string" || !/^v2\.[A-Za-z0-9_-]{43}$/.test(token)) return null
  return "sha256:" + createHash("sha256").update(token).digest("hex")
}

export function generatePasswordResetCode(): string {
  return "r1." + randomBytes(32).toString("base64url")
}

export function passwordResetDigest(code: unknown): string | null {
  if (typeof code !== "string" || !/^r1\.[A-Za-z0-9_-]{43}$/.test(code)) return null
  return "sha256:" + createHash("sha256").update(code).digest("hex")
}
