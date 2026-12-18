// Run after next build. Uses an isolated local PostgREST fixture, never production data.
const assert = require("node:assert/strict")
const { spawn } = require("node:child_process")
const { createServer } = require("node:http")
const { setTimeout: delay } = require("node:timers/promises")

const source = "https://hssc.gov.in/file/ac1f23cd-a1e2-1e66-81a2-7997e56a002c/publicNotice"
const baseRow = { id: "test", title: "HSSC: Forest Guard PMT", slug: "fixture-forest-guard", description: "Generic source listing", category: "Exam Alert", created_at: "2026-12-15T10:00:00Z", featured_image_url: source, tags: [], status: "publish" }
const rows = [
  baseRow,
  { ...baseRow, slug: "fixture-pending", id: "pending", title: "HSSC: Pending notice", featured_image_url: "https://hssc.gov.in/notice-test" },
  { ...baseRow, slug: "fixture-draft", id: "draft", title: "HSSC: Draft", status: "draft" },
]
const mock = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost")
  let result = url.pathname.endsWith("/blogs") ? rows : []
  if (url.searchParams.get("status") === "eq.publish") result = result.filter(r => r.status === "publish")
  const slug = url.searchParams.get("slug")
  if (slug?.startsWith("eq.")) result = result.filter(r => r.slug === slug.slice(3))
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
    const full = await fetch(base + "/exam-alerts/fixture-forest-guard", { headers: { "User-Agent": "Googlebot" } })
    assert.equal(full.status, 200)
    const html = await full.text()
    for (const phrase of ["Official notification date", "Advertisement number", "Important dates", "Eligibility", "Application process", "Examination details", "What candidates should do next", "17 December 2026", `href="${source}"`]) assert(html.includes(phrase), phrase)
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
