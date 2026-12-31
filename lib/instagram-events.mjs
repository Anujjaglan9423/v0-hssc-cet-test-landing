import { createHmac, timingSafeEqual } from "node:crypto";
export function verifySignature(raw, signature, secret) {
  if (!secret || typeof signature !== "string" || !/^sha256=[a-f0-9]{64}$/.test(signature)) return false;
  const expected = createHmac("sha256", secret).update(raw).digest();
  return timingSafeEqual(expected, Buffer.from(signature.slice(7), "hex"));
}
const id = x => typeof x === "string" && /^[\w.:=+\/-]{1,256}$/.test(x) ? x : null;
const text = x => typeof x === "string" ? x.slice(0,4000) : null;
const time = x => {
  const n = Number(x);
  if (!Number.isFinite(n) || n <= 0) return null;
  const ms = n < 1e12 ? n*1000 : n;
  if (ms > Date.now()+60000 || ms < 1e12) return null;
  return new Date(ms).toISOString();
};
export function normalizeEvents(payload, account) {
  if (payload?.object !== "instagram" || !Array.isArray(payload.entry)) return [];
  const result = [];
  for (const entry of payload.entry) {
    if (entry?.id !== account) continue;
    for (const m of Array.isArray(entry.messaging) ? entry.messaging : []) {
      const actor = id(m?.sender?.id), external = id(m?.message?.mid), at = time(m?.timestamp);
      if (!actor || actor === account || m?.recipient?.id !== account || !external || !at || m.message.is_echo || m.message.is_deleted) continue;
      const kind = m.message.reply_to?.story ? "story_reply" : m.message.attachments?.some?.(a=>a?.type==="story_mention") ? "story_mention" : "dm";
      result.push({account,actor,username:null,kind,external,body:text(m.message.text),media:null,at});
    }
    for (const change of Array.isArray(entry.changes) ? entry.changes : []) {
      const v=change?.value, at=time(entry.time);
      if (!v || !at) continue;
      if (change.field==="comments") {
        const actor=id(v.from?.id), external=id(v.comment_id??v.id), media=id(v.media?.id);
        if (!actor || actor===account || !external || !media || v.media?.ad_id || v.media?.media_product_type==="AD" || v.verb==="remove") continue;
        result.push({account,actor,username:text(v.from?.username)?.slice(0,100)??null,kind:"comment",external,body:text(v.text),media,at});
      } else if (change.field==="mentions") {
        const media=id(v.media_id), comment=id(v.comment_id);
        if (!media && !comment) continue;
        result.push({account,actor:null,username:null,kind:"mention",external:comment??media,body:null,media,at});
      }
    }
  }
  return result;
}
export function dmWindow(at, now=Date.now()) {
  const ms=Date.parse(at??"");
  return Number.isFinite(ms) && ms<=now && now-ms<24*60*60*1000;
}
export function privateWindow(at, now=Date.now()) {
  const ms=Date.parse(at??"");
  return Number.isFinite(ms) && ms<=now && now-ms<7*24*60*60*1000;
}
export function requestedTest(body) {
 return typeof body==="string" && /^(cet|mock test|free mock test|syllabus)$/i.test(body.trim());
}

export function unifiedGraphUrl(version,path) {
 if (!/^v\d+\.\d+$/.test(version) || !/^[\w-]+(?:\/[\w-]+)*$/.test(path)) throw new Error("Invalid Graph request");
 return new URL("https://graph.facebook.com/"+version+"/"+path);
}
export function assignedAccountMatches(identity,assigned,business,account) {
 return identity?.client_business_id===business && Array.isArray(assigned?.data) &&
  assigned.data.some(a=>a?.id===account && typeof a.username==="string" && a.username.toLowerCase()==="cet__test");
}
export function unifiedProfile(profile,account) {
 if(profile?.id!==account || typeof profile.username!=="string" || profile.username.toLowerCase()!=="cet__test")return null;
 return {username:profile.username,followers:typeof profile.followers_count==="number"?profile.followers_count:null,media:typeof profile.media_count==="number"?profile.media_count:null};
}

/** Bounded, owned-media comment sync; never guess a missing identity or timestamp. */
export function recentOwnedComments(media, account, now=Date.now()) {
 const events=[];
 if(!Array.isArray(media?.data)) return {events,posts:0,limited:true};
 let limited=Boolean(media.paging?.next);
 const posts=media.data.slice(0,25);
 for(const post of posts){
   if(!/^\d+$/.test(post?.id??"") || !["FEED","REELS"].includes(post.media_product_type))continue;
   if(post.comments?.paging?.next || (post.comments_count>0&&!Array.isArray(post.comments?.data)))limited=true;
   for(const c of (Array.isArray(post.comments?.data)?post.comments.data:[]).slice(0,10)){
    const actor=c?.from?.id, stamp=Date.parse(c?.timestamp??"");
    if(!/^\d+$/.test(c?.id??"") || !/^\d+$/.test(actor??"") || actor===account || c.hidden===true || c?.from?.username?.toLowerCase?.()==="cet__test" || !Number.isFinite(stamp) || stamp>now || now-stamp>=7*86400000)continue;
    events.push({account,actor,username:text(c.from.username)?.slice(0,100)??null,kind:"comment",external:c.id,body:text(c.text),media:post.id,at:new Date(stamp).toISOString()});
   }
 }
 return {events,posts:posts.length,limited};
}
