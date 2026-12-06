// Run after next build. Automatic checks are limited to this branch's previews.
const { spawn, spawnSync } = require("node:child_process")
const { setTimeout: delay } = require("node:timers/promises")
const assert = require("node:assert/strict")
const notes = require("../lib/batch-one-notes.json")
const routes = Object.keys(notes)
const evidence = require("../lib/batch-one-answer-evidence.json")
if (process.argv.includes("--preview") &&
    (process.env.VERCEL_ENV !== "preview" || !["google-search-rank-update", "batch-1-answer-ai-optimization", "batch-1-keyword-cannibalization", "batch-1-factual-source-audit", "batch-1-final-quality-audit"].includes(process.env.VERCEL_GIT_COMMIT_REF))) process.exit(0)

async function check() {
  assert.equal(routes.length, 25)
  const ts = require("typescript")
  const source = require("node:fs").readFileSync("lib/ad-policy.ts", "utf8")
  const policy = { exports: {} }
  new Function("exports", "module", ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText)(policy.exports, policy)
  for (const path of ["/admin", "/login", "/demo/test/haryana-cet", "/mock-test", "/mock-test/haryana", "/mock-test-attempt/a", "/student", "/privacy-policy", "/previous-year-papers", "/contact"]) assert.equal(policy.exports.isAdEligiblePath(path), false, path)
  for (const path of ["/", "/haryana-gk/district-profile", "/exams/hssc-cet"]) assert.equal(policy.exports.isAdEligiblePath(path), true, path)
  assert.equal(policy.exports.isProductionAdEnvironment(), process.env.VERCEL_ENV === "production")
  console.log("Batch ad policy route and environment checks passed")
  for (const path of routes) {
    const lesson = notes[path]
    const pairs = [lesson.question, ...lesson.points, ...lesson.drill, ...lesson.extra.flatMap(x => [x.question, ...x.points])]
    for (const pair of pairs) assert(pair.length === 2 && pair.every(x => typeof x === "string" && x.trim()), path)
  }
  assert.equal(Object.keys(evidence).length, routes.length)
  for (const path of routes) assert(evidence[path]?.href && evidence[path]?.label, path)
  const rows = require("../lib/haryana-census-districts.json")
  assert.equal(new Set(rows.map(row => row[0])).size, 21)
  assert.equal(rows.reduce((total, row) => total + Number(row[2].replaceAll(",", "")), 0), 25351462)
  const origin = "http://127.0.0.1:43812"
  const server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-p", "43812", "-H", "127.0.0.1"], {stdio:"ignore"})
  const read = async path => {
    const response = await fetch(origin + path, {redirect: "error", signal: AbortSignal.timeout(45000)})
    assert.equal(response.status, 200, path)
    return response.text()
  }
  try {
    for (let i = 0; i < 60; i++) {
      if (server.exitCode !== null) throw Error("Next server exited before checks")
      try { await read("/robots.txt"); break } catch { await delay(500) }
    }
    const sitemap = await read("/sitemap.xml")
    const robots = await read("/robots.txt")
    assert(/User-Agent: \*/i.test(robots) && /Allow: \//i.test(robots))
    for (const privatePath of ["/admin/", "/api/", "/student/", "/auth/"]) assert(robots.includes("Disallow: " + privatePath), privatePath)
    let breadcrumbs = 0
    const titles = new Set()
    for (const path of routes) {
      const html = await read(path)
      const url = ("https://cettest.site" + path).replace(/\/$/, "")
      assert.equal([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].filter(m => m[1].replace(/\/$/, "") === url).length, 1, path)
      const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)]
      assert.equal(canonical.length, 1, path)
      assert.equal(canonical[0][1].replace(/\/$/, ""), url, path)
      assert(!/<meta name="(?:robots|googlebot)"[^>]*noindex/i.test(html), path)
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
      assert(title && !titles.has(title), path)
      titles.add(title)
      for (const tag of ["main", "h1"]) assert.equal((html.match(new RegExp("<"+tag+"[ >]", "g")) || []).length, 1, path)
      assert(html.includes('aria-label="Bilingual revision notes"') && html.includes(notes[path].question[1]), path)
      assert.equal((html.match(/id="quick-answer"/g) || []).length, 1, path)
      assert(html.includes("CET TEST Editorial Team") && html.includes("2026-12-06"), path)
      const graphs = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
      assert(graphs.length, path)
      for (const graph of graphs) {
        const root = JSON.parse(graph[1])
        for (const node of root["@graph"] || [root]) {
          if(node["@type"] !== "BreadcrumbList") continue
          const items = node.itemListElement
          assert(items.length >= 2, path)
          items.forEach((it,i) => assert(it["@type"]==="ListItem" && it.name && it.position===i+1 && new URL(it.item).origin==="https://cettest.site",path))
          assert.equal(items.at(-1).item.replace(/\/$/,""),url,path)
          breadcrumbs++
        }
      }
      for (const ua of ["OAI-SearchBot/1.0", "Googlebot", "bingbot"]) {
        const agent = await fetch(origin+path,{headers:{"User-Agent":ua},redirect:"error",signal:AbortSignal.timeout(45000)})
        const botHtml = await agent.text()
        assert(agent.status===200 && !/noindex/i.test(agent.headers.get("x-robots-tag")||"") && botHtml.includes(notes[path].question[1]) && botHtml.includes('id="quick-answer"'), path + " " + ua)
      }
    }
    console.log("Batch breadcrumbs",breadcrumbs,"crawler responses",routes.length * 3)
    console.log("Batch 1 SSR checks passed for", titles.size, "routes")
    if (process.argv.includes("--ui") || process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes("[check-ui]")) {
      await require("./check-batch-ui.cjs")(origin, routes)
    }
  } finally {
    server.kill()
  }
  const check = spawnSync(process.execPath, [require.resolve("typescript/bin/tsc"), "--noEmit", "--pretty", "false"], {encoding:"utf8", maxBuffer: 16*1024*1024})
  if (check.error || check.signal) throw Error("TypeScript did not finish")
  const errors = check.stdout.split("\n").filter(line => /error TS\d+/.test(line))
  const scoped = errors.filter(line => routes.some(p => line.startsWith("app" + (p === "/" ? "" : p) + "/page.tsx(")) ||
    /^(components\/(batch-one-|navbar\.|footer-link-navbar\.|daily-quiz-section\.|testimonials-section\.|hero-section\.|cta-section\.)|lib\/(batch-one-|seo-metadata\.)|app\/(sitemap\.|mock-test\/(category-|mock-test-client|layout\.)))/.test(line))
  console.log("Batch 1 TypeScript diagnostics:", scoped.length, "Repository total:", errors.length)
  for (const line of errors.slice(0,10)) console.warn(line.slice(0,300))
  if (check.status && !errors.length) throw Error("Unexpected TypeScript failure")
  if (scoped.length) throw Error("Batch 1 type errors")
  if (errors.length) throw Error("Full project typecheck failed outside checked Batch 1 files.")
}
check().catch(error => {console.error(error); process.exitCode = 1})
