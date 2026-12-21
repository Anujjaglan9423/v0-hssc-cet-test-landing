import "server-only"
import { S3Client } from "@aws-sdk/client-s3"

export function getR2Config() {
  const accountId = process.env.CF_R2_ACCOUNT_ID
  const accessKeyId = process.env.CF_R2_ACCESS_KEY_ID
  const secretAccessKey = process.env.CF_R2_SECRET_ACCESS_KEY
  const bucket = process.env.CF_R2_BUCKET_NAME

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) {
    throw new Error("Cloudflare R2 is not configured. Add the R2 account, bucket, and S3 credentials in project variables.")
  }

  return { bucket, client: new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    forcePathStyle: true,
    // Presigned browser PUT has no body at signing time; do not sign the
    // default checksum of an empty request. R2 still validates signed headers.
    requestChecksumCalculation: "WHEN_REQUIRED",
    credentials: { accessKeyId, secretAccessKey },
  }) }
}
