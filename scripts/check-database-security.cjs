const assert = require("node:assert/strict")
const fs = require("node:fs")
const vm = require("node:vm")
const ts = require("typescript")
let user = null
let queries = []
let fixtures = {}
function db() {
  return {
    from(table) {
      const calls = []
      const result = () => Promise.resolve(fixtures[table] ?? { data: null, error: null })
      const q = new Proxy({}, {
        get(_, name) {
          if (name === "then") return (resolve, reject) => result().then(resolve, reject)
          return (...args) => {
            calls.push([name, ...args])
            if (name === "single" || name === "maybeSingle") return result()
            return q
          }
        }
      })
      queries.push({ table, calls })
      return q
    }
  }
}
function load(file) {
  const src = fs.readFileSync(file, "utf8")
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
  const module = { exports: {} }
  const dependencies = {
    "server-only": {},
    "@/lib/auth": { getCurrentUser: async () => user },
    "@/lib/supabase/server": { createAdminClient: db },
    "@/lib/supabase/protected-data": {
      createProtectedDataClient: db,
      createAdminDataClient: async () => {
        if (user?.role !== "admin") throw Error("Unauthorized")
        return db()
      }
    },
    "next/cache": { revalidatePath() {} },
  }
  vm.runInNewContext(js, { module, exports: module.exports, require: name => {
    if (!(name in dependencies)) throw Error("Unmocked dependency: " + name)
    return dependencies[name]
  }, console, Map, Set, Date, Math, Number, process: { env: {} } })
  return module.exports
}
async function main() {
  const student = load("lib/actions/student.ts")
  const admin = load("lib/actions/admin.ts")
  const contact = load("lib/actions/contact.ts")
  const payments = load("lib/actions/subscription.ts")
  const protectedDb = load("lib/supabase/protected-data.ts")
  assert.throws(() => protectedDb.createProtectedDataClient(), /Missing server-only/)
  await assert.rejects(admin.getAdminStats(), /Unauthorized/)
  assert.equal(await student.getResultDetails("other"), null)
  assert.equal((await student.submitAnswer("other", "q", "a", 0)).success, false)
  assert.equal((await contact.getContacts()).length, 0)
  assert.equal((await payments.getAdminPayments()).length, 0)
  assert.equal(await payments.approvePayment("p", "admin"), false)
  assert.equal(queries.length, 0, "unauthenticated protected actions must not query tables")
  user = { id: "student-1", role: "student" }
  await assert.rejects(admin.getAllTests(), /Unauthorized/)
  await student.getResultDetails("other")
  assert(queries.some(q => q.table === "test_results" && q.calls.some(c => c[0] === "eq" && c[1] === "user_id" && c[2] === user.id)))
  queries = []
  assert.equal((await student.submitAnswer("other", "q", "a", 0)).success, false)
  assert(queries.some(q => q.table === "test_attempts" && q.calls.some(c => c[0] === "eq" && c[1] === "user_id" && c[2] === user.id)))
  assert(!queries.some(q => q.table === "user_answers"))
  queries = []
  assert.equal(await payments.getUserSubscription("other"), null)
  assert.equal(await payments.initiatePayment("other", "sub"), null)
  assert.equal(queries.length, 0)
  fixtures = { questions: { data: [{ id: "q1", test_id: "t1", correct_answer: "b" }], error: null }, test_results: { data: { id: "result" }, error: null }, test_attempts: { data: { id: "practice-attempt" }, error: null } }
  assert.equal((await student.submitPracticeResult({ testId: "t1", questionIds: ["q1"], answers: { q1: "a" }, timeTaken: 12 })).success, true)
  const insert = queries.find(q => q.table === "test_results").calls.find(c => c[0] === "insert")[1]
  assert.equal(insert.score, 0)
  assert.equal(insert.wrong_answers, 1)
  assert.equal(insert.user_id, user.id)
  assert.equal(insert.attempt_id, "practice-attempt")
  assert.equal(insert.time_taken, 12)
  assert.equal(insert.rank, null)
  const attemptInsert = queries.find(q => q.table === "test_attempts" && q.calls.some(c => c[0] === "insert")).calls.find(c => c[0] === "insert")[1]
  assert.equal(attemptInsert.answers.practice_question_ids[0], "q1")
  assert.equal(attemptInsert.status, "completed")
  const practiceAnswers = queries.find(q => q.table === "user_answers" && q.calls.some(c => c[0] === "insert")).calls.find(c => c[0] === "insert")[1]
  assert.equal(practiceAnswers[0].attempt_id, "practice-attempt")
  assert.equal(practiceAnswers[0].is_correct, false)

  // A saved practice session may span source tests. The review must use only
  // the saved session's exact question IDs, including skipped questions.
  queries = []
  fixtures = {
    test_attempts: { data: { id: "practice-attempt", test_id: "t1", time_taken: 12, answers: { practice_question_ids: ["q2","q1"] }, test: { title: "Practice" } } },
    questions: { data: [{ id: "q1" }, { id: "q2" }] },
    user_answers: { data: [{ question_id: "q1", selected_answer: "b", is_correct: true }] },
    test_results: { data: { score: 1, percentage: 50, rank: null }, count: 1 },
  }
  const review = await student.getTestResult("practice-attempt")
  assert.equal(review.questions[0].id, "q2")
  assert.equal(review.total_questions, 2)
  assert.equal(review.unattempted, 1)
  assert.equal(review.rank, null)
  assert(queries.some(q => q.table === "questions" && q.calls.some(c => c[0] === "in" && c[1] === "id")))
  assert(queries.some(q => q.table === "test_attempts" && q.calls.some(c => c[0] === "eq" && c[1] === "user_id" && c[2] === user.id)))

  // Simulate a 13 second early submission without writing to production.
  queries = []
  fixtures = {
    tests: { data: { id: "t1", exam_id: "e1", duration: 90, questions: [{ id: "q1", correct_answer: "b" }] } },
    test_attempts: { data: { id: "mock-attempt" } },
    test_results: { data: [] },
  }
  // The fixture supports both the leaderboard array and success insert shape.
  fixtures.test_results.data.id = "new-result"
  const submitted = await student.submitTest("t1", { q1: "b" }, false, 13)
  assert.equal(submitted.success, true)
  const savedAttempt = queries.find(q => q.table === "test_attempts" && q.calls.some(c => c[0] === "insert")).calls.find(c => c[0] === "insert")[1]
  const savedResult = queries.find(q => q.table === "test_results" && q.calls.some(c => c[0] === "insert")).calls.find(c => c[0] === "insert")[1]
  assert.equal(savedAttempt.time_taken, 13)
  assert.equal(savedResult.time_taken, 13)
  assert.equal(savedResult.correct_answers, 1)
  const forward = fs.readFileSync("scripts/security/2026-12-18-phase-2-hardening.sql", "utf8")
  const rollback = fs.readFileSync("scripts/security/2026-12-18-phase-2-rollback.sql", "utf8")
  for (const table of ["blogs","exam_categories","exams","questions","study_materials","subjects","test_attempts","test_results","tests","topics","user_answers"]) {
    assert(forward.includes("ALTER TABLE public." + table + " ENABLE ROW LEVEL SECURITY"))
    assert(rollback.includes("ALTER TABLE public." + table + " DISABLE ROW LEVEL SECURITY"))
  }
  assert(!/public\.(users|sessions)\b/.test(forward + rollback))
  assert(!/\b(DELETE FROM|TRUNCATE TABLE|DROP TABLE)\b/i.test(forward + rollback))
  console.log("Database security checks passed: role gates, ownership, server scoring, reversible non-auth table migration.")
}
main().catch(error => { console.error(error); process.exitCode = 1 })
