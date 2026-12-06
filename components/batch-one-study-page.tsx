import Score from "@/components/batch-one-score"
import UKSSSCVerifiedSyllabus from "@/components/uksssc-verified-syllabus"
import BatchOneFactCards from "@/components/batch-one-fact-cards"
import Link from "next/link"
import Navbar from "@/components/footer-link-navbar"
import Footer from "@/components/footer-link-footer"
import Guide from "@/components/batch-one-search-guide"
import { batchOneSearch } from "@/lib/batch-one-search"
import { canonicalUrl, jsonLd, WEBSITE_ID } from "@/lib/seo-metadata"
import districts from "@/lib/haryana-census-districts.json"
import { BookOpen, MapPin, History, Trees, Sprout, Factory, PawPrint, Shield, Clock, Target, Calendar, GraduationCap, FileText, ChevronRight, Landmark, Users, Leaf, Calculator } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Theme = { color: "emerald" | "green" | "slate" | "primary"; titleStart: string; titleAccent: string; badge: string; icon: LucideIcon; stats: { text:string; icon:LucideIcon }[] }
const theme: Record<string, Theme> = {
 "/haryana-gk/district-profile": {color:"emerald",titleStart:"Districts of",titleAccent:"Haryana",badge:"District profiles · official source references",icon:MapPin,stats:[{text:"23 districts",icon:MapPin},{text:"21 Census 2011 district returns",icon:Users},{text:"Hansi · 2025",icon:Calendar}]},
 "/haryana-gk/national-parks": {color:"emerald",titleStart:"National Parks and Wildlife",titleAccent:"Sanctuaries in Haryana",badge:"Haryana GK · protected areas",icon:PawPrint,stats:[{text:"2 national parks",icon:Landmark},{text:"Wildlife sanctuaries",icon:Trees},{text:"Ramsar sites",icon:Leaf}]},
 "/haryana-gk/formation-of-haryana": {color:"primary",titleStart:"Formation of",titleAccent:"Haryana",badge:"Historical heritage · Punjab Reorganisation Act",icon:History,stats:[{text:"1 November 1966",icon:Calendar},{text:"Act 31 of 1966",icon:FileText},{text:"Haryana GK",icon:BookOpen}]},
 "/haryana-gk/forest-resources": {color:"green",titleStart:"Forest Resources of",titleAccent:"Haryana",badge:"Haryana GK · Forest Survey of India",icon:Trees,stats:[{text:"3.65% cover · ISFR 2023",icon:Trees},{text:"1,614.26 km² · 2023",icon:Leaf},{text:"Forest Policy 2006",icon:Landmark}]},
 "/haryana-gk/soil-resources": {color:"primary",titleStart:"Soil Resources of",titleAccent:"Haryana",badge:"Haryana GK · geography",icon:Sprout,stats:[{text:"Alluvial soil",icon:Sprout},{text:"Khadar and Bangar",icon:Leaf},{text:"Soil conservation",icon:Trees}]},
 "/haryana-gk/industries": {color:"slate",titleStart:"Industries in",titleAccent:"Haryana",badge:"Haryana GK · industrial centres",icon:Factory,stats:[{text:"Automobile belt",icon:Factory},{text:"Panipat textiles",icon:Landmark},{text:"Ambala precision engineering",icon:Target}]},
 "/haryana-cet-group-c-syllabus": {color:"primary",titleStart:"Haryana CET",titleAccent:"Group C Syllabus",badge:"HSSC 01/2025 · independent study guide",icon:GraduationCap,stats:[{text:"100 marks",icon:Target},{text:"105 minutes",icon:Clock},{text:"25% Haryana GK",icon:BookOpen}]},
 "/haryana-cet-group-d-syllabus": {color:"primary",titleStart:"Haryana CET",titleAccent:"Group D Syllabus",badge:"HSSC 05/2026 · independent study guide",icon:GraduationCap,stats:[{text:"100 marks",icon:Target},{text:"105 minutes",icon:Clock},{text:"25% Haryana GK",icon:BookOpen}]},
 "/haryana-police-constable-syllabus": {color:"primary",titleStart:"Haryana Police",titleAccent:"Constable Syllabus",badge:"HSSC 01/2026 · independent study guide",icon:Shield,stats:[{text:"97 marks knowledge test",icon:Target},{text:"PMT + PST",icon:Shield},{text:"Up to 3 NCC marks",icon:BookOpen}]},
 "/uksssc-police-constable-syllabus": {color:"primary",titleStart:"UKSSSC Police",titleAccent:"Constable Syllabus",badge:"UKSSSC 84/2026 · independent study guide",icon:Shield,stats:[{text:"100 marks",icon:Target},{text:"120 minutes",icon:Clock},{text:"¼ mark wrong answer penalty",icon:Calculator}]},
 "/uksssc-vdo-syllabus": {color:"primary",titleStart:"UKSSSC VDO",titleAccent:"Village Development Officer Syllabus",badge:"UKSSSC · match the post and notice",icon:GraduationCap,stats:[{text:"Advt. 70/2025",icon:GraduationCap},{text:"20/40/40 marks · Appendix I",icon:Target},{text:"Official syllabus reference",icon:FileText}]},
 "/uksssc-exam-syllabus": {color:"primary",titleStart:"UKSSSC Exam",titleAccent:"Syllabus Guides",badge:"Independent UKSSSC exam guides",icon:GraduationCap,stats:[{text:"Post-wise syllabus",icon:BookOpen},{text:"VDO and Constable",icon:Shield},{text:"Official notices",icon:FileText}]},
}
const palette = {
 emerald:{gradient:"from-emerald-50 dark:from-emerald-950/20",glow:"bg-emerald-500/10",tint:"bg-emerald-500/10",text:"text-emerald-800 dark:text-emerald-300",border:"border-emerald-500/30"},
 green:{gradient:"from-green-500/5",glow:"bg-green-500/10",tint:"bg-green-500/10",text:"text-green-800 dark:text-green-300",border:"border-green-500/30"},
 slate:{gradient:"from-slate-50 dark:from-slate-950/20",glow:"bg-slate-500/10",tint:"bg-slate-500/10",text:"text-slate-800 dark:text-slate-300",border:"border-slate-500/30"},
 primary:{gradient:"from-primary/5",glow:"bg-primary/10",tint:"bg-primary/10",text:"text-foreground",border:"border-primary/30"},
}


function DistrictTable() {
  return (
    <section>
      <h2 id="districts" className="mb-3 text-xl font-bold">Census 2011 · <span lang="hi">जनगणना 2011</span></h2>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {districts.map(([name, area, population, ratio, hindi]) => <article key={name} className="min-w-0 rounded-2xl border border-emerald-500/30 bg-card p-5 shadow-sm">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-emerald-800 dark:text-emerald-300"><MapPin aria-hidden="true" className="size-5 shrink-0"/>{name} <span lang="hi">{hindi}</span></h3>
          <dl className="grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-muted/50 p-3"><dt>Area (km²)</dt><dd className="font-semibold">{area}</dd></div><div className="rounded-xl bg-muted/50 p-3"><dt>Population</dt><dd className="font-semibold">{population}</dd></div><div className="col-span-2 rounded-xl bg-muted/50 p-3"><dt>Sex ratio</dt><dd className="font-semibold">{ratio}</dd></div></dl>
        </article>)}
        {["Charkhi Dadri · चरखी दादरी","Hansi · हांसी"].map(name=><article key={name} className="rounded-2xl border border-emerald-500/30 bg-card p-5 shadow-sm"><h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-300">{name}</h3><p className="mt-3">Created after Census 2011; no separate district return in that census.</p><p lang="hi" className="mt-2">जनगणना 2011 के बाद गठन; उस जनगणना में अलग जिला आँकड़े नहीं हैं।</p></article>)}
      </div>
      <div role="region" aria-labelledby="districts" tabIndex={0} className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left tabular-nums">
          <caption className="p-3 text-left">Haryana district boundaries in 2011 · <span lang="hi">2011 की जिला सीमाएँ</span></caption>
          <thead className="bg-muted"><tr>
            {["District|जिला", "Area (km²)|क्षेत्रफल", "Population|जनसंख्या", "Sex ratio|लिंगानुपात"].map(label => (
              <th className="p-3" scope="col" key={label}>{label.split("|")[0]}<br/><span lang="hi">{label.split("|")[1]}</span></th>
            ))}
          </tr></thead>
          <tbody>{districts.map(([name, area, population, ratio, hindi]) => (
            <tr key={name} className="border-t">
              <th className="p-3 font-medium" scope="row">{name} <span lang="hi">{hindi}</span></th>
              <td className="p-3">{area}</td><td className="p-3">{population}</td><td className="p-3">{ratio}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  )
}

export default function StudyPage({ path }: { path: string }) {
  const item = batchOneSearch[path]
  const design = theme[path]
  const colors = palette[design?.color ?? "primary"]
  const TopicIcon = design?.icon ?? BookOpen
  const parent = path.startsWith("/haryana-gk/") ? "/haryana-gk" : path.startsWith("/uksssc-") && path !== "/uksssc-exam-syllabus" ? "/uksssc-exam-syllabus" : "/exams"
  const crumbs = [["Home", "/"], [parent === "/exams" ? "Exams" : parent === "/uksssc-exam-syllabus" ? "UKSSSC Syllabus" : "Haryana GK", parent], [item.title, path]]
  const url = canonicalUrl(path)
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url + "#webpage", url, name: item.title,
        description: item.description, inLanguage: ["en-IN", "hi-IN"],
        isPartOf: { "@id": WEBSITE_ID }, breadcrumb: { "@id": url + "#breadcrumb" } },
      { "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
        itemListElement: crumbs.map(([name, href], index) => ({
          "@type": "ListItem", position: index + 1, name, item: canonicalUrl(href)
        })) }
    ]
  }
  return (
    <>
      <a href="#study" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:z-[60] focus:bg-background focus:p-4">Skip to study guide</a>
      <Navbar />
      <main id="study" tabIndex={-1} className="min-w-0 scroll-mt-24 pt-16 pb-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
        <header className={`relative overflow-hidden bg-gradient-to-b ${colors.gradient} to-background px-4 pb-16 pt-12 sm:px-6 md:pb-20 md:pt-20`}>
          <div aria-hidden="true" className={`pointer-events-none absolute left-10 top-5 h-72 w-72 rounded-full blur-3xl ${colors.glow}`} />
          <div aria-hidden="true" className={`pointer-events-none absolute bottom-10 right-10 h-96 w-96 rounded-full blur-3xl ${colors.glow}`} />
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <nav aria-label="Breadcrumb"><ol className="mb-8 flex flex-wrap justify-center gap-3 text-sm">
              {crumbs.map(([name, href]) => <li key={href}>{href === path
                ? <span aria-current="page">{name}</span>
                : <Link className="underline underline-offset-4" href={href}>{name}</Link>}</li>)}
            </ol></nav>
            <div className={`mb-6 inline-flex max-w-full items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${colors.tint} ${colors.text}`}>
              <TopicIcon aria-hidden="true" className="size-4 shrink-0" />{design?.badge ?? "CET TEST independent study guide"}
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">{design ? <>{design.titleStart} <span className={design.color === "primary" ? "text-primary" : design.color === "emerald" ? "text-emerald-600 dark:text-emerald-400" : design.color === "green" ? "text-green-600 dark:text-green-400" : "text-slate-600 dark:text-slate-400"}>{design.titleAccent}</span></> : item.title}</h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">{item.description}</p>
            {design && <div className="mb-10 flex flex-wrap justify-center gap-3 sm:gap-6">
              {design.stats.map(({text,icon:Icon}) => <div key={text} className="flex min-h-11 min-w-0 max-w-full items-center gap-2 rounded-full border bg-card/70 px-4 py-2 text-sm backdrop-blur-sm">
                <Icon aria-hidden="true" className={`size-4 shrink-0 ${colors.text}`} /><span>{text}</span>
              </div>)}
            </div>}
            <div className="flex flex-wrap justify-center gap-4">
              <Link className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90" href={item.links[0].href}>{item.links[0].label}<ChevronRight aria-hidden="true" className="size-4"/></Link>
              <a className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-card px-6 py-3 font-medium hover:bg-muted" href="#sources"><FileText aria-hidden="true" className="size-4"/>Read source documents</a>
            </div>
          </div>
        </header>
        {["/uksssc-exam-syllabus", "/uksssc-police-constable-syllabus", "/uksssc-vdo-syllabus"].includes(path) ? <UKSSSCVerifiedSyllabus path={path} /> : <BatchOneFactCards path={path} />}
        <Guide path={path} theme={design?.color}><Score key={path} path={path} />{path === "/haryana-gk/district-profile" && <DistrictTable />}</Guide>
      </main>
      <Footer />
    </>
  )
}
