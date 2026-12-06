// Isolated preview regression for Batch 2 Phase 1. Never changes production data.
const fs = require("node:fs")
const assert = require("node:assert/strict")
const {spawn,spawnSync} = require("node:child_process")
const {setTimeout:delay} = require("node:timers/promises")
const ts = require("typescript")
const data = require("../lib/batch-two-revision.json")
if (process.argv.includes("--preview") && (process.env.VERCEL_ENV !== "preview" || !["batch-2-haryana-gk-optimization", "batch-2-phase-2", "batch-2-phase-3", "batch-2-phase-4", "batch-2-phase-5"].includes(process.env.VERCEL_GIT_COMMIT_REF))) process.exit(0)

async function run() {
  const slugs = Object.keys(data)
  const search = require("../lib/batch-two-search.json")
  assert.deepEqual(Object.keys(search).sort(), [...slugs].sort())
  for (const field of ["title","description","primaryQuery"]) assert.equal(new Set(slugs.map(slug=>search[slug][field])).size,25,field)
  for (const slug of slugs) {
    assert(fs.existsSync("app/haryana-gk/"+search[slug].related+"/page.tsx"),slug)
    assert(search[slug].secondaryQueries.length>=4,slug)
  }
  assert.equal(slugs.length,25)
  const legacy = []
  let pairs=0, refs=0, faqObjects=0
  for(const slug of slugs) {
    const lesson=data[slug],file="app/haryana-gk/"+slug+"/page.tsx",source=fs.readFileSync(file,"utf8")
    assert(source.includes('<BatchTwoRevision slug="'+slug+'" />'),slug)
    assert(lesson.en.trim() && /[\u0900-\u097f]/.test(lesson.hi),slug)
    for(const pair of lesson.points) {
      assert(pair.length===2 && /[A-Za-z]/.test(pair[0]) && /[\u0900-\u097f]/.test(pair[1]),slug)
      pairs++
    }
    for(const [label,href] of lesson.refs) {
      assert(label.trim() && (/^https:\/\//.test(href)||href.startsWith("/")),slug)
      if(href.startsWith("/")) assert(fs.existsSync("app"+href+"/page.tsx"),href)
      refs++
    }
    const ast=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
    assert.equal(ast.parseDiagnostics.length,0,file)
    function visit(node) {
      if(ts.isObjectLiteralExpression(node)) {
        const props=new Map(node.properties.filter(ts.isPropertyAssignment).map(p=>[p.name.getText(ast).replace(/["']/g,""),p.initializer]))
        if(props.has("questionHindi")||props.has("questionEnglish")) {
          faqObjects++
          for(const k of ["questionHindi","questionEnglish","answerHindi","answerEnglish"]) {
            const v=props.get(k)
            if(!v || (ts.isStringLiteralLike(v)&&!v.text.trim())) legacy.push({slug,line:ast.getLineAndCharacterOfPosition(node.getStart(ast)).line+1,issue:"missing "+k})
          }
        }
      }
      ts.forEachChild(node,visit)
    }
    visit(ast)
  }
  console.log("Batch 2 content structure",slugs.length,"routes",pairs,"bilingual explanation pairs",refs,"reference entries",faqObjects,"legacy FAQ objects",legacy.length,"missing field findings")
  for(const item of legacy.slice(0,20))console.log("Batch 2 legacy content finding",JSON.stringify(item))
  assert.equal(legacy.length,0,"Incomplete bilingual FAQ fields")
  const climate=fs.readFileSync("app/haryana-gk/climate/page.tsx","utf8")
  const education=fs.readFileSync("app/haryana-gk/education-health/page.tsx","utf8")
  assert(!/Ambala in the state receives the highest rainfall|Sirsa district of the state receives the least rainfall|Mahendragarh is the driest region|ocean effect and proximity to the equator/.test(climate),"Undated contradictory climate claims")
  assert(!/Haryana ranks 22nd in the country in terms of literacy|In 1994, Pt\. Bhagwat|largest cancer institute in the country|11,990\+ Schools|43 Universities/.test(education),"Outdated education and health claims")
  console.log("Batch 2 factual regression checks passed for targeted climate and education claims")
  const port=43813,origin="http://127.0.0.1:"+port
  const server=spawn(process.execPath,[require.resolve("next/dist/bin/next"),"start","-H","127.0.0.1","-p",String(port)],{stdio:"ignore"})
  const get=async path=>{const res=await fetch(origin+path,{redirect:"error",signal:AbortSignal.timeout(45000)});assert.equal(res.status,200,path);return res.text()}
  try {
    for(let i=0;i<60;i++){if(server.exitCode!==null)throw Error("Next server exited");try{await get("/robots.txt");break}catch{await delay(500)}}
    for(const slug of slugs){const path="/haryana-gk/"+slug,html=await get(path);assert(html.includes('aria-label="Bilingual source-based revision"'),path);assert(html.includes('lang="hi"')&&html.includes('lang="en"'),path);assert(html.includes(data[slug].hi),path);assert(html.includes(search[slug].headingHi),path);assert(html.includes('aria-label="Related Haryana GK study topics"'),path);assert(html.includes(search[slug].title.replace(/&/g,"&amp;")),path);assert(html.includes(search[slug].description),path);assert(html.includes("https://cettest.site"+path),path)}
    const sitemap=await get("/sitemap.xml")
    const robots=await get("/robots.txt")
    assert(robots.includes("https://cettest.site/sitemap.xml"))
    assert(!/^Disallow:\s*\/(?:haryana-gk)?\s*$/mi.test(robots))
    const decode=s=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&#39;/g,"'")
    const tags=(html,tag)=>[...html.matchAll(new RegExp("<"+tag+"\\b[^>]*>","gi"))].map(m=>Object.fromEntries([...m[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map(x=>[x[1].toLowerCase(),decode(x[2])])))
    for(const slug of slugs){
      const path="/haryana-gk/"+slug,url="https://cettest.site"+path,html=await get(path)
      assert(sitemap.includes("<loc>"+url+"</loc>"),path+" sitemap")
      const canonical=tags(html,"link").filter(x=>x.rel==="canonical")
      assert.equal(canonical.length,1,path+" canonical count")
      assert.equal(canonical[0].href,url,path+" canonical URL")
      const meta=tags(html,"meta")
      assert(!meta.some(x=>["robots","googlebot"].includes(x.name)&&/noindex|nofollow/i.test(x.content||"")),path+" robots")
      assert.equal(meta.filter(x=>x.name==="description").length,1,path+" description count")
      assert.equal(decode(html.match(/<title>(.*?)<\/title>/s)?.[1]||""),search[slug].title+" | CET TEST",path+" title")
      assert.equal(meta.find(x=>x.name==="description")?.content,search[slug].description,path+" description")
      const graphs=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m=>{const v=JSON.parse(m[1]);return v["@graph"]||[v]})
      assert(graphs.some(x=>x["@type"]==="LearningResource"&&x.url===url&&x.name===search[slug].title),path+" LearningResource")
      assert(graphs.some(x=>x["@type"]==="BreadcrumbList"&&x.itemListElement?.at(-1)?.item===url),path+" breadcrumb")
      assert(html.includes(search[slug].questionHi),path+" Hindi answer heading")
      assert(html.includes("<h1"),path+" heading")
      if(["batch-2-phase-4","batch-2-phase-5"].includes(process.env.VERCEL_GIT_COMMIT_REF)){
        const main=tags(html,"main").filter(x=>x.id==="main-content")
        assert.equal(main.length,1,path+" main landmark")
        assert(["hi","en"].includes(main[0].lang),path+" main language")
        const controls=tags(html,"button").filter(x=>(x["aria-controls"]||"").startsWith("faq-answer-"))
        assert(controls.length>0,path+" FAQ controls")
        const panels=tags(html,"div").filter(x=>(x.id||"").startsWith("faq-answer-"))
        assert.equal(panels.length,controls.length,path+" FAQ panel count")
        assert.equal(new Set(panels.map(x=>x.id)).size,panels.length,path+" unique FAQ ids")
        for(const control of controls){
          assert.equal(control["aria-expanded"],"false",path+" initial FAQ state")
          assert(panels.some(x=>x.id===control["aria-controls"]),path+" FAQ target")
          assert(new RegExp('<div[^>]*id="'+control["aria-controls"]+'"[^>]*\\bhidden(?:=""|(?=\\s|>))').test(html),path+" collapsed panel visibility")
        }
      }
      assert(tags(html,"a").some(x=>x.href==="/haryana-gk"),path+" hub navigation")
    }
    for(const path of ["/haryana-gk","/previous-year-papers","/mock-test/haryana",...new Set(slugs.map(s=>"/haryana-gk/"+search[s].related))])await get(path)
    console.log("Batch 2 Phase 3 canonical, sitemap, robots, metadata, JSON-LD and navigation checks passed for",slugs.length,"routes")
    console.log("Batch 2 content SSR checks passed for",slugs.length,"routes")
  } finally {server.kill()}
  const typecheck=spawnSync(process.execPath,[require.resolve("typescript/bin/tsc"),"--noEmit","--pretty","false"],{encoding:"utf8",maxBuffer:16*1024*1024})
  if(typecheck.error||typecheck.signal)throw Error("TypeScript did not finish")
  const errors=typecheck.stdout.split("\n").filter(l=>/error TS\d+/.test(l))
  console.log("Batch 2 TypeScript diagnostics",errors.length)
  for(const line of errors.slice(0,15))console.log(line)
  if(typecheck.status!==0)throw Error("TypeScript check failed")
}
run().catch(e=>{console.error(e);process.exitCode=1})
