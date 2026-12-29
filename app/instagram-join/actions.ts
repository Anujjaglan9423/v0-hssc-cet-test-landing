"use server"
import { getCurrentUser } from "@/lib/auth"
import { config, db, hash } from "@/lib/instagram-crm"
export async function linkStudent(token:string,consent:boolean){
 const user=await getCurrentUser()
 if(!user||user.role!=="student")return "Sign in to your student account, then reopen this link."
 if(consent!==true||!config()||typeof token!=="string"||! /^[a-f0-9]{64}$/.test(token))return "Invalid or expired link."
 const {data,error}=await db().rpc("instagram_convert",{p_hash:hash(token),p_student:user.id})
 return !error&&data===true?"Your Instagram enquiry is now linked to your CET TEST student account.":"This link is unavailable, expired or already used."
}
