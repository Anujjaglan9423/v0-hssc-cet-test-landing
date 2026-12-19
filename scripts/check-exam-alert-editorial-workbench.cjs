// Offline classification checks; no credentials, model calls or database access.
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
const { editorialState } = require("../lib/exam-alert-editorial-workbench.ts")
const { detailFields, noticeTemplate } = require("../lib/exam-alert-details.ts")
const { reviewedNotices } = require("../lib/exam-alert-reviewed-notices.ts")
const row = { title: "Recruitment notice", status: "publish", category: "Exam Alert",
  description: null, tags: [], featured_image_url: "https://hssc.gov.in/file/recruitment.pdf" }
assert.equal(editorialState(row), "pdf")
assert.equal(editorialState({...row, status: "draft"}), "not-applicable")
assert.equal(editorialState({...row, category: "Study Tips"}), "not-applicable")
assert.equal(editorialState({...row, featured_image_url: "https://hssc.gov.in.evil.test/file/notice.pdf"}), "manual")
assert.equal(editorialState({...row, featured_image_url: "https://hssc.gov.in/"}), "manual")
for (const title of ["Merit List", "Result", "document verification", "चयन सूची", "Candidate list", "recommendation", "Recommadation List", "औपबंधिक श्रेष्ठता सूची", "अभिलेख सन्निरीक्षा की तिथि", "चयन संस्तुति हेतु क्लिक करें", "अभ्यर्थन निरस्तीकरण", "Declaration of First Round of Tentative Allocation", "Candidates’ Response Sheet(s)"]) {
  assert.equal(editorialState({...row, title}), "manual")
}
assert.equal(editorialState({...row, title: "Notice", featured_image_url: "https://ssc.gov.in/api/attachment/result-writeup.pdf"}), "manual")
assert.equal(editorialState({...row, title: "Corrigendum to the Notice of Grade C Stenographers", featured_image_url: "https://ssc.gov.in/api/attachment/Corrigendum_English_04122026.pdf"}), "pdf")
const tags = ["Editorially reviewed"]
assert.equal(editorialState({...row, tags, description: noticeTemplate}), "manual")
const description = detailFields.map(([,label]) => "<h2>" + label + "</h2><p>Verified fixture text</p>").join("")
assert.equal(editorialState({...row, tags, description}), "reviewed")
assert.equal(editorialState({...row, featured_image_url: Object.keys(reviewedNotices)[0]}), "reviewed")
console.log("PASS: editorial queue classification and exclusion of unsafe, reviewed and personal-record notices")
