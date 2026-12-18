const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")
const ts = require("typescript")
const root = path.resolve(__dirname, "..")
const read = file => fs.readFileSync(path.join(root, file), "utf8")
const day = n => new Date(Date.now() - n * 86400000).toISOString()
const date = n => day(n).slice(0, 10)
const student = id => ({ id, role: "student", full_name: id, email: id + "@example.test", created_at: day(50) })
const users = [student("u1"), student("u2"), student("u3"), { ...student("admin"), role: "admin" }]
const attempts = [
  { id: "a1", user_id: "u1", started_at: day(1), status: "completed" },
  { id: "a2", user_id: "u1", started_at: day(1), status: "paused" },
  { id: "a3", user_id: "u2", started_at: day(2), status: "completed" },
  { id: "a4", user_id: "u3", started_at: day(45), status: "completed" },
  { id: "a5", user_id: "admin", started_at: day(1), status: "completed" },
].map(a => ({ ...a, user: users.find(u => u.id === a.user_id) }))
const tests = [{ id: "t1", title: "Alpha", test_type: "topic", subject: { name: "GK" } }]
const results = Array.from({ length: 1105 }, (_, i) => ({
  id: String(i).padStart(5, "0"), user: users[0], test: tests[0], score: i === 0 ? 10 : i === 1 ? 8 : 2, total_questions: 10, time_taken: 30,
  created_at: i === 0 || i === 1 ? day(1) : day(45),
}))
const sessions = [
  { id: "s1", user_id: "u1", created_at: day(1) },
  { id: "s2", user_id: "u2", created_at: day(20) },
  { id: "s3", user_id: "admin", created_at: day(1) },
]
const tables = { users, tests, test_attempts: attempts, test_results: results, sessions }
let failTable = ""
function query(table) {
  let rows = [...tables[table]], orders = [], bounds = null, head = false
  const get = (row, key) => key.split(".").reduce((v, k) => v?.[k], row)
  const q = {
    select(_fields, opts) { head = !!opts?.head; return q },
    eq(field, val) { rows = rows.filter(row => get(row, field) === val); return q },
    gte(field, val) { rows = rows.filter(row => get(row, field) >= val); return q },
    lte(field, val) { rows = rows.filter(row => get(row, field) <= val); return q },
    order(field, opts) { orders.push([field, opts?.ascending !== false]); return q },
    range(from, to) { bounds = [from, to]; return q },
    then(resolve, reject) {
      rows.sort((a,b) => { for (const [f, asc] of orders) { const x=get(a,f),y=get(b,f); if(x!==y) return (x<y?-1:1)*(asc?1:-1) } return 0 })
      const out = table === failTable ? { data: null, count: null, error: Error("fixture error") } : { data: head ? null : bounds ? rows.slice(bounds[0], bounds[1]+1) : rows, count: rows.length, error: null }
      return Promise.resolve(out).then(resolve,reject)
    }
  }
  return q
}
function compile(file) {
  const result = ts.transpileModule(read(file), { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, esModuleInterop: true }, reportDiagnostics: true })
  assert.equal(result.diagnostics.length, 0, file)
  return result.outputText
}
const exportsObj = {}
vm.runInNewContext(compile("lib/actions/admin.ts"), {
  exports: exportsObj, console, Date, require(name) {
    if(name === "@/lib/supabase/protected-data") return { createAdminDataClient: async () => ({ from: query }) }
    if(name === "next/cache") return { revalidatePath() {} }
    if(name === "@/lib/auth") return { getCurrentUser: async () => ({ role: "admin" }) }
    throw Error("Unexpected import " + name)
  }
})
;(async () => {
  const stats = await exportsObj.getAdminStats()
  assert.equal(stats.totalStudents, 3)
  assert.equal(stats.activeStudents, 2, "deduped student test takers, excluding admins and old attempts")
  assert.equal(stats.totalAttempts, 5)
  const analytics = await exportsObj.getAdminAnalytics(date(1),date(1))
  assert.equal(analytics.totalAttempts, 3)
  assert.equal(analytics.allTimeAttempts, 5)
  assert.equal(analytics.averageScore, 90)
  assert.equal(analytics.passRate, 100)
  assert.equal(analytics.completionRate, 67)
  assert.equal(analytics.totalLogins, 1, "recorded student logins only")
  const older = await exportsObj.getAdminAnalytics(date(45),date(45))
  assert.equal(older.totalAttempts, 1)
  assert.equal(older.averageScore, 20)
  assert.equal(older.dailyActivity.reduce((sum,d)=>sum+d.attempts,0), 4, "last-30-day chart unaffected by filter")
  assert.equal(older.inactiveUsers.length, analytics.inactiveUsers.length)
  const first = await exportsObj.getPaginatedTestResults(1, 10)
  assert.equal(first.totalCount, 1105)
  assert.equal(first.results.length, 10)
  const second = await exportsObj.getPaginatedTestResults(2, 10, { testType: "topic" })
  assert.equal(second.totalCount, 1105)
  assert.equal(second.totalPages, 111)
  assert.equal(second.results.length, 10)
  assert.ok(second.results.every(r => !first.results.some(x=>x.id===r.id)))
  const sorted = await exportsObj.getPaginatedTestResults(1, 10, { sortBy: "score" })
  assert.equal(sorted.results[0].percentage, 100)
  assert.equal(sorted.results[1].percentage, 80)
  failTable = "test_results"
  await assert.rejects(exportsObj.getPaginatedTestResults(1,10), /Unable to load/)
  for (const file of ["app/admin/page.tsx","app/admin/results/page.tsx","app/admin/analytics/page.tsx","app/admin/blog/create/page.tsx","app/admin/blog/edit/[id]/page.tsx"]) compile(file)
  assert.ok(!read("app/admin/results/page.tsx").includes("Math.min(totalCount, 1000)"))
  assert.ok(!read("app/admin/page.tsx").includes("+12% from last month"))
  for (const file of ["app/admin/blog/create/page.tsx","app/admin/blog/edit/[id]/page.tsx"]) assert.match(read(file), /cettest\.site\/\{category === "Exam Alert" \? "exam-alerts" : "blog"/)
  console.log("PASS: actual active students, date and all-time analytics, completion rate, independent charts, full counts, filtered pagination, global sorting, error handling, and TSX syntax.")
})().catch(error => { console.error(error); process.exitCode=1 })
