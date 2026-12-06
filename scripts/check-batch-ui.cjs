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
    const metrics = []
    const descriptions = new Set()
    const targets = new Set()
    await page.addInitScript(() => {
      window.lab = {lcp:null, shifts:0, session:0, firstShift:null, lastShift:null}
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) window.lab.lcp = e.startTime
      }).observe({type:"largest-contentful-paint",buffered:true})
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) {
          const lab = window.lab
          if (lab.firstShift === null || e.startTime - lab.lastShift > 1000 || e.startTime - lab.firstShift > 5000) {
            lab.firstShift = e.startTime; lab.session = 0
          }
          lab.lastShift = e.startTime; lab.session += e.value
          lab.shifts = Math.max(lab.shifts, lab.session)
        }
      }).observe({type:"layout-shift",buffered:true})
    })
    let checked = 0
    for (const route of routes) {
      await page.setViewportSize({width:360,height:850})
      await page.goto(origin + route, {waitUntil:"domcontentloaded"})
      await page.addScriptTag({content:load("axe-core").source})
      for (const width of [360,768,1280]) {
        await page.setViewportSize({width,height:850})
        await page.evaluate(() => document.fonts.ready.then(() => true))
        await page.waitForTimeout(width===360 ? 600 : 150)
        const sample = route + " " + width
        const result = await page.evaluate(async () => {
          const audit = await window.axe.run(document, {runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})
          return {
            wide: [...document.querySelectorAll("main *")].filter(el=>el.getBoundingClientRect().right>innerWidth+1).slice(0,3).map(el=>el.tagName+" "+el.getAttribute("class")).join(" ").slice(0,200),
            overflow: document.documentElement.scrollWidth > innerWidth,
            heading: document.querySelectorAll("h1").length,
            violations: audit.violations.flatMap(v => v.nodes.map(n => [v.id,n.target.join(" ").slice(0,115), (n.failureSummary || "").replace(/\s+/g, " ").slice(0,450)]))
          }
        })
        if (result.overflow || result.heading !== 1) add("layout "+route+" "+result.wide,sample)
        for (const [id, selector, detail] of result.violations) add(id+" "+selector,sample+" "+detail)
        if (width===360) {
          const lab = await page.evaluate(()=>window.lab)
          metrics.push({route,...lab})
          console.log("Batch mobile lab", route, "LCP ms", lab.lcp === null ? "unobserved" : Math.round(lab.lcp), "CLS", lab.shifts.toFixed(3))
        }
        checked++
      }
      const info = await page.evaluate(() => ({
        descriptions: [...document.querySelectorAll('meta[name="description"]')].map(n=>n.content),
        targets: [...document.querySelectorAll('.batch-guidance a[href^="/"]')].map(a=>a.pathname),
        nested: document.querySelectorAll('button a, a button, a a').length
      }))
      if(info.nested) add("nested controls",route)
      if(info.descriptions.length!==1 || !info.descriptions[0] || descriptions.has(info.descriptions[0])) add("description",route)
      descriptions.add(info.descriptions[0])
      info.targets.forEach(t=>targets.add(t))
      if (route==="/previous-year-papers") {
        const button=page.locator('button[aria-label^="Preview "]').first()
        if (await button.count()) {
          await button.click()
          const obj=page.locator('object[type="application/pdf"]')
          await obj.waitFor({state:"attached",timeout:20000})
          const url=new URL(await obj.getAttribute("data"))
          if(url.protocol!=="https:" || !url.hostname.endsWith(".r2.cloudflarestorage.com")) throw Error("Unexpected PDF host")
          const response=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(30000)})
          const pdf=Buffer.from(await response.arrayBuffer())
          if(!response.ok || !pdf.subarray(0,1024).includes("%PDF-") || !pdf.subarray(-1024).includes("%%EOF")) throw Error("Invalid PDF transfer")
          await page.keyboard.press("Escape")
          if(await page.getByRole("dialog").count()) add("preview escape",route)
          console.log("Batch PDF transfer verified",pdf.length)
        } else console.warn("Batch PDF unavailable in preview")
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
        for (const language of ["hi","en","both"]) {
          const radio=page.locator('input[name="lesson-language"][value="'+language+'"]')
          await radio.focus()
          await page.keyboard.press("Space")
          for(const lang of ["hi","en"]) {
            const visible=await page.locator('.lesson-pair > [lang="'+lang+'"]').first().isVisible()
            if(visible !== (language==="both" || language===lang)) add("lesson language",route)
          }
        }
        const summary = page.locator("#study details summary").first()
        await summary.focus()
        await page.keyboard.press("Enter")
        if (!await summary.evaluate(el => el.parentElement.open)) add("disclosure",route)
      }
    }
    await page.setViewportSize({width:360,height:850})
    await page.goto(origin+"/mock-test/haryana")
    await page.locator("#exam-tab-haryana").focus()
    await page.keyboard.press("ArrowRight")
    await page.waitForURL("**/mock-test/uttarakhand",{timeout:12000})
    await page.locator('#exam-tab-uttarakhand[aria-selected="true"]').waitFor({timeout:12000})
    console.log("Batch mock keyboard transition passed")
    for(const path of targets) {
      if(!routes.includes(path)) {
        const res=await fetch(origin+path,{redirect:"manual",signal:AbortSignal.timeout(30000)})
        if(res.status!==200) add("link "+res.status,path)
        await res.body?.cancel()
      }
    }
    console.log("Batch related destinations",targets.size,"mobile lab max LCP ms",metrics.some(x=>x.lcp!==null) ? Math.round(Math.max(...metrics.filter(x=>x.lcp!==null).map(x=>x.lcp))) : "unobserved","observed",metrics.filter(x=>x.lcp!==null).length,"max observed CLS",Math.max(...metrics.map(x=>x.shifts)).toFixed(3))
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
      "app/layout.tsx","app/mock-test/category-page.tsx","app/mock-test/layout.tsx","app/mock-test/mock-test-client.tsx","app/sitemap.ts",
      "components/batch-one-*.tsx","components/hero-section.tsx","components/navbar.tsx",
      "components/footer-link-navbar.tsx","components/testimonials-section.tsx","components/cta-section.tsx",
      "components/daily-quiz-section.tsx","lib/batch-one-search.ts","lib/seo-metadata.ts","scripts/check-batch-*.cjs"
    ])
    const results = await lint.lintFiles(files)
    console.log("Batch lint files",results.length,"errors",results.reduce((n,r)=>n+r.errorCount,0))
    for (const r of results) for (const m of r.messages) console.log("Lint finding",path.relative(process.cwd(),r.filePath),m.line,m.ruleId)
    const repoLint = new ESLint({overrideConfigFile:true,allowInlineConfig:false,overrideConfig:[
      {ignores:[".next/**",".vercel/**","node_modules/**","out/**","public/**"]},
      {files:["**/*.{ts,tsx,js,jsx,cjs,mjs}"],languageOptions:{parser:load("@typescript-eslint/parser")},
       rules:{"no-unreachable":"error","no-dupe-args":"error","no-dupe-keys":"error",
        "no-duplicate-case":"error","no-unsafe-finally":"error","valid-typeof":"error",
        "no-constant-binary-expression":"error","no-debugger":"error"}}
    ]})
    const repoResults = await repoLint.lintFiles(["**/*.{ts,tsx,js,jsx,cjs,mjs}"])
    console.log("Batch repository lint",repoResults.length,"files",repoResults.reduce((n,r)=>n+r.errorCount,0),"errors")
    for(const r of repoResults.filter(x=>x.errorCount).slice(0,8)) console.log("Repository finding",path.relative(process.cwd(),r.filePath),r.messages[0].line,r.messages[0].ruleId)
    if (issues.size || repoResults.some(r=>r.errorCount) || results.some(r=>r.errorCount)) throw Error("Browser or lint checks failed")
  } finally {
    if (browser) await browser.close()
    fs.rmSync(tmp,{recursive:true,force:true})
  }
}
