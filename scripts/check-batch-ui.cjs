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
      "playwright-core@1.53.2","@sparticuz/chromium@138.0.2","axe-core@4.10.3"], {timeout:120000})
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
            overflow: document.documentElement.scrollWidth > innerWidth,
            heading: document.querySelectorAll("h1").length,
            violations: audit.violations.flatMap(v => v.nodes.map(n => [v.id,n.target.join(" ").slice(0,115)]))
          }
        })
        if (result.overflow || result.heading !== 1) add("layout "+route,sample)
        for (const [id, selector] of result.violations) add(id+" "+selector,sample)
        checked++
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
  } finally {
    if (browser) await browser.close()
    fs.rmSync(tmp,{recursive:true,force:true})
  }
}
