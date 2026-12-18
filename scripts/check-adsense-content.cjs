const assert = require("node:assert/strict")
const { guestPractice } = require("../lib/guest-practice.ts")
const { officialNoticeUrl, reviewedSummary, REVIEW_TAG } = require("../lib/exam-alert-editorial.ts")
const { isAdEligiblePath } = require("../lib/ad-policy.ts")

assert.deepEqual(Object.keys(guestPractice).sort(), ["bank", "haryana", "railway", "ssc", "uttarakhand"])
const prompts = new Set()
for (const { questions } of Object.values(guestPractice)) {
  assert.equal(questions.length, 10)
  for (const q of questions) {
    assert(q.prompt && q.topic && q.explanation)
    assert.equal(q.options.length, 4)
    assert.equal(new Set(q.options).size, 4)
    assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4)
    assert(!prompts.has(q.prompt), q.prompt)
    prompts.add(q.prompt)
  }
}
assert.equal(prompts.size, 50)
assert.equal(officialNoticeUrl("https://www.rrbcdg.gov.in/notice.pdf"), "https://www.rrbcdg.gov.in/notice.pdf")
for (const url of ["https://ssc.gov.in.example.com/notice", "https://example.com/?ssc.gov.in", "javascript:alert(1)", "https://ssc.gov.in@example.com", "http://ssc.gov.in"]) assert.equal(officialNoticeUrl(url), null)
assert.equal(reviewedSummary("Valid content", []), null)
assert.equal(reviewedSummary("<p>Draft imported from a source link.</p>", [REVIEW_TAG]), null)
assert.equal(reviewedSummary("<p>Verify the exact advertisement before applying.</p>", [REVIEW_TAG]), "Verify the exact advertisement before applying.")
for (const path of ["/mock-test/haryana", "/mock-test-attempt/id", "/exam-alerts", "/signup", "/student", "/admin"]) assert.equal(isAdEligiblePath(path), false)
console.log("PASS: 50 distinct guest questions, source URL validation, editorial review and ad route exclusions")
