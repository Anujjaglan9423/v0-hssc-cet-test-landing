const assert = require("node:assert/strict")
const fs = require("node:fs")
const vm = require("node:vm")
const ts = require("typescript")
function load(path, dependencies = {}) {
  const code = ts.transpileModule(fs.readFileSync(path, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
  const module = { exports: {} }
  vm.runInNewContext(code, { module, exports: module.exports, require: name => ["node:crypto","node:net"].includes(name) ? require(name) : dependencies[name] ?? (() => { throw Error("Unexpected dependency: " + name) })(), Buffer, Date, URL, setTimeout, process: { env }, console })
  return module.exports
}
const env = { CET_ADMIN_EMAIL: "admin@example.test", CET_AUTH_RATE_LIMIT_KEY: "ab".repeat(32), VERCEL: "1" }
const crypto = load("lib/auth-crypto.ts")
const identity = load("lib/auth-identity.ts")
let users = [], sessions = [], cookie, cookieOptions, failSession = false, failedUpgrade = false
let reviewed = new Set(), resetCodes = new Map(), messages = [], pendingMail = [], mailReady = true
let id = 0, dbQueries = 0, rpcResult = { data: true, error: null }, rpcCalls = [], forwarded = "192.0.2.10"
const rate = load("lib/auth-rate-limit.ts", {
  "server-only": {},
  "next/headers": { headers: async () => ({ get: () => forwarded }) },
})
const publicUser = (u) => { const { password_hash, ...rest } = u; return rest }
function db() {
  return {
    async rpc(name, args) {
      rpcCalls.push({ name, args })
      if (name === "cet_issue_session") {
        const owner = users.find(u => u.id === args.p_user_id)
        if (failSession || !owner || owner.auth_version !== args.p_expected_version) return { data: false, error: null }
        sessions.push({ user_id: owner.id, token: args.p_token_digest, expires_at: args.p_expires_at })
        return { data: true, error: null }
      }
      if (name === "cet_request_password_reset") {
        const owner = users.find(u => u.email === args.p_email && u.role === "student" && reviewed.has(u.id))
        if (!owner) return { data: false, error: null }
        resetCodes.set(owner.id, { digest: args.p_token_digest, expires: Date.now()+900000 })
        return { data: true, error: null }
      }
      if (name === "cet_complete_password_reset") {
        const owner = users.find(u => u.email === args.p_email && u.role === "student" && reviewed.has(u.id))
        const code = owner && resetCodes.get(owner.id)
        if (!code || code.expires <= Date.now() || code.digest !== args.p_token_digest) return { data: false, error: null }
        resetCodes.delete(owner.id); owner.password_hash = args.p_password_hash; owner.auth_version++
        sessions = sessions.filter(v => v.user_id !== owner.id)
        return { data: true, error: null }
      }
      return rpcResult
    },
    from(table) {
      dbQueries++
      const rows = table === 'users' ? users : sessions
      let op = 'select', payload, fields = '', filters = []
      const query = {
        select(v) { fields = v; return query },
        eq(k, v) { assert.notEqual(k, 'password_hash'); filters.push(r => r[k] === v); return query },
        is(k, v) { filters.push(r => (r[k] ?? null) === v); return query },
        gt(k, v) { filters.push(r => r[k] > v); return query },
        insert(v) { op = 'insert'; payload = v; return query },
        update(v) { op = 'update'; payload = v; return query },
        delete() { op = 'delete'; return query },
        single() { return run() },
        maybeSingle() { return run() },
        then(resolve, reject) { return run().then(resolve, reject) },
      }
      async function run() {
        let selected = rows.filter(r => filters.every(f => f(r)))
        if (op === 'insert') {
          if (table === 'sessions' && failSession) return { error: { code: 'failed' } }
          const entry = { auth_version: 0, ...payload, id: String(++id), created_at: new Date().toISOString() }
          rows.push(entry); selected = [entry]
        } else if (op === 'update') {
          if (failedUpgrade) return { data: null, error: null }
          selected.forEach(r => Object.assign(r, payload))
        } else if (op === 'delete') {
          for (const r of selected) rows.splice(rows.indexOf(r), 1)
        }
        const row = selected[0]
        let data = row ? { ...row } : null
        if (data && fields.includes("user:users")) {
          data = { expires_at: data.expires_at, user: publicUser(users.find(u => u.id === data.user_id)) }
        } else if (data && fields && !fields.includes('password_hash')) {
          delete data.password_hash
        }
        return { data, error: null }
      }
      return query
    },
  }
}
const auth = load("lib/auth.ts", {
  "@/lib/auth-crypto": crypto,
  "@/lib/auth-identity": identity,
  "@/lib/auth-rate-limit": rate,
  "@/lib/supabase/server": { createAdminClient: db },
  "next/headers": { cookies: async () => ({
    get: () => cookie ? { value: cookie } : undefined,
    set: (key, value, options) => { cookie = value; cookieOptions = options },
    delete: () => { cookie = undefined },
  }) },
  react: { cache: fn => fn },
  "next/navigation": { redirect: url => { throw Error("redirect:" + url) }, unstable_rethrow: () => {} },
})
const recovery = load("lib/password-reset.ts", {
  "@/lib/auth-crypto": crypto,
  "@/lib/auth-identity": identity,
  "@/lib/auth-rate-limit": rate,
  "@/lib/supabase/server": { createAdminClient: db },
  "@/lib/student-communication-mail": { hasConfirmationMailer: () => mailReady, sendCETTestEmail: async mail => messages.push(mail) },
  "next/server": { after: fn => pendingMail.push(fn) },
})
async function flushMail() { while (pendingMail.length) await pendingMail.shift()() }
async function main() {
  const hash = await crypto.hashPassword("Test Password 123")
  assert.ok(crypto.isPasswordHash(hash)); assert.notEqual(hash, await crypto.hashPassword("Test Password 123"))
  assert.equal(await crypto.verifyPassword("Test Password 123", hash), true)
  assert.equal(await crypto.verifyPassword("wrong", hash), false)
  assert.equal(await crypto.verifyPassword("scrypt-v1$bad", "scrypt-v1$bad", true), false)
  assert.equal(await crypto.verifyPassword("old", "old", false), false)
  assert.equal(crypto.sessionTokenDigest("old-token"), null)
  assert.notEqual(crypto.generateSessionToken(), crypto.generateSessionToken())
  assert.equal(await auth.getCurrentUser(), null)
  // Rate guard runs before lookup, hashing, session writes, and account creation.
  let before = dbQueries
  delete env.CET_AUTH_RATE_LIMIT_KEY
  assert.equal((await auth.loginUser("student@example.test", "arbitrary-password")).success, false)
  assert.equal(dbQueries, before)
  env.CET_AUTH_RATE_LIMIT_KEY = "ab".repeat(32)
  rpcResult = { data: false, error: null }
  assert.match((await auth.loginUser("student@example.test", "arbitrary-password")).message, /Too many/)
  assert.match((await auth.signupUser("Student", "student@example.test", "arbitrary-password")).message, /Too many/)
  assert.equal(dbQueries, before)
  rpcResult = { data: null, error: { code: "missing_rpc" } }
  assert.match((await auth.loginUser("student@example.test", "arbitrary-password")).message, /temporarily unavailable/)
  assert.equal(dbQueries, before)
  rpcResult = { data: "true", error: null }
  assert.equal(await rate.checkAuthRateLimit(db(), "login", "student@example.test"), "unavailable")
  rpcResult = { data: true, error: null }
  assert.equal(await rate.checkAuthRateLimit(db(), "login", "student@example.test"), "allowed")
  const request = rpcCalls.at(-1)
  assert.equal(request.name, "cet_take_auth_attempt")
  assert.match(request.args.p_account_key, /^[a-f0-9]{64}$/)
  assert.match(request.args.p_client_key, /^[a-f0-9]{64}$/)
  assert.ok(!JSON.stringify(request).includes("student@example.test"))
  assert.ok(!JSON.stringify(request).includes(forwarded))
  await rate.checkAuthRateLimit(db(), "login", "another@example.test")
  assert.equal(rpcCalls.at(-1).args.p_client_key, request.args.p_client_key)
  assert.notEqual(rpcCalls.at(-1).args.p_account_key, request.args.p_account_key)
  await rate.checkAuthRateLimit(db(), "signup", "student@example.test")
  assert.notEqual(rpcCalls.at(-1).args.p_client_key, request.args.p_client_key)
  forwarded = "192.0.2.10, 192.0.2.11"
  await rate.checkAuthRateLimit(db(), "login", "student@example.test")
  const invalidClient = rpcCalls.at(-1).args.p_client_key
  forwarded = null
  await rate.checkAuthRateLimit(db(), "login", "student@example.test")
  assert.equal(rpcCalls.at(-1).args.p_client_key, invalidClient)
  forwarded = "2001:db8:0:0:0:0:0:1"
  await rate.checkAuthRateLimit(db(), "login", "student@example.test")
  const ipv6 = rpcCalls.at(-1).args.p_client_key
  forwarded = "2001:db8::1"
  await rate.checkAuthRateLimit(db(), "login", "student@example.test")
  assert.equal(rpcCalls.at(-1).args.p_client_key, ipv6)
  env.VERCEL = "0"
  await rate.checkAuthRateLimit(db(), "login", "student@example.test")
  assert.equal(rpcCalls.at(-1).args.p_client_key, invalidClient)
  env.VERCEL = "1"; forwarded = "192.0.2.10"
  assert.equal((await auth.signupUser("Student", "student@example.test", "short")).success, false)
  assert.equal((await auth.signupUser("Student", "student@example.test", "New Password 123")).success, true)
  assert.ok(crypto.isPasswordHash(users[0].password_hash))
  assert.equal(cookieOptions.httpOnly, true); assert.equal(cookieOptions.secure, true)
  assert.equal(sessions[0].token, crypto.sessionTokenDigest(cookie)); assert.notEqual(sessions[0].token, cookie)
  assert.equal((await auth.getCurrentUser()).role, "student")
  assert.equal(Object.hasOwn(await auth.getCurrentUser(), "password_hash"), false)
  await assert.rejects(auth.requireAdmin(), /redirect:\/student/)
  const originalToken = cookie; cookie = sessions[0].token
  assert.equal(await auth.getCurrentUser(), null); cookie = originalToken
  await auth.logoutUser(); assert.equal(sessions.length, 0); assert.equal(cookie, undefined)
  assert.equal((await auth.loginUser("student@example.test", "incorrect")).success, false)
  assert.equal((await auth.loginUser("student@example.test", "New Password 123")).success, true)
  sessions[0].expires_at = "2000-01-01T00:00:00.000Z"
  assert.equal(await auth.getCurrentUser(), null)
  cookie = undefined
  failSession = true; assert.equal((await auth.loginUser("student@example.test", "New Password 123")).success, false); assert.equal(cookie, undefined); failSession = false
  users.push({ id: "legacy", email: "legacy@example.test", role: "student", auth_version: 0, full_name: "Legacy", password_hash: "old-fixture-password" })
  failedUpgrade = true; assert.equal((await auth.loginUser("legacy@example.test", "old-fixture-password")).success, false); failedUpgrade = false
  assert.equal((await auth.loginUser("legacy@example.test", "old-fixture-password")).success, true)
  assert.ok(crypto.isPasswordHash(users.find(u => u.id === "legacy").password_hash))
  await auth.logoutUser()
  users.push({ id: "admin", email: env.CET_ADMIN_EMAIL, role: "admin", auth_version: 0, full_name: "Admin", password_hash: "old-admin-fixture" })
  users.push({ id: "imposter", email: "other@example.test", role: "admin", auth_version: 0, full_name: "Imposter", password_hash: "old-admin-fixture" })
  env.CET_ADMIN_PASSWORD_HASH = await crypto.hashPassword("Rotated Admin 123!")
  assert.equal((await auth.loginUser(env.CET_ADMIN_EMAIL, "old-admin-fixture")).success, false)
  assert.equal((await auth.loginUser("other@example.test", "old-admin-fixture")).success, false)
  assert.equal((await auth.loginUser(env.CET_ADMIN_EMAIL, "Rotated Admin 123!")).success, true)
  assert.equal((await auth.requireAdmin()).id, "admin")
  await assert.rejects(auth.requireStudent(), /redirect:\/admin/)
  assert.ok(crypto.isPasswordHash(users.find(u => u.id === "admin").password_hash))
  await auth.logoutUser(); assert.equal(await auth.getCurrentUser(), null)
  assert.equal((await auth.signupUser("Admin", env.CET_ADMIN_EMAIL, "New Password 123")).success, false)
  // Recovery is disabled until expressly configured; no real mailer is used.
  const disabled = await recovery.requestPasswordReset("student@example.test")
  assert.equal(messages.length, 0); assert.equal(pendingMail.length, 0)
  env.CET_PASSWORD_RESET_ENABLED = "true"
  const unreviewed = await recovery.requestPasswordReset("student@example.test")
  assert.equal(unreviewed.message, disabled.message)
  await flushMail(); assert.equal(messages.length, 0)
  const originalStudent = users.find(u => u.email === "student@example.test")
  reviewed.add(originalStudent.id)
  const notKnown = await recovery.requestPasswordReset("absent@example.test")
  assert.equal(notKnown.message, disabled.message)
  const adminReset = await recovery.requestPasswordReset(env.CET_ADMIN_EMAIL)
  assert.equal(adminReset.message, disabled.message)
  await flushMail(); assert.equal(messages.length, 0)
  mailReady = false
  await recovery.requestPasswordReset(originalStudent.email); await flushMail(); assert.equal(messages.length, 0)
  mailReady = true
  rpcResult = {data:false,error:null}
  await recovery.requestPasswordReset(originalStudent.email); await flushMail(); assert.equal(messages.length, 0)
  rpcResult = {data:true,error:null}
  await recovery.requestPasswordReset("student@example.test,other@example.test")
  await flushMail(); assert.equal(messages.length, 0)
  assert.equal((await auth.loginUser(originalStudent.email, "New Password 123")).success,true)
  const oldCookie = cookie, staleVersion = originalStudent.auth_version
  const issued = await recovery.requestPasswordReset(originalStudent.email)
  assert.equal(issued.message, disabled.message)
  assert.equal(messages.length, 0); await flushMail(); assert.equal(messages.length,1)
  const mail = messages[0]
  assert.equal(mail.to, originalStudent.email)
  const code1 = mail.text.match(/r1\.[A-Za-z0-9_-]{43}/)[0]
  assert.equal(resetCodes.get(originalStudent.id).digest,crypto.passwordResetDigest(code1))
  assert.ok(!mail.text.includes("reset-password?"))
  assert.ok(!JSON.stringify(rpcCalls.filter(r=>r.name==="cet_request_password_reset")).includes(code1))
  await recovery.requestPasswordReset(originalStudent.email); await flushMail()
  const code2 = messages[1].text.match(/r1\.[A-Za-z0-9_-]{43}/)[0]
  assert.notEqual(code1,code2)
  assert.equal((await recovery.completePasswordReset(originalStudent.email, code1, "New Secure Pass 456!")).success,false)
  assert.equal((await recovery.completePasswordReset("other@example.test", code2, "New Secure Pass 456!")).success,false)
  assert.equal((await recovery.completePasswordReset(originalStudent.email, code2, "short")).success,false)
  resetCodes.get(originalStudent.id).expires=Date.now()-1
  assert.equal((await recovery.completePasswordReset(originalStudent.email, code2, "New Secure Pass 456!")).success,false)
  await recovery.requestPasswordReset(originalStudent.email); await flushMail()
  const code3=messages[2].text.match(/r1\.[A-Za-z0-9_-]{43}/)[0]
  assert.equal((await recovery.completePasswordReset(originalStudent.email, code3, "New Secure Pass 456!")).success,true)
  assert.equal((await recovery.completePasswordReset(originalStudent.email, code3, "Other Secure Pass 789!")).success,false)
  cookie=oldCookie; assert.equal(await auth.getCurrentUser(),null)
  assert.equal((await db().rpc("cet_issue_session",{p_user_id:originalStudent.id,p_expected_version:staleVersion,p_token_digest:crypto.sessionTokenDigest(crypto.generateSessionToken()),p_expires_at:new Date(Date.now()+60000).toISOString()})).data,false)
  assert.equal((await auth.loginUser(originalStudent.email, "New Password 123")).success,false)
  assert.equal((await auth.loginUser(originalStudent.email, "New Secure Pass 456!")).success,true)
  assert.equal(Object.hasOwn(await auth.getCurrentUser(),"auth_version"),false)
  console.log("Password reset fixtures passed: feature gate, reviewed identity, generic response, rate guard, deferred mock mail, digest-only, rotation/expiry/single-use, revocation and stale session issuance.")
  console.log("Auth security fixture tests passed: hashing, legacy upgrade/CAS, rotated admin, role gating, cookie/session storage/expiry/logout, DB failure, rate-limit fail-closed and privacy-safe keys, and anonymous access.")
}
main().catch(e => { console.error(e); process.exitCode = 1 })
