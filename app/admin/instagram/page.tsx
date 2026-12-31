import { requireAdmin } from "@/lib/auth"
import { config, db } from "@/lib/instagram-crm"
import { InstagramPanel } from "./panel"
export const dynamic="force-dynamic"
export default async function InstagramPage({searchParams}:{searchParams:Promise<{page?:string;status?:string}>}){
 await requireAdmin()
 const c=config(), params=await searchParams
 const page=Math.max(1,Math.min(10000,Number.parseInt(params.page??"1",10)||1))
 const status=["new","replied","follow_up","converted","closed"].includes(params.status??"")?params.status!:"all"
 if(!c)return <InstagramPanel enabled={false} leads={[]} mentions={[]} totals={null} page={1} status="all" count={0}/>
 try{
  const client=db()
  let list=client.from("instagram_leads").select("id,username,status,last_seen_at,last_dm_at",{count:"exact"}).eq("account_id",c.account)
  if(status!=="all")list=list.eq("status",status)
  const [leads,mentions,all,pending,converted]=await Promise.all([
    list.order("last_seen_at",{ascending:false}).order("id").range((page-1)*25,page*25-1),
    client.from("instagram_events").select("id,kind,body,media_id,occurred_at").eq("account_id",c.account).eq("kind","mention").order("occurred_at",{ascending:false}).limit(25),
    client.from("instagram_leads").select("id",{count:"exact",head:true}).eq("account_id",c.account),
    client.from("instagram_leads").select("id",{count:"exact",head:true}).eq("account_id",c.account).in("status",["new","follow_up"]),
    client.from("instagram_leads").select("id",{count:"exact",head:true}).eq("account_id",c.account).eq("status","converted"),
  ])
  if([leads,mentions,all,pending,converted].some(r=>r.error))throw new Error()
  const ids=(leads.data??[]).map(l=>l.id)
  const activity=ids.length?await client.from("instagram_events").select("id,lead_id,kind,body,occurred_at,instagram_replies(id,mode,status,body)").eq("account_id",c.account).in("lead_id",ids).order("occurred_at",{ascending:false}).limit(250):{data:[],error:null}
  if(activity.error)throw new Error()
  return <InstagramPanel enabled leads={(leads.data??[]).map(l=>({...l,events:(activity.data??[]).filter(e=>e.lead_id===l.id)}))} mentions={mentions.data??[]} totals={{all:all.count??0,pending:pending.count??0,converted:converted.count??0}} page={page} status={status} count={leads.count??0}/>
 }catch{
  return <div className="rounded-xl border bg-card p-6"><h1 className="text-2xl font-bold">Instagram Leads</h1><p className="mt-2 text-sm text-muted-foreground">CRM storage is unavailable. Apply the reviewed migration in the correct database before enabling this integration.</p></div>
 }
}
