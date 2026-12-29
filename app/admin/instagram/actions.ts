"use server"
import { requireAdmin } from "@/lib/auth"
import { config, db, issueConversionLink, reply, insights } from "@/lib/instagram-crm"
import { revalidatePath } from "next/cache"
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export async function updateLead(id:string,status:string){
 await requireAdmin()
 const c=config()
 if(!c||!uuid.test(id)||!["new","replied","follow_up","closed"].includes(status))return "Invalid request."
 const {error}=await db().from("instagram_leads").update({status}).eq("id",id).eq("account_id",c.account).neq("status","converted")
 revalidatePath("/admin/instagram")
 return error?"Could not update lead.":"Status saved."
}
export async function sendReply(eventId:string,mode:string,body:string){
 await requireAdmin()
 if(!uuid.test(eventId)||!["dm","comment","private"].includes(mode)||typeof body!=="string")return "Invalid request."
 const result=await reply(eventId,mode as "dm"|"comment"|"private",body).catch(()=>"Reply could not be verified.")
 revalidatePath("/admin/instagram")
 return result
}
export async function makeLink(id:string){
 await requireAdmin()
 const c=config()
 if(!c||!uuid.test(id))return null
 const {data}=await db().from("instagram_leads").select("id").eq("id",id).eq("account_id",c.account).neq("status","closed").maybeSingle()
 return data?await issueConversionLink(id).catch(()=>null):null
}
export async function checkInstagram(){
 await requireAdmin()
 return await insights().catch(()=>null)
}

export async function deleteLead(id:string){
 await requireAdmin()
 const c=config()
 if(!c||!uuid.test(id))return "Invalid request."
 const {error}=await db().from("instagram_leads").delete().eq("id",id).eq("account_id",c.account)
 revalidatePath("/admin/instagram")
 return error?"Deletion failed.":"Lead and linked records deleted."
}
export async function resolveUsername(id:string){
 await requireAdmin()
 const c=config()
 if(!c||!uuid.test(id))return "Invalid request."
 const {data}=await db().from("instagram_leads").select("actor_id,last_dm_at").eq("id",id).eq("account_id",c.account).maybeSingle()
 if(!data?.last_dm_at||!/^\d+$/.test(data.actor_id))return "Profile is unavailable."
 const {graph}=await import("@/lib/instagram-crm")
 const profile=await graph(data.actor_id,{fields:"username"}).catch(()=>null)
 if(typeof profile?.username!=="string")return "Instagram did not provide a username."
 const {error}=await db().from("instagram_leads").update({username:profile.username.slice(0,100)}).eq("id",id).eq("account_id",c.account)
 revalidatePath("/admin/instagram")
 return error?"Username could not be saved.":"Username updated."
}
