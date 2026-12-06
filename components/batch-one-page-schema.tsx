import { batchOneSearch } from "@/lib/batch-one-search"
import { canonicalUrl, jsonLd, WEBSITE_ID } from "@/lib/seo-metadata"

export default function BatchOnePageSchema({ path }: { path: string }) {
 const item = batchOneSearch[path]
 if (!item) return null
 const parent = path.startsWith("/haryana-gk/") ? "/haryana-gk" : "/exams"
 const url = canonicalUrl(path)
 const crumbs = [["Home","/"],[parent === "/exams" ? "Exams" : "Haryana GK",parent],[item.title,path]]
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({
  "@context":"https://schema.org","@graph":[
   {"@type":"WebPage","@id":url+"#webpage",url,name:item.title,description:item.description,inLanguage:["en-IN","hi-IN"],isPartOf:{"@id":WEBSITE_ID},breadcrumb:{"@id":url+"#breadcrumb"}},
   {"@type":"BreadcrumbList","@id":url+"#breadcrumb",itemListElement:crumbs.map(([name,href],i)=>({"@type":"ListItem",position:i+1,name,item:canonicalUrl(href)}))}
  ]
 })}} />
}
