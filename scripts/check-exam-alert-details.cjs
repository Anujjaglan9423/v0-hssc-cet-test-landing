const assert = require("node:assert/strict")
const { detailFields, parseNoticeDetails, parseReviewedNoticeDetails, noticeTemplate, examAlertPath, noticeRows } = require("../lib/exam-alert-details.ts")
const { officialNoticeUrl } = require("../lib/exam-alert-editorial.ts")
const { reviewedNotices } = require("../lib/exam-alert-reviewed-notices.ts")
assert.equal(parseNoticeDetails(noticeTemplate), null)
assert.equal(parseNoticeDetails("<h2>Summary</h2><p>One section</p>"), null)
const sample = detailFields.map(([, label]) => `<h2>${label}</h2><p>Verified detail &amp; source</p>`).join("")
const valid = detailFields.map(([key, label]) => `<h2>${label}</h2><p>${key}: specific verified fact</p>`).join("")
assert(parseReviewedNoticeDetails(valid))
assert.equal(parseReviewedNoticeDetails(sample), null, "repeated filler cannot be approved")
const draftPlaceholder = "Not stated in this notice. Confirm against the original advertisement before publishing."
for (const [key] of detailFields) {
  const draft = valid.replace(key + ": specific verified fact", draftPlaceholder)
  assert(parseNoticeDetails(draft), "draft remains editable")
  assert.equal(parseReviewedNoticeDetails(draft), null, "placeholder blocks indexing: " + key)
}
assert.equal(parseReviewedNoticeDetails(valid.replace("eligibility: specific verified fact", "TBD")), null)
assert(parseReviewedNoticeDetails(valid.replace("applicationProcess: specific verified fact", "This Forest Ranger result does not invite new applications.")))
const parsed = parseNoticeDetails(sample)
assert(parsed && Object.values(parsed).every(x => x === "Verified detail & source"))
assert.equal(parseNoticeDetails(sample + "<h2>Summary</h2><p>Duplicate</p>"), null)
assert.equal(parseNoticeDetails(sample + "<h2>Application fee</h2><p>Enter verified information</p>").applicationFee, undefined)
const rich = parseNoticeDetails(sample + "<h2>Application fee</h2><p>UR | ₹25</p><p>SC | ₹0</p>")
assert.deepEqual(noticeRows(rich.applicationFee), [["UR", "₹25"], ["SC", "₹0"]])
assert.equal(noticeRows("An ordinary paragraph."), null)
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
assert.equal(Object.keys(reviewedNotices).length, 35)
for (const [url, item] of Object.entries(reviewedNotices)) {
  assert.equal(officialNoticeUrl(url), url)
  if (item.referenceUrl) assert(officialNoticeUrl(item.referenceUrl))
  for (const [key] of detailFields) assert(item.details[key], url + " " + key)
}
const forest = Object.entries(reviewedNotices).find(([url]) => url.endsWith("20261204656404950.pdf"))[1].details
assert.match(forest.ageLimit, /18–28/)
assert.match(forest.importantDates, /30 December 2026/)
const accountant = Object.entries(reviewedNotices).find(([url]) => url.endsWith("20261203979874631.pdf"))[1].details
assert.match(accountant.examinationDetails, /17 January 2027/)
const graduate = Object.entries(reviewedNotices).find(([url]) => url.endsWith("202612011736894850.pdf"))[1].details
assert.match(graduate.importantDates, /31 December 2026/)
assert.match(graduate.vacancyDetails, /92/)
const court = Object.entries(reviewedNotices).find(([url]) => url.endsWith("202612111233926644.pdf"))[1].details
assert.match(court.examinationDetails, /13 December 2026/)
const group25 = reviewedNotices["https://hssc.gov.in/file/ac1f23cd-9fda-137e-81a1-6827b6770011/result"].details
assert.match(group25.notificationDate, /23 October 2026/)
assert.match(group25.selectionProcess, /69\.225/)
const ranger = reviewedNotices["https://hssc.gov.in/file/ac1f23cd-9fda-137e-81a1-64139825000e/result"].details
assert.match(ranger.notificationDate, /22 October 2026/)
assert.match(ranger.selectionProcess, /61\.425/)
assert.match(ranger.selectionProcess, /No candidate allocated/)
for (const item of Object.values(reviewedNotices)) {
  const html = detailFields.map(([key, label]) => `<h2>${label}</h2><p>${item.details[key]}</p>`).join("")
  assert(parseReviewedNoticeDetails(html), item.details.summary)
}
console.log("PASS: structured details, placeholder rejection, safe source links and 35 reviewed notices")

// All 16 reviewed official sources map exactly; MTS includes superseding vacancy table.
const pendingUrls = [
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612171372033686.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612112040994247.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261204964131684.pdf",
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_03122026.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261203115518962.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/2026120343779260.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/2026120332585193.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261130943692816.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612011682249489.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611301784057487.pdf",
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/vacancy_27112026.pdf",
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_for_re-exam_SICPO_2026_27112026.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611261020877379.pdf",
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Important%20notice%20GD%20Constable%202026_25112026.pdf",
  "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611251036354999.pdf",
  "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_23112026.pdf"
]
assert.equal(pendingUrls.filter(url => reviewedNotices[url]).length, 16)
assert.match(reviewedNotices[pendingUrls[10]].details.vacancyDetails, /8,583/)
assert.match(reviewedNotices[pendingUrls[10]].referenceUrl, /14\.12\.2026\.pdf/)
assert.match(reviewedNotices[pendingUrls[2]].details.vacancyDetails, /SC 1, UR 0/)
assert.match(reviewedNotices[pendingUrls[9]].details.importantDates, /7 January 2027/)
assert.match(reviewedNotices[pendingUrls[14]].details.vacancyDetails, /200/)
assert.equal(reviewedNotices[pendingUrls[0]].referenceUrl, pendingUrls[1])
assert.equal(reviewedNotices[pendingUrls[1]].referenceUrl, pendingUrls[0])
console.log("PASS: 16 source matches; revised MTS totals verified")
