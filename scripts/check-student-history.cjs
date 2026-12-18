const assert = require("node:assert/strict")
const fs = require("node:fs")
const ts = require("typescript")
const vm = require("node:vm")
const now = new Date()
const current = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 1)).toISOString()
const old = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth()-1, 1)).toISOString()
const rows = Array.from({length: 1105}, (_, i) => ({
  id: String(i).padStart(5,"0"), user_id:"student", test_id: i < 12 ? "old" : "new",
  attempt_id: i === 1104 ? "attempt" : null, rank: i === 1104 ? 46 : null,
  score: 5, total_questions:10, percentage:50, correct_answers:5, wrong_answers:3, unanswered:2,
  created_at:i===1104 ? current : old,time_taken:3600,
  test:{title:i < 12 ? "Old Forest Guard" : "New Mock",subject:{name:"Math"},topic:{name:"Arithmetic"}}
}))
for(let i=0;i<99;i++) rows.push({...rows[1104],id:"peer"+i,user_id:"peer"+i,rank:i+1,attempt_id:"peer-attempt"+i})
let answered = [{id:"answer",attempt_id:"attempt",question_id:"q",selected_answer:"A",is_correct:true,time_spent:20,question:{test:{subject:{name:"Math"},topic:{name:"Arithmetic"}}}}]
class Query {
  constructor(table){this.table=table;this.rows=table==="test_results"?rows.slice():table==="user_answers"?answered.slice():[];this.orders=[];this.start=0;this.end=999}
  select(columns,opts){if(this.table==="user_answers") assert.ok(columns.includes("test:tests(topic:topics(name), subject:subjects(name))"),"Question subject/topic must join through tests, not directly"); this.head=opts?.head; return this}
  eq(key,value){this.rows=this.rows.filter(r=>r[key]===value);return this}
  gt(key,value){this.rows=this.rows.filter(r=>r[key]>value);return this}
  lt(key,value){this.rows=this.rows.filter(r=>r[key]<value);return this}
  maybeSingle(){return this.then(r=>({...r,data:r.data?.[0]??null}))}
  not(key,_,value){this.rows=this.rows.filter(r=>r[key]!==value);return this}
  ilike(key,pattern){const term=pattern.slice(1,-1).toLowerCase();this.rows=this.rows.filter(r=>r.test?.title.toLowerCase().includes(term));return this}
  in(key,values){this.rows=this.rows.filter(r=>values.includes(r[key]));return this}
  order(key,opts){this.orders.push([key,opts?.ascending!==false]);return this}
  range(a,b){this.start=a;this.end=b;return this}
  limit(n){this.end=n-1;return this}
  then(resolve,reject){const count=this.rows.length;this.rows.sort((a,b)=>{for(const [key,asc] of this.orders){if(a[key]<b[key])return asc?-1:1;if(a[key]>b[key])return asc?1:-1}return 0});return Promise.resolve({data:this.head?null:this.rows.slice(this.start,this.end+1),count,error:null}).then(resolve,reject)}
}
const exportsObj={}
const content=fs.readFileSync("lib/actions/student.ts","utf8")
const js=ts.transpileModule(content,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText
vm.runInNewContext(js,{exports:exportsObj,require:name=>name.includes("protected-data")?{createProtectedDataClient:()=>({from:table=>new Query(table)})}:name==="@/lib/auth"?{getCurrentUser:async()=>({id:"student"})}:{revalidatePath(){}},console,Date})
;(async()=>{
  const dashboard=await exportsObj.getStudentDashboardData()
  assert.equal(dashboard.dashboard.stats.testsAttempted,1105)
  assert.equal(dashboard.dashboard.stats.totalTime,"1h 0m")
  const history=await exportsObj.getPaginatedStudentResults(1,10)
  assert.equal(history.totalCount,1105)
  assert.equal(history.results[0].rank,46)
  assert.equal(history.results[0].percentile,54)
  assert.equal(history.results[1].percentile,null)
  const search=await exportsObj.getPaginatedStudentResults(2,10,"Forest Guard")
  assert.equal(search.totalCount,12)
  assert.equal(search.results.length,2)
  const analytics=await exportsObj.getStudentAnalytics()
  assert.equal(analytics.testsCompleted,1105)
  assert.equal(analytics.testRankings[0].rank,46)
  assert.equal(analytics.testRankings[0].percentile,54)
  assert.equal(analytics.testRankings[1].rank,null)
  assert.equal(analytics.totalAttempted,1105*8)
  assert.equal(analytics.totalSkipped,1105*2)
  assert.equal(analytics.topicStrengths[0].attempted,1104*8+1)
  for(let i=0;i<1200;i++) rows.push({...rows[1104],id:"higher"+i,user_id:"higher"+i,score:9,rank:i+1,attempt_id:"higher-attempt"+i})
  const leaderboard=await exportsObj.getStudentLeaderboard("new")
  assert.equal(leaderboard.topResults.length,10)
  assert.equal(leaderboard.currentStudent.rank,1201)
  assert.equal(leaderboard.currentStudent.userId,"student")
  const page=fs.readFileSync("app/student/results/page.tsx","utf8")
  assert.ok(page.includes("selectedResult.attempt_id ? <Button asChild"))
  assert.ok(!page.includes("100 - selectedResult.rank"))
  console.log("PASS: history over 1,000, old-page search, saved ranks, legacy entries, monthly time, analytics totals, exact leaderboard beyond 1,000")
})().catch(e=>{console.error(e);process.exitCode=1})
