// No model calls, credentials, or production data. Resolve TypeScript imports
// in Node's native type-stripping test runner.
const assert = require("node:assert/strict")
const { registerHooks } = require("node:module")
const { existsSync } = require("node:fs")
const { fileURLToPath } = require("node:url")
registerHooks({ resolve(specifier, context, next) {
  if (specifier.startsWith("./") && context.parentURL?.startsWith("file:") && !specifier.endsWith(".ts")) {
    const candidate = new URL(specifier + ".ts", context.parentURL)
    if (existsSync(fileURLToPath(candidate))) return next(candidate.href, context)
  }
  return next(specifier, context)
}})
const { fetchNoticePdf, serializeExtractedNotice, parseExtractedDraftText, MAX_NOTICE_PDF_BYTES, readEditorialPdfUpload } = require("../lib/exam-alert-extraction.ts")
const { parseNoticeDetails, noticeRows, noticeTemplate } = require("../lib/exam-alert-details.ts")
const { initialExtractionTag, EXTRACTION_PENDING, EXTRACTION_MANUAL, removeExtractionReviewNotes, MAX_EDITORIAL_UPLOAD_BYTES } = require("../lib/exam-alert-extraction-status.ts")
const { processNoticeExtractionQueue, EXTRACTION_BATCH_SIZE } = require("../lib/exam-alert-extraction-queue.ts")
const { reviewedSummary } = require("../lib/exam-alert-editorial.ts")

async function main() {
  const official = "https://hssc.gov.in/file/test/notice"
  const pdf = Buffer.from("%PDF-1.7\nfixture")
  assert.deepEqual(Buffer.from(await readEditorialPdfUpload(new Blob([pdf], { type: "application/pdf" }))), pdf)
  await assert.rejects(readEditorialPdfUpload(new Blob(["fake"], { type: "application/pdf" })), /not a valid PDF/)
  await assert.rejects(readEditorialPdfUpload(new Blob([pdf], { type: "text/html" })), /Choose a PDF/)
  await assert.rejects(readEditorialPdfUpload(new Blob([])), /at most 3 MB/)
  await assert.rejects(readEditorialPdfUpload(new Blob([new Uint8Array(MAX_EDITORIAL_UPLOAD_BYTES + 1)])), /at most 3 MB/)
  console.log("PASS: temporary official PDF upload size, MIME and signature checks")

  assert.equal(initialExtractionTag(official), EXTRACTION_PENDING)
  assert.equal(initialExtractionTag("https://sssc.uk.gov.in/"), EXTRACTION_MANUAL)
  assert.deepEqual(await fetchNoticePdf(official, async () => new Response(pdf, { headers: { "content-type": "application/pdf" } })), pdf)
  let calls = 0
  await assert.rejects(fetchNoticePdf(official, async () => {
    calls++
    return new Response(null, { status: 302, headers: { location: "https://evil.example/private" } })
  }), /redirect/i)
  assert.equal(calls, 1, "must not follow off-allowlist redirect")
  await assert.rejects(fetchNoticePdf("https://evil.example/test.pdf", async () => { throw Error("must not fetch") }), /unsupported/i)
  await assert.rejects(fetchNoticePdf(official, async () => new Response("<html>Login</html>", {headers: {"content-type":"text/html"}})), /not a supported PDF/i)
  await assert.rejects(fetchNoticePdf(official, async () => new Response("not pdf")), /did not return a PDF/i)
  await assert.rejects(fetchNoticePdf(official, async () => new Response(pdf, { headers: { "content-length": String(MAX_NOTICE_PDF_BYTES + 1) }})), /5 MB/)
  await assert.rejects(fetchNoticePdf(official, async () => new Response(new Uint8Array(MAX_NOTICE_PDF_BYTES + 1))), /5 MB/)

  const modelOutput = { readable: true, fields: [
    { key: "summary", value: "Recruitment of 44 guards <script>alert(1)</script>", pages: [1] },
    { key: "notificationDate", value: "16 December 2026", pages: [1] },
    { key: "vacancyDetails", value: "Total | 44\nUR | 21", pages: [2] },
    { key: "importantLinks", value: "Official | https://hssc.gov.in/application\nUnsafe | https://evil.example/link", pages: [3] },
  ] }
  const html = serializeExtractedNotice(modelOutput)
  assert.equal(parseExtractedDraftText(JSON.stringify(modelOutput)), html)
  assert.equal(parseExtractedDraftText("```json\n" + JSON.stringify(modelOutput) + "\n```"), html)
  assert.throws(() => parseExtractedDraftText("Commentary: " + JSON.stringify(modelOutput)), /not valid JSON/)
  assert.throws(() => parseExtractedDraftText(JSON.stringify({readable:true,fields:[{key:"summary",value:"Unsupported",pages:[0]}]})), /required fields/)
  const parsed = parseNoticeDetails(html)
  assert(parsed)
  assert(!html.includes("<script>"))
  assert(!html.includes("evil.example"))
  assert.deepEqual(noticeRows(parsed.vacancyDetails), [["Total","44"],["UR","21"]])
  assert.equal(parsed.eligibility, "Not stated in this notice. Confirm against the original advertisement before publishing.")
  assert.equal(parsed.applicationFee, undefined, "no invented fee")
  assert(html.includes("Vacancy details: PDF page(s) 2"))
  assert.equal(reviewedSummary(html, [EXTRACTION_PENDING]), null)
  assert(!removeExtractionReviewNotes(html).includes("PDF source references"))
  assert(parseNoticeDetails(removeExtractionReviewNotes(html)))
  assert.throws(() => serializeExtractedNotice({readable:false,fields:[]}), /cannot be read/)
  assert.throws(() => serializeExtractedNotice({readable:true,fields:[]}), /Too little/)
  assert.throws(() => serializeExtractedNotice({...modelOutput, fields:[...modelOutput.fields, modelOutput.fields[0]]}), /Duplicate/)
  assert.throws(() => serializeExtractedNotice({...modelOutput,fields:[{...modelOutput.fields[0],pages:[0]}]}))
  assert.equal(parseNoticeDetails(noticeTemplate), null)
  // Mock the DB chain including concurrent edit detection, no production calls.
  const rows = ["good", "failed", "race", "list"].map(id => ({
    id, title: id === "list" ? "Candidate merit list" : "Recruitment notice " + id,
    featured_image_url: "https://hssc.gov.in/file/" + id,
    description: noticeTemplate, tags: [EXTRACTION_PENDING], updated_at: "2026-12-18T00:00:00Z",
  }))
  const writes = []
  const fakeDb = { from(table) {
    assert.equal(table, "blogs")
    let payload, predicates = {}, contains
    const query = {
      select() { return query },
      eq(key, value) { predicates[key] = value; return query },
      is(key,value) { predicates[key] = value; return query },
      contains(key, value) { contains = [key, value]; return query },
      order() { return query },
      limit(limit) {
        assert.equal(limit, EXTRACTION_BATCH_SIZE)
        assert.equal(predicates.status, "draft")
        assert.equal(predicates.description, noticeTemplate)
        assert.deepEqual(contains, ["tags", [EXTRACTION_PENDING]])
        return Promise.resolve({ data: rows, error: null })
      },
      update(value) { payload = value; return query },
      maybeSingle() {
        assert.equal(predicates.status, "draft")
        assert.equal(predicates.description, noticeTemplate)
        assert.equal(predicates.updated_at, rows[0].updated_at)
        assert(!("status" in payload))
        assert(!payload.tags.includes("Editorially reviewed"))
        writes.push({ id: predicates.id, ...payload })
        return Promise.resolve({ data: predicates.id === "race" ? null : {id:predicates.id}, error: null })
      }
    }
    return query
  }}
  let modelCalls = 0
  const queue = await processNoticeExtractionQueue(fakeDb, async url => {
    modelCalls++
    if (url.endsWith("failed")) throw Error("gateway unavailable")
    return html
  })
  assert.equal(modelCalls, 3, "candidate-level list never sent to AI")
  assert.equal(queue.ready, 1)
  assert.equal(queue.manual, 2)
  assert.equal(queue.results.find(r => r.id === "race").status, "skipped")
  assert.equal(writes.find(r => r.id === "failed").description, noticeTemplate)
  assert(writes.find(r => r.id === "failed").tags.includes(EXTRACTION_MANUAL))
  console.log("PASS: queue batch cap, manual fallback, concurrent edit protection and no auto-publication")
  console.log("PASS: PDF signature, size and URL validation; escaped structured extraction; page references, missing-field handling and no automatic review")
}
main().catch(error => { console.error(error); process.exitCode = 1 })
