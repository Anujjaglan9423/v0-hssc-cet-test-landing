"use client"
import {useEffect,useState,useTransition} from "react"
import Link from "next/link"
import {linkStudent} from "./actions"
import {Button} from "@/components/ui/button"
export default function InstagramJoin(){
 const [token,setToken]=useState("")
 const [consent,setConsent]=useState(false)
 const [notice,setNotice]=useState("")
 const [pending,start]=useTransition()
 useEffect(()=>{const value=window.location.hash.slice(1);if(value){setToken(value);history.replaceState(null,"",location.pathname)}},[])
 return <main className="mx-auto max-w-lg p-6 space-y-4"><h1 className="text-2xl font-bold">Connect your CET TEST enquiry</h1><p className="text-sm text-muted-foreground">Link your Instagram enquiry to your signed-in student account so the CET TEST team can track your request. This is optional and does not subscribe you to marketing.</p><p className="text-sm">Not signed in? Open <Link href="/login" target="_blank" rel="noopener noreferrer" className="underline">student login</Link> in another tab, then return here.</p><label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>I agree to link this enquiry to my account.</label><Button disabled={!consent||!token||pending} onClick={()=>start(async()=>{try{setNotice(await linkStudent(token,consent))}catch{setNotice("Unable to link enquiry. Please try again.")}})}>Link account</Button>{notice&&<p role="status" className="text-sm">{notice}</p>}<Link href="/" className="block text-sm underline">Continue without linking</Link></main>
}
