import { config, db, maybeAutoReply } from "@/lib/instagram-crm"
import { normalizeEvents, verifySignature } from "@/lib/instagram-events.mjs"
import { timingSafeEqual } from "node:crypto"
export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export async function GET(request:Request){
 if(!config())return new Response("Unavailable",{status:503})
 const p=new URL(request.url).searchParams
 const token=Buffer.from(p.get("hub.verify_token")??""), expected=Buffer.from(process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN??"")
 if(p.get("hub.mode")!=="subscribe"||token.length!==expected.length||!timingSafeEqual(token,expected))return new Response("Forbidden",{status:403})
 return new Response(p.get("hub.challenge")??"",{headers:{"Content-Type":"text/plain"}})
}
export async function POST(request:Request){
 const c=config()
 if(!c)return new Response("Unavailable",{status:503})
 // Limit raw bytes before parsing; never log request bodies or credentials.
 const reader=request.body?.getReader()
 if(!reader)return new Response("Bad request",{status:400})
 const parts:Uint8Array[]=[];let size=0
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>512000){await reader.cancel();return new Response("Too large",{status:413})}parts.push(value)}
 const raw=Buffer.concat(parts)
 if(!verifySignature(raw,request.headers.get("x-hub-signature-256"),process.env.INSTAGRAM_APP_SECRET))return new Response("Forbidden",{status:403})
 let payload:unknown
 try{payload=JSON.parse(raw.toString("utf8"))}catch{return new Response("Invalid JSON",{status:400})}
 try{
  const events=normalizeEvents(payload,c.account)
  for(const event of events){
   const {data,error}=await db().rpc("instagram_ingest",{p_account:event.account,p_actor:event.actor,p_username:event.username,p_kind:event.kind,p_external:event.external,p_body:event.body,p_media:event.media,p_at:event.at})
   if(error)throw new Error("Ingest failed")
   if(data)await maybeAutoReply(data,event.kind,event.body).catch(()=>{})
  }
  return new Response("OK")
 }catch{return new Response("Retry later",{status:503})}
}
