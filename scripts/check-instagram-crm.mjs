import assert from "node:assert/strict"
import {createHmac} from "node:crypto"
import {verifySignature,normalizeEvents,dmWindow,privateWindow,requestedTest,unifiedGraphUrl,assignedAccountMatches,unifiedProfile,recentOwnedComments} from "../lib/instagram-events.mjs"
const raw=Buffer.from("{}"),secret="test-only",signature="sha256="+createHmac("sha256",secret).update(raw).digest("hex")
assert.equal(verifySignature(raw,signature,secret),true)
assert.equal(verifySignature(Buffer.from("tampered"),signature,secret),false)
assert.equal(verifySignature(raw,"sha256=bad",secret),false)
const now=Date.now(), stamp=Math.floor(now/1000)
const message={sender:{id:"456"},recipient:{id:"123"},timestamp:now,message:{mid:"m_123",text:"CET"}}
const payload={object:"instagram",entry:[{id:"123",time:stamp,messaging:[message,{...message,message:{...message.message,is_echo:true}},{...message,recipient:{id:"999"}}],changes:[{field:"comments",value:{from:{id:"456",username:"example"},comment_id:"654",text:"CET",media:{id:"789"}}},{field:"mentions",value:{media_id:"789",comment_id:"333"}}]},{id:"999",messaging:[message]}]}
const events=normalizeEvents(payload,"123")
assert.deepEqual(events.map(e=>e.kind),["dm","comment","mention"])
assert.equal(events[0].actor,events[1].actor)
assert.equal(events[2].actor,null)
assert.equal(events[1].external,"654")
assert.equal(normalizeEvents({object:"instagram",entry:[{id:"123",time:stamp,changes:[{field:"comments",value:{from:{id:"456"},comment_id:"321",media:{id:"789",ad_id:"880"}}}]}]},"123").length,0)
assert.equal(dmWindow(new Date(now-23*3600000).toISOString(),now),true)
assert.equal(dmWindow(new Date(now-24*3600000).toISOString(),now),false)
assert.equal(privateWindow(new Date(now-7*86400000).toISOString(),now),false)
assert.equal(dmWindow(new Date(now+1).toISOString(),now),false)
assert.equal(requestedTest(" CET "),true)
assert.equal(requestedTest("do not send me CET"),false)
console.log("Instagram webhook signature, event filtering, reply window and keyword checks passed.")

const url=unifiedGraphUrl("v27.0","123/messages");
assert.equal(url.href,"https://graph.facebook.com/v27.0/123/messages");
assert.throws(()=>unifiedGraphUrl("v27.0","../evil"));
assert.throws(()=>unifiedGraphUrl("v27.0","https://other.example"));
assert.throws(()=>unifiedGraphUrl("invalid","123"));
const identity={client_business_id:"999"};
const assigned={data:[{id:"123",username:"cet__test"},{id:"456",username:"other"}]};
assert.equal(assignedAccountMatches(identity,assigned,"999","123"),true);
assert.equal(assignedAccountMatches(identity,assigned,"111","123"),false);
assert.equal(assignedAccountMatches(identity,assigned,"999","456"),false);
assert.equal(assignedAccountMatches(identity,{}, "999","123"),false);
assert.equal(unifiedProfile({id:"123",username:"CET__TEST",followers_count:42},"123").followers,42);
assert.equal(unifiedProfile({id:"456",username:"cet__test"},"123"),null);
console.log("Unified Login host, business/account allowlist and comment_id fixtures passed.");

const sampleComment={id:"321",from:{id:"456",username:"example"},timestamp:new Date(now-1000).toISOString(),text:"test comment"};
const synced=recentOwnedComments({data:[{id:"789",media_product_type:"FEED",comments:{data:[sampleComment,{...sampleComment,id:"322",from:{id:"123"}},{...sampleComment,id:"323",timestamp:new Date(now-8*86400000).toISOString()},{...sampleComment,id:"324",from:{username:"no_id"}},{...sampleComment,id:"325",hidden:true}]}}]},"123",now);
assert.equal(synced.events.length,1);
assert.equal(synced.events[0].external,"321");
assert.equal(synced.events[0].actor,"456");
assert.equal(synced.events[0].kind,"comment");
assert.equal(recentOwnedComments({data:[{id:"789",media_product_type:"AD",comments:{data:[sampleComment]}}]},"123",now).events.length,0);
console.log("Owned-media recent comment sync checks passed.");
