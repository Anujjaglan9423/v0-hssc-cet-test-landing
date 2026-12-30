import "server-only"
import { createProtectedDataClient } from "@/lib/supabase/protected-data"
import { dmWindow, privateWindow, requestedTest, unifiedGraphUrl, assignedAccountMatches, unifiedProfile } from "@/lib/instagram-events.mjs"
import { createHash, randomBytes } from "node:crypto"

export function config() {
 const account=process.env.INSTAGRAM_ACCOUNT_ID, token=process.env.INSTAGRAM_ACCESS_TOKEN, version=process.env.INSTAGRAM_GRAPH_VERSION, business=process.env.INSTAGRAM_BUSINESS_ID
 if (process.env.INSTAGRAM_CRM_ENABLED!=="true" || !account || !/^\d+$/.test(account) || !business || !/^\d+$/.test(business) || !token || !version || !/^v\d+\.\d+$/.test(version) || !process.env.INSTAGRAM_APP_SECRET || !process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN) return null
 return {account,token,version,business}
}
export const db=()=>createProtectedDataClient()
export const hash=(value:string)=>createHash("sha256").update(value).digest("hex")
export async function graph(path:string, params?:Record<string,string>, body?:object) {
 const c=config()
 if (!c || !/^[\w/.-]+$/.test(path)) throw new Error("Instagram unavailable")
 const url=unifiedGraphUrl(c.version,path)
 for(const [k,v] of Object.entries(params??{})) url.searchParams.set(k,v)
 const response=await fetch(url,{method:body?"POST":"GET",headers:{Authorization:"Bearer "+c.token,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store",redirect:"error",signal:AbortSignal.timeout(8000)})
 if(!response.ok) return null
 return await response.json()
}
export async function verifyAccount(){
 const c=config()
 if(!c)return null
 // Unified Login /me is the business integration system user, not Instagram.
 const [identity,assigned]=await Promise.all([
  graph("me",{fields:"client_business_id"}),
  graph("me/assigned_instagram_accounts",{fields:"id,username",limit:"100"}),
 ])
 if(!assignedAccountMatches(identity,assigned,c.business,c.account))return null
 const p=await graph(c.account,{fields:"id,username,followers_count,media_count"})
 return unifiedProfile(p,c.account)
}
export async function insights(){
 const profile=await verifyAccount()
 if(!profile)return null
 const c=config()!
 const [media,reach,messages,comments,subscriptions]=await Promise.all([
  graph(c.account+"/media",{fields:"id,like_count,comments_count",limit:"25"}),
  graph(c.account+"/insights",{metric:"reach",period:"day",metric_type:"total_value"}),
  graph(c.account+"/conversations",{limit:"1"}),
  graph(c.account+"/media",{fields:"id,comments.limit(1){id}",limit:"1"}),
  graph(c.account+"/subscribed_apps"),
 ])
 const items=Array.isArray(media?.data)?media.data:[]
 return { ...profile, mediaAccess:!!media, messagesAccess:!!messages, commentsAccess:!!comments, insightsAccess:!!reach, subscriptionReadAccess:Array.isArray(subscriptions?.data), sampledPosts:items.length, likes:media?items.reduce((n:number,x:{like_count?:number})=>n+(x.like_count??0),0):null, comments:media?items.reduce((n:number,x:{comments_count?:number})=>n+(x.comments_count??0),0):null, reach:reach?.data?.[0]?.total_value?.value??null }
}
export async function issueConversionLink(leadId:string){
 const token=randomBytes(32).toString("hex")
 const {error}=await db().from("instagram_conversion_links").insert({lead_id:leadId,token_hash:hash(token),expires_at:new Date(Date.now()+7*86400000).toISOString()})
 if(error)throw new Error("Could not create link")
 return "https://cettest.site/instagram-join#"+token
}
export async function reply(eventId:string, mode:"dm"|"comment"|"private", message:string, automated=false){
 const c=config()
 if(!c || !await verifyAccount()) return "Instagram account not verified."
 if(mode==="comment" && message.includes("/instagram-join#"))return "Attribution links must be sent privately."
 if(!message.trim() || message.length>1000)return "Enter a reply of up to 1,000 characters."
 const client=db()
 const {data:event,error}=await client.from("instagram_events").select("id,kind,external_id,lead_id,occurred_at").eq("id",eventId).eq("account_id",c.account).maybeSingle()
 if(error||!event?.lead_id)return "No replyable event."
 const {data:lead}=await client.from("instagram_leads").select("id,actor_id,last_dm_at,status").eq("id",event.lead_id).eq("account_id",c.account).maybeSingle()
 if(!lead || lead.status==="closed")return "Lead is unavailable or closed."
 if(mode==="dm" && (!["dm","story_reply","story_mention"].includes(event.kind)||!dmWindow(lead.last_dm_at)))return "24-hour DM window is closed."
 if(mode!=="dm" && event.kind!=="comment")return "Only owned-media comments support this reply."
 if(mode==="private"){
  if(!/^\d+$/.test(event.external_id)||!privateWindow(event.occurred_at))return "7-day private reply window is closed."
  const comment=await graph(event.external_id,{fields:"id,timestamp"}).catch(()=>null)
  if(!comment || !privateWindow(comment.timestamp))return "Comment age could not be verified within the 7-day window."
 }
 if(automated && (process.env.INSTAGRAM_AUTO_REPLY!=="true" || mode!=="dm"))return "Automation disabled."
 const {data:claim,error:claimError}=await client.from("instagram_replies").insert({event_id:event.id,lead_id:lead.id,mode,automated,body:message.replace(/(instagram-join#)[a-f0-9]{64}/g,"$1[redacted]"),status:"sending"}).select("id").single()
 if(claimError||!claim)return "Reply already attempted or unavailable. Check Instagram before retrying."
 let accepted=false
 try{
   const payload=mode==="comment"?{message}: {recipient:mode==="private"?{comment_id:event.external_id}:{id:lead.actor_id},message:{text:message}}
   const result=await graph(mode==="comment"?event.external_id+"/replies":c.account+"/messages",undefined,payload)
   accepted=Boolean(result?.id||result?.message_id)
 }catch{/* ambiguous delivery: never automatically retry */}
 const {error:saveError}=await client.from("instagram_replies").update({status:accepted?"accepted":"unverified"}).eq("id",claim.id)
 if(accepted && !saveError)await client.from("instagram_leads").update({status:"replied"}).eq("id",lead.id).eq("status","new")
 return accepted&&!saveError?"Reply accepted by Instagram.":"Delivery unverified. Check Instagram; automatic retry is blocked."
}
export async function maybeAutoReply(eventId:string,kind:string,body:string|null){
 if(process.env.INSTAGRAM_AUTO_REPLY!=="true" || kind!=="dm" || !requestedTest(body))return
 await reply(eventId,"dm","Thanks for your interest in CET TEST! Explore free mock tests and syllabus: https://cettest.site/?utm_source=instagram&utm_medium=dm&utm_campaign=keyword_reply",true)
}
