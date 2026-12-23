// Run after next build. Uses an isolated local PostgREST fixture, never production data.
const assert = require("node:assert/strict")
const { spawn } = require("node:child_process")
const { createServer } = require("node:http")
const { createHash } = require("node:crypto")
const fixtureTokens = { admin: "v2." + "a".repeat(43), student: "v2." + "b".repeat(43) }
const testDigest = role => "eq.sha256:" + createHash("sha256").update(fixtureTokens[role]).digest("hex")
let databaseWrites = 0
const { setTimeout: delay } = require("node:timers/promises")

const source = "https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-7997e56a002c/publicNotice"
const baseRow = { id: "test", title: "HSSC: Forest Guard PMT", slug: "fixture-forest-guard", description: "Generic source listing", category: "Exam Alert", created_at: "2026-12-15T10:00:00Z", featured_image_url: source, tags: [], status: "publish" }
const ukPdf = "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612161817547785.pdf"
const ukRow = { ...baseRow, title: "UKSSSC: सचिवालय रक्षक", slug: "fixture-uksssc", id: "uk", featured_image_url: ukPdf, tags: ["UKSSSC"] }
const richDescription = [
  ["Summary", "An independently reviewed test fixture"],
  ["Official notification date", "15 December 2026"],
  ["Advertisement number", "Fixture/2026"],
  ["Important dates", "Application opens | 20 December 2026"],
  ["Eligibility", "See the official educational requirements"],
  ["Application process", "Submit on the official portal"],
  ["Examination details", "Check the original advertisement"],
  ["What candidates should do next", "Check your eligibility"],
  ["Application fee", "UR | ₹25"],
  ["Age limit", "Minimum | 18 years"],
  ["Selection process", "Written examination"],
  ["Additional official links", "Official application | https://hssc.gov.in/application</p><p>Untrusted portal | https://example.com/unsafe"],
].map(([heading, value]) => '<h2>' + heading + '</h2><p>' + value + '</p>').join("")
const verificationRows = [{"id":"verification-0","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-12-202612171372033686-pdf-07e5602a","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612171372033686.pdf","title":"UKSSSC: पदनाम-कनिष्ठ कैमरामैन/प्रोजक्शनिस्ट/शोध अधिकारी/फोटोग्राफर/कलाकार/मानचित्रकार/विधि सहायक/लाइनमैन/मनोवैज्ञानिक/प्रशिक्षक/पर्यटक अधिकारी के अभिलेख सन्निरीक्षा की तिथि हेतु क्लिक करें"},{"id":"verification-1","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-12-202612112040994247-pdf-d6948508","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612112040994247.pdf","title":"UKSSSC: पदनाम-कनिष्ठ कैमरामैन/प्रोजक्शनिस्ट/शोध अधिकारी/फोटोग्राफर/कलाकार/मानचित्रकार/विधि सहायक/लाइनमैन/मनोवैज्ञानिक/प्रशिक्षक/पर्यटक अधिकारी के अभिलेख सन्निरीक्षा औपबंधिक श्रेष्ठता सूची हेतु क्लिक करें"},{"id":"verification-2","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-12-20261204964131684-pdf-200c0e35","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261204964131684.pdf","title":"UKSSSC: उत्तराखण्ड के विभिन्न विभागों के पदनाम-वैयत्तिक सहायक(Advt-81)से सम्बंधित संशोधन हेतु क्लिक करें"},{"id":"verification-3","slug":"ssc-https-ssc-gov-in-api-attachment-uploads-masterdata-noticeboards-notice-03122026-pdf-d74c0fd2","featured_image_url":"https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_03122026.pdf","title":"SSC: Important Notice - Scheduling of CAG - SAS/RA/I/CPD-I, II and III Examination-2 of 2026"},{"id":"verification-4","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-12-20261203115518962-pdf-70426752","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/20261203115518962.pdf","title":"UKSSSC: पदनाम-कंप्यूटर प्रोग्रामर(Advt-74)की चयन संस्तुति(Recommadation List) की सूची हेतु क्लिक करें"},{"id":"verification-5","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-12-2026120343779260-pdf-5974a305","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/2026120343779260.pdf","title":"UKSSSC: पदनाम-साहसिक खेल अधिकारी (Advt-74)की चयन संस्तुति(Recommadation List) की सूची हेतु क्लिक करें"},{"id":"verification-6","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-12-2026120332585193-pdf-744a97d0","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/2026120332585193.pdf","title":"UKSSSC: पदनाम-वाहन चालक(DRIVER)/प्रवर्तन चालक)Advt-75) की अभ्यर्थन निरस्तीकरण की सूची हेतु क्लिक करें"},{"id":"verification-7","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-11-20261130943692816-pdf-5fb539a6","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261130943692816.pdf","title":"UKSSSC: पदनाम-वैयत्तिक सहायक,आशुलिपिक की चयन संस्तुति हेतु क्लिक करें(3rd List)(Advt 61/UKSSSC/2024)"},{"id":"verification-8","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-12-202612011682249489-pdf-78264db1","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/12/202612011682249489.pdf","title":"UKSSSC: संवाद(पदनाम-स्केलर के शारीरिक माप जोख एवं दक्षता परीक्षा से सम्बंधित)"},{"id":"verification-9","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-11-202611301784057487-pdf-32ae1a1f","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611301784057487.pdf","title":"UKSSSC: उत्तराखण्ड के विभिन्न विभागों के पदनाम-प्रारूपकार/सर्वेयर/मानचित्रकार व अन्य के रिक्त पदों के विज्ञापन हेतु क्लिक करें"},{"id":"verification-10","slug":"ssc-https-ssc-gov-in-api-attachment-uploads-masterdata-noticeboards-vacancy-27112026-pdf-93f8d4e8","featured_image_url":"https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/vacancy_27112026.pdf","title":"SSC: Final Vacancy for Multi-Tasking(Non-Technical) and Havaldar (CBIC and CBN) Examination 2025"},{"id":"verification-11","slug":"ssc-https-ssc-gov-in-api-attachment-uploads-masterdata-noticeboards-notice-for-re-exam-sicpo-2026-27112026-pdf-4fa649c3","featured_image_url":"https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_for_re-exam_SICPO_2026_27112026.pdf","title":"SSC: Important Notice-Re-Exam of SI in DP and CAPFs Examination, 2026 (Paper-1)"},{"id":"verification-12","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-11-202611261020877379-pdf-58fca903","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611261020877379.pdf","title":"UKSSSC: पदनाम-वैयत्तिक सहायक,आशुलिपिक की चयन संस्तुति हेतु क्लिक करें(Advt 26/UKSSSC/2020)"},{"id":"verification-13","slug":"ssc-https-ssc-gov-in-api-attachment-uploads-masterdata-noticeboards-important-notice-gd-constable-2026-25112026-pdf-dd231322","featured_image_url":"https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Important notice GD Constable 2026_25112026.pdf","title":"SSC: Important Notice - Change in PET/PST Centre of candidates in Constable (GD) in Central Armed Police Forces (CAPFs) and SSF, and Rifleman (GD) in Assam Rifles Examination, 2026"},{"id":"verification-14","slug":"uksssc-https-cdnbbsr-s3waas-gov-in-s34ffd0e19d2069412274bd3025b0e176c-uploads-2026-11-202611251036354999-pdf-7d688f1a","featured_image_url":"https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611251036354999.pdf","title":"UKSSSC: उत्तराखण्ड के विभिन्न विभागों के अंतर्गत वर्दीधारी उपनिरीक्षक के रिक्त पदों के विज्ञापन हेतु क्लिक करें"},{"id":"verification-15","slug":"ssc-https-ssc-gov-in-api-attachment-uploads-masterdata-noticeboards-notice-23112026-pdf-ec00289d","featured_image_url":"https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_23112026.pdf","title":"SSC: Information regarding the city of examination and Admission"}].map(item => ({ ...baseRow, ...item }))
const rows = [
  { ...baseRow, id: "rich", slug: "fixture-rich", title: "HSSC: Reviewed fixture", featured_image_url: "https://hssc.gov.in/fixture-recruitment", tags: ["Editorially reviewed"], description: richDescription },
  { ...baseRow, id: "placeholder", slug: "fixture-placeholder", title: "HSSC: Incomplete tagged draft", featured_image_url: "https://hssc.gov.in/fixture-placeholder", tags: ["Editorially reviewed"], description: richDescription.replace("See the official educational requirements", "Not stated in this notice. Confirm against the original advertisement before publishing.") },
  { ...baseRow, id: "group25", slug: "fixture-hssc-group25", title: "HSSC: Group 25 final result", featured_image_url: "https://hssc.gov.in/file/ac1f23cd-9fda-137e-81a1-6827b6770011/result" },
  baseRow,
  { ...baseRow, slug: "fixture-pending", id: "pending", title: "HSSC: Pending notice", featured_image_url: "https://hssc.gov.in/notice-test" },
  { ...baseRow, slug: "fixture-draft", id: "draft", title: "HSSC: Draft", status: "draft" },
  ...Array.from({ length: 110 }, (_, i) => ({ ...baseRow, id: "ssc-" + i, slug: "ssc-" + i, title: "SSC: Other notice " + i, featured_image_url: "https://ssc.gov.in/notice-" + i })),
  ukRow,
  { ...ukRow, id: "uk-portal", slug: "fixture-uk-portal", title: "UKSSSC: Admit card", featured_image_url: "https://admitcard2.ukssscrecruitment.in/Home/AdmitCard/index/82" },
  { ...ukRow, id: "uk-old", slug: "fixture-uk-old", title: "UKSSSC: Archived objection", featured_image_url: "https://objection.ssscuk.com/" },
]
rows.push(...verificationRows)
const mock = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost")
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) databaseWrites++
  let result = url.pathname.endsWith("/blogs") ? rows : []
  // Fake role-bearing sessions, independent of the production database.
  if (url.pathname.endsWith("/sessions")) {
    const token = url.searchParams.get("token")
    const role = token === testDigest("admin") ? "admin" : token === testDigest("student") ? "student" : null
    result = role ? [{ expires_at: "2099-01-01T00:00:00Z", user: {
      id: "fixture-" + role, email: role + "@example.test", full_name: "Fixture " + role,
      role, avatar_url: null, phone: null, plan: "free", created_at: "2026-12-01T00:00:00Z"
    } }] : []
  }
  if (url.searchParams.get("status") === "eq.publish") result = result.filter(r => r.status === "publish")
  const slug = url.searchParams.get("slug")
  if (slug?.startsWith("eq.")) result = result.filter(r => r.slug === slug.slice(3))
  const offset = Number(url.searchParams.get("offset") ?? 0)
  const limit = Number(url.searchParams.get("limit") ?? result.length)
  result = result.slice(offset, offset + limit)
  const single = (req.headers.accept ?? "").includes("object+json")
  res.setHeader("content-type", "application/json")
  res.end(JSON.stringify(single ? result[0] ?? null : result))
})

async function main() {
  await new Promise(resolve => mock.listen(43981, "127.0.0.1", resolve))
  const base = "http://127.0.0.1:43982"
  const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-p", "43982", "-H", "127.0.0.1"], {
    env: { ...process.env, NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:43981", NEXT_PUBLIC_SUPABASE_ANON_KEY: "fixture-key", SUPABASE_SERVICE_ROLE_KEY: "fixture-key", CET_ADMIN_EMAIL: "admin@example.test", NEXT_TELEMETRY_DISABLED: "1" },
    stdio: "ignore",
  })
  try {
    for (let i = 0; i < 40; i++) {
      try { await fetch(base + "/robots.txt"); break } catch { await delay(250) }
    }
    const list = await fetch(base + "/exam-alerts")
    assert.equal(list.status, 200)
    const listHtml = await list.text()
    assert(listHtml.includes('href="/exam-alerts/fixture-forest-guard"'), "list must link to detail")
    assert(!listHtml.includes(`href="${source}"`), "list must not link directly to source file")
    assert(listHtml.includes("Filter notices by recruiting authority"))
    const ukList = await fetch(base + "/exam-alerts?authority=UKSSSC")
    const ukHtml = await ukList.text()
    assert.equal(ukList.status, 200)
    assert(ukHtml.includes('href="/exam-alerts/fixture-uksssc"'), "UKSSSC notice beyond first 100 must appear")
    assert(ukHtml.includes('href="/exam-alerts/fixture-uk-portal"'))
    assert(ukHtml.includes('href="/exam-alerts/fixture-uk-old"'))
    const old = await fetch(base + "/exam-alerts/fixture-uk-old", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(old.status, 200)
    const oldHtml = await old.text()
    assert(oldHtml.includes("original external link has not been independently verified"))
    assert(!oldHtml.includes('href="https://objection.ssscuk.com/"'))
    const full = await fetch(base + "/exam-alerts/fixture-forest-guard", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(full.status, 200)
    const html = await full.text()
    for (const phrase of ["Official notification date", "Advertisement number", "Important dates", "Eligibility", "Application process", "Examination details", "What candidates should do next", "17 December 2026", `href="${source}"`]) assert(html.includes(phrase), phrase)
    const ukDetail = await fetch(base + "/exam-alerts/fixture-uksssc", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(ukDetail.status, 200)
    const ukDetailHtml = await ukDetail.text()
    for (const phrase of ["Short information", "Vacancy details", "Category-wise vacancies", "Revised vacancies", "Unreserved (UR)", "Important links", "Frequently asked questions", 'href="' + ukPdf + '"']) assert(ukDetailHtml.includes(phrase), phrase)
    assert(!ukDetailHtml.includes("Enter verified information"))
    const richDetail = await fetch(base + "/exam-alerts/fixture-rich", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(richDetail.status, 200)
    const richHtml = await richDetail.text()
    for (const phrase of ["Application fee", "₹25", "Age limit", "18 years", "Selection process", 'href="https://hssc.gov.in/application"']) assert(richHtml.includes(phrase), phrase)
    assert(!richHtml.includes('href="https://example.com/unsafe"'))
    const pending = await fetch(base + "/exam-alerts/fixture-pending", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(pending.status, 200)
    const pendingHtml = await pending.text()
    assert(pendingHtml.includes("Full details are pending verification"))
    assert(/<meta name="robots" content="[^"]*noindex/.test(pendingHtml))
    const incomplete = await fetch(base + "/exam-alerts/fixture-placeholder", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(incomplete.status, 200, "incomplete published item stays accessible")
    const incompleteHtml = await incomplete.text()
    assert(incompleteHtml.includes("Full details are pending verification"))
    assert(!incompleteHtml.includes("Confirm against the original advertisement before publishing"))
    assert(/<meta name="robots" content="[^"]*noindex/.test(incompleteHtml))
    assert(incompleteHtml.includes('href="https://cettest.site/exam-alerts/fixture-placeholder"'))
    const result = await fetch(base + "/exam-alerts/fixture-hssc-group25", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(result.status, 200)
    const resultHtml = await result.text()
    assert(resultHtml.includes("23 October 2026"))
    assert(resultHtml.includes("69.225"))
    assert(!/<meta name="robots" content="[^"]*noindex/.test(resultHtml))
    assert(resultHtml.includes('href="https://cettest.site/exam-alerts/fixture-hssc-group25"'))
    const sitemap = await fetch(base + "/sitemap.xml")
    assert.equal(sitemap.status, 200)
    const xml = await sitemap.text()
    assert(xml.includes("<loc>https://cettest.site/exam-alerts</loc>"))
    assert(xml.includes("<loc>https://cettest.site/exam-alerts/fixture-hssc-group25</loc>"))
    for (const slug of ["fixture-placeholder", "fixture-pending", "fixture-draft"]) assert(!xml.includes("/exam-alerts/" + slug))
    for (const [i, item] of verificationRows.entries()) {
      const response = await fetch(base + "/exam-alerts/" + item.slug, {headers:{"User-Agent":"Googlebot"}})
      assert.equal(response.status, 200)
      const detail = await response.text()
      assert(detail.includes('href="https://cettest.site/exam-alerts/' + item.slug + '"'))
      assert.equal(/<meta name="robots" content="[^"]*noindex/.test(detail), i === 10, item.slug)
      assert.equal(xml.includes("<loc>https://cettest.site/exam-alerts/" + item.slug + "</loc>"), i !== 10, item.slug)
    }
    const draft = await fetch(base + "/exam-alerts/fixture-draft", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(draft.status, 404)
    // Public URL must never render a student/admin dashboard, even when a session exists.
    const sessionHeaders = role => ({ Cookie: "auth_token=" + fixtureTokens[role] })
    for (const headers of [{}, sessionHeaders("student"), sessionHeaders("admin")]) {
      for (const path of ["/exam-alerts", "/exam-alerts/fixture-forest-guard"]) {
        const publicResponse = await fetch(base + path, { headers, redirect: "manual" })
        assert.equal(publicResponse.status, 200, path)
        const publicHtml = await publicResponse.text()
        assert(publicHtml.includes('href="/login"'), "public header must show")
        assert(!publicHtml.includes('href="/student/analytics"'), "public route must not show student navigation")
        assert(!publicHtml.includes('href="/admin/students"'), "public route must not show admin navigation")
        assert(publicHtml.includes('href="/exam-alerts'), "public list and details preserve canonical links")
      }
    }
    // Both editorial write endpoints must reject a tagged incomplete notice
    // before any database write; authenticated fixture only, no production data.
    const incompleteBody = { title: "Incomplete", slug: "incomplete", category: "Exam Alert",
      status: "publish", tags: ["Editorially reviewed"], featured_image_url: "https://hssc.gov.in/fixture-placeholder",
      description: richDescription.replace("See the official educational requirements", "Not stated in this notice. Confirm against the original advertisement before publishing.") }
    for (const [method, path] of [["POST", "/api/blogs"], ["PUT", "/api/blogs/fixture-placeholder"]]) {
      const before = databaseWrites
      const rejected = await fetch(base + path, { method, headers: { ...sessionHeaders("admin"), "Content-Type": "application/json" }, body: JSON.stringify(incompleteBody) })
      assert.equal(rejected.status, 400, method + " " + path)
      assert.match((await rejected.json()).error, /replace draft placeholders/)
      assert.equal(databaseWrites, before, "validation must happen before any database write")
    }
    const student = await fetch(base + "/student/exam-alerts", { headers: sessionHeaders("student"), redirect: "manual" })
    assert.equal(student.status, 200)
    const studentHtml = await student.text()
    assert(studentHtml.includes('href="/student/exam-alerts/fixture-forest-guard"'))
    assert(studentHtml.includes('href="/student/analytics"'))
    assert(!studentHtml.includes('href="/admin/students"'))
    const studentDetail = await fetch(base + "/student/exam-alerts/fixture-forest-guard", { headers: sessionHeaders("student"), redirect: "manual" })
    assert.equal(studentDetail.status, 200)
    const studentDetailHtml = await studentDetail.text()
    assert(studentDetailHtml.includes('href="/student/exam-alerts"'))
    assert(studentDetailHtml.includes('href="/student/analytics"'))
    const admin = await fetch(base + "/admin/alerts", { headers: sessionHeaders("admin"), redirect: "manual" })
    assert.equal(admin.status, 200)
    const adminHtml = await admin.text()
    assert(adminHtml.includes('href="/admin/alerts/fixture-forest-guard"'))
    assert(adminHtml.includes('href="/admin/students"'))
    assert(!adminHtml.includes('href="/student/analytics"'))
    const adminDetail = await fetch(base + "/admin/alerts/fixture-forest-guard", { headers: sessionHeaders("admin"), redirect: "manual" })
    assert.equal(adminDetail.status, 200)
    const adminDetailHtml = await adminDetail.text()
    assert(adminDetailHtml.includes('href="/admin/alerts"'))
    assert(adminDetailHtml.includes('href="/admin/students"'))
    assert(!adminDetailHtml.includes('href="/student/analytics"'))
    for (const [path, headers, location] of [
      ["/student/exam-alerts", {}, "/login"],
      ["/admin/alerts/fixture-forest-guard", {}, "/login"],
      ["/student/exam-alerts", sessionHeaders("admin"), "/admin"],
      ["/admin/alerts/fixture-forest-guard", sessionHeaders("student"), "/student"],
    ]) {
      const response = await fetch(base + path, { headers, redirect: "manual" })
      assert([307, 308].includes(response.status), "protected route must redirect " + path)
      assert.equal(new URL(response.headers.get("location"), base).pathname, location)
    }
    console.log("PASS: public/student/admin route isolation, protected role checks, correct detail links and existing editorial checks")
  } finally { child.kill(); mock.close() }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
