const assert = require("node:assert/strict")
const { detailFields, parseNoticeDetails, noticeTemplate, examAlertPath } = require("../lib/exam-alert-details.ts")
const { officialNoticeUrl } = require("../lib/exam-alert-editorial.ts")
const { reviewedNotices } = require("../lib/exam-alert-reviewed-notices.ts")
assert.equal(parseNoticeDetails(noticeTemplate), null)
assert.equal(parseNoticeDetails("<h2>Summary</h2><p>One section</p>"), null)
const sample = detailFields.map(([, label]) => `<h2>${label}</h2><p>Verified detail &amp; source</p>`).join("")
const parsed = parseNoticeDetails(sample)
assert(parsed && Object.values(parsed).every(x => x === "Verified detail & source"))
assert.equal(parseNoticeDetails(sample + "<h2>Summary</h2><p>Duplicate</p>"), null)
assert.equal(examAlertPath("test-notice"), "/exam-alerts/test-notice")
assert.equal(examAlertPath("a/b"), "/exam-alerts/a%2Fb")
assert.equal(officialNoticeUrl("https://cdnbbsr.s3waas.gov.in/unknown/uploads/file.pdf"), null)
assert.equal(officialNoticeUrl("https://admitcard.ukssscrecruitment.in/other"), null)
for (const url of [
  "https://admitcard.ukssscrecruitment.in/Home/AdmitCard/index/74-14",
  "https://admitcard2.ukssscrecruitment.in/Home/AdmitCard/index/82",
  "https://ukssscrecruitment.in/UKSSSC_PAGES/Instructions.aspx",
]) assert.equal(officialNoticeUrl(url), url)
assert.equal(officialNoticeUrl("https://admitcard2.ukssscrecruitment.in.evil.example/Home/AdmitCard/index/82"), null)
assert.equal(officialNoticeUrl("https://admitcard.ukssscrecruitment.in/Home/AdmitCard/index/74-fake"), null)
assert.equal(officialNoticeUrl("https://objection.ssscuk.com/"), null)
assert.equal(Object.keys(reviewedNotices).length, 6)
for (const [url, item] of Object.entries(reviewedNotices)) {
  assert.equal(officialNoticeUrl(url), url)
  if (item.referenceUrl) assert(officialNoticeUrl(item.referenceUrl))
  for (const [key] of detailFields) assert(item.details[key], url + " " + key)
}
console.log("PASS: structured details, placeholder rejection, safe source links and six reviewed notices")
