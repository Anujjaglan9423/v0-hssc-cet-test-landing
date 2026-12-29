import assert from "node:assert/strict"
import {createHmac} from "node:crypto"
import {verifySignature,normalizeEvents,dmWindow,privateWindow,requestedTest} from "../lib/instagram-events.mjs"
const raw=Buffer.from("{}"),secret="test-only",signature="sha256="+createHmac("sha256",secret).update(raw).digest("hex")
assert.equal(verifySignature(raw,signature,secret),true)
assert.equal(verifySignature(Buffer.from("tampered"),signature,secret),false)
assert.equal(verifySignature(raw,"sha256=bad",secret),false)
const now=Date.now(), stamp=Math.floor(now/1000)
const message={sender:{id:"456"},recipient:{id:"123"},timestamp:now,message:{mid:"m_123",text:"CET"}}
const payload={object:"instagram",entry:[{id:"123",time:stamp,messaging:[message,{...message,message:{...message.message,is_echo:true}},{...message,recipient:{id:"999"}}],changes:[{field:"comments",value:{from:{id:"456",username:"example"},id:"654",text:"CET",media:{id:"789"}}},{field:"mentions",value:{media_id:"789",comment_id:"333"}}]},{id:"999",messaging:[message]}]}
const events=normalizeEvents(payload,"123")
assert.deepEqual(events.map(e=>e.kind),["dm","comment","mention"])
assert.equal(events[0].actor,events[1].actor)
assert.equal(events[2].actor,null)
assert.equal(dmWindow(new Date(now-23*3600000).toISOString(),now),true)
assert.equal(dmWindow(new Date(now-24*3600000).toISOString(),now),false)
assert.equal(privateWindow(new Date(now-7*86400000).toISOString(),now),false)
assert.equal(dmWindow(new Date(now+1).toISOString(),now),false)
assert.equal(requestedTest(" CET "),true)
assert.equal(requestedTest("do not send me CET"),false)
console.log("Instagram webhook signature, event filtering, reply window and keyword checks passed.")
