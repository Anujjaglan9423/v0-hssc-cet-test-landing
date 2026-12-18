// Run after next build. Uses an isolated local PostgREST fixture, never production data.
const assert = require("node:assert/strict")
const { spawn } = require("node:child_process")
const { createServer } = require("node:http")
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
const rows = [
  { ...baseRow, id: "rich", slug: "fixture-rich", title: "HSSC: Reviewed fixture", featured_image_url: "https://hssc.gov.in/fixture-recruitment", tags: ["Editorially reviewed"], description: richDescription },
  baseRow,
  { ...baseRow, slug: "fixture-pending", id: "pending", title: "HSSC: Pending notice", featured_image_url: "https://hssc.gov.in/notice-test" },
  { ...baseRow, slug: "fixture-draft", id: "draft", title: "HSSC: Draft", status: "draft" },
  ...Array.from({ length: 110 }, (_, i) => ({ ...baseRow, id: "ssc-" + i, slug: "ssc-" + i, title: "SSC: Other notice " + i, featured_image_url: "https://ssc.gov.in/notice-" + i })),
  ukRow,
  { ...ukRow, id: "uk-portal", slug: "fixture-uk-portal", title: "UKSSSC: Admit card", featured_image_url: "https://admitcard2.ukssscrecruitment.in/Home/AdmitCard/index/82" },
  { ...ukRow, id: "uk-old", slug: "fixture-uk-old", title: "UKSSSC: Archived objection", featured_image_url: "https://objection.ssscuk.com/" },
]
const mock = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost")
  let result = url.pathname.endsWith("/blogs") ? rows : []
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
    env: { ...process.env, NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:43981", NEXT_PUBLIC_SUPABASE_ANON_KEY: "fixture-key", SUPABASE_SERVICE_ROLE_KEY: "fixture-key", NEXT_TELEMETRY_DISABLED: "1" },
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
    const draft = await fetch(base + "/exam-alerts/fixture-draft", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(draft.status, 404)
    console.log("PASS: alert list internal links, detail sections/source, unreviewed noindex and draft 404")
  } finally { child.kill(); mock.close() }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
