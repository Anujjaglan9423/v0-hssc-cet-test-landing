// Optional isolated preview test. No login, form submission or remote browser requests.
const fs = require("node:fs")
const path = require("node:path")
const os = require("node:os")
const { execFileSync } = require("node:child_process")

module.exports = async function checkUI(origin, routes) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cet-ui-"))
  let browser
  try {
    execFileSync("npm", ["install","--prefix",tmp,"--ignore-scripts","--no-audit","--no-fund",
      "playwright-core@1.53.2","@sparticuz/chromium@138.0.2","axe-core@4.10.3","eslint@9.39.1","@typescript-eslint/parser@8.48.1","typescript@5.9.3"], {timeout:120000})
    const load = require("node:module").createRequire(path.join(tmp,"test.cjs"))
    const chromium = load("@sparticuz/chromium")
    browser = await load("playwright-core").chromium.launch({
      executablePath: await chromium.executablePath(), args: chromium.args, headless:true
    })
    const page = await browser.newPage()
    await page.route("**/*", r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort())
    const issues = new Map()
    const add = (key, sample) => {
      const entry = issues.get(key) || {count:0,sample}
      entry.count++
      issues.set(key,entry)
    }
    const expected = {
      "/exams/ssc-cgl": 114, "/exams/railway-rrb-ntpc":56,
      "/uksssc-police-constable-syllabus":57, "/haryana-police-constable-syllabus":46.56,
      "/haryana-cet-group-c-syllabus":48, "/haryana-cet-group-d-syllabus":48
    }
    let checked = 0
    for (const route of routes) {
      await page.goto(origin + route, {waitUntil:"domcontentloaded"})
      await page.addScriptTag({content:load("axe-core").source})
      for (const width of [360,1280]) {
        await page.setViewportSize({width,height:850})
        await page.evaluate(() => document.fonts.ready.then(() => true))
        await page.waitForTimeout(150)
        const sample = route + " " + width
        const result = await page.evaluate(async () => {
          const audit = await window.axe.run(document, {runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})
          return {
            wide: [...document.querySelectorAll("main *")].filter(el=>el.getBoundingClientRect().right>innerWidth+1).slice(0,3).map(el=>el.tagName+" "+el.getAttribute("class")).join(" ").slice(0,200),
            overflow: document.documentElement.scrollWidth > innerWidth,
            heading: document.querySelectorAll("h1").length,
            violations: audit.violations.flatMap(v => v.nodes.map(n => [v.id,n.target.join(" ").slice(0,115)]))
          }
        })
        if (result.overflow || result.heading !== 1) add("layout "+route+" "+result.wide,sample)
        for (const [id, selector] of result.violations) add(id+" "+selector,sample)
        checked++
      }
      if (route in expected) {
        const fields = page.locator("#score input")
        const score = () => page.locator("#score output").innerText()
        await fields.first().fill("60")
        await fields.last().fill("12")
        if (!(await score()).endsWith("≈ " + expected[route])) add("calculator",route)
        await fields.first().fill("100")
        if (!(await score()).includes("whole numbers")) add("validation",route)
        if (route.includes("ntpc")) {
          await page.locator("#score select").selectOption("120")
          if (!(await score()).endsWith("≈ 96")) add("stage selection",route)
        }
      }
      if (await page.locator("#study").count()) {
        await page.locator('a[href="#study"]').focus()
        await page.keyboard.press("Enter")
        if (!await page.evaluate(() => document.activeElement.id === "study")) add("skip",route)
        const summary = page.locator("#study details summary").first()
        await summary.focus()
        await page.keyboard.press("Enter")
        if (!await summary.evaluate(el => el.parentElement.open)) add("disclosure",route)
      }
    }
    console.log("Batch UI viewports",checked,"issue groups",issues.size)
    for (const [key,v] of [...issues].slice(0,45)) console.log("UI finding",v.count,v.sample,key)
    const { ESLint } = load("eslint")
    const lint = new ESLint({overrideConfigFile:true,overrideConfig:[{
      files:["**/*.tsx","**/*.ts","**/*.cjs"],
      languageOptions:{parser:load("@typescript-eslint/parser")},
      rules:{"no-unreachable":"error","no-dupe-args":"error","no-dupe-keys":"error",
        "no-duplicate-case":"error","no-unsafe-finally":"error","valid-typeof":"error",
        "no-constant-binary-expression":"error","no-debugger":"error"}
    }]})
    const files = routes.map(p=>"app"+(p==="/"?"":p)+"/page.tsx").concat([
      "app/layout.tsx","app/mock-test/layout.tsx","app/mock-test/mock-test-client.tsx","app/sitemap.ts",
      "components/batch-one-*.tsx","components/hero-section.tsx","components/navbar.tsx",
      "components/footer-link-navbar.tsx","components/testimonials-section.tsx","components/cta-section.tsx",
      "components/daily-quiz-section.tsx","lib/batch-one-search.ts","lib/seo-metadata.ts","scripts/check-batch-*.cjs"
    ])
    const results = await lint.lintFiles(files)
    console.log("Batch lint files",results.length,"errors",results.reduce((n,r)=>n+r.errorCount,0))
    for (const r of results) for (const m of r.messages) console.log("Lint finding",path.relative(process.cwd(),r.filePath),m.line,m.ruleId)
    if (issues.size || results.some(r=>r.errorCount)) throw Error("Browser or lint checks failed")
  } finally {
    if (browser) await browser.close()
    fs.rmSync(tmp,{recursive:true,force:true})
  }
}
