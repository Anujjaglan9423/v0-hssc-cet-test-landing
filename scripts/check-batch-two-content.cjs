// Isolated preview regression for Batch 2 Phase 1. Never changes production data.
const fs = require("node:fs")
const assert = require("node:assert/strict")
const {spawn,spawnSync} = require("node:child_process")
const {setTimeout:delay} = require("node:timers/promises")
const ts = require("typescript")
const data = require("../lib/batch-two-revision.json")
if (process.argv.includes("--preview") && (process.env.VERCEL_ENV !== "preview" || !["batch-2-haryana-gk-optimization", "batch-2-phase-2"].includes(process.env.VERCEL_GIT_COMMIT_REF))) process.exit(0)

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
  const port=43813,origin="http://127.0.0.1:"+port
  const server=spawn(process.execPath,[require.resolve("next/dist/bin/next"),"start","-H","127.0.0.1","-p",String(port)],{stdio:"ignore"})
  const get=async path=>{const res=await fetch(origin+path,{redirect:"error",signal:AbortSignal.timeout(45000)});assert.equal(res.status,200,path);return res.text()}
  try {
    for(let i=0;i<60;i++){if(server.exitCode!==null)throw Error("Next server exited");try{await get("/robots.txt");break}catch{await delay(500)}}
    for(const slug of slugs){const path="/haryana-gk/"+slug,html=await get(path);assert(html.includes('aria-label="Bilingual source-based revision"'),path);assert(html.includes('lang="hi"')&&html.includes('lang="en"'),path);assert(html.includes(data[slug].hi),path);assert(html.includes(search[slug].headingHi),path);assert(html.includes('aria-label="Related Haryana GK study topics"'),path);assert(html.includes(search[slug].title.replace(/&/g,"&amp;")),path);assert(html.includes(search[slug].description),path);assert(html.includes("https://cettest.site"+path),path)}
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
