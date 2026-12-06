import Link from "next/link"
import { BookOpen, Calendar, Clock, Factory, FileText, Landmark, Leaf, MapPin, Shield, Sprout, Target, Trees, Users } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Fact = { title: string; hi: string; value: string; detail: string; detailHi: string; icon: LucideIcon; href?: string }
type Group = { title: string; hi: string; cards: Fact[] }
const group: Record<string, Group> = {
 "/haryana-gk/national-parks":{title:"National parks at a glance",hi:"राष्ट्रीय उद्यान एक नज़र में",cards:[
  {title:"Sultanpur National Park",hi:"सुल्तानपुर राष्ट्रीय उद्यान",value:"Gurugram",detail:"Declared 5 July 1991. The protected-area register lists 142.52 ha; the wildlife profile lists 142.25 ha. Ramsar site since 2021.",detailHi:"5 जुलाई 1991 को घोषित। संरक्षित क्षेत्र रजिस्टर में 142.52 हेक्टेयर और वन्यजीव प्रोफाइल में 142.25 हेक्टेयर। 2021 से रामसर स्थल।",icon:Trees},
  {title:"Kalesar National Park",hi:"कलेसर राष्ट्रीय उद्यान",value:"11,570 acres",detail:"Yamunanagar · 8 December 2003. The notified-area annexure gives 4,682.21 ha for the park and 5,435.60 ha for its separate sanctuary; the older web register differs slightly.",detailHi:"यमुनानगर · 8 दिसंबर 2003। अधिसूचित क्षेत्र परिशिष्ट में उद्यान 4,682.21 और अलग अभयारण्य 5,435.60 हेक्टेयर है; पुरानी वेब सूची में थोड़ा अंतर है।",icon:Leaf},
  {title:"Bhindawas",hi:"भिंडावास",value:"Jhajjar",detail:"Wildlife sanctuary and Ramsar site, not a national park.",detailHi:"वन्यजीव अभयारण्य और रामसर स्थल, राष्ट्रीय उद्यान नहीं।",icon:MapPin}
 ]},
 "/haryana-gk/formation-of-haryana":{title:"Formation timeline",hi:"गठन की समयरेखा",cards:[
  {title:"Punjab Reorganisation Act",hi:"पंजाब पुनर्गठन अधिनियम",value:"18 September 1966",detail:"Act 31 of 1966 received assent.",detailHi:"1966 के अधिनियम संख्या 31 को स्वीकृति मिली।",icon:FileText},
  {title:"Appointed day",hi:"नियत दिन",value:"1 November 1966",detail:"Section 2 defines the appointed day; section 3 creates Haryana.",detailHi:"धारा 2 नियत दिन परिभाषित करती है; धारा 3 हरियाणा का गठन करती है।",icon:Calendar},
  {title:"Other territorial changes",hi:"अन्य क्षेत्रीय परिवर्तन",value:"Sections 4–6",detail:"Chandigarh, territory transferred to Himachal Pradesh and the remaining Punjab territory.",detailHi:"चंडीगढ़, हिमाचल प्रदेश को हस्तांतरित क्षेत्र और पंजाब का शेष क्षेत्र।",icon:Landmark}
 ]},
 "/haryana-gk/forest-resources":{title:"Haryana forest cover · ISFR 2023",hi:"हरियाणा वनावरण · ISFR 2023",cards:[
  {title:"Very dense forest",hi:"अति सघन वन",value:"27.17 km²",detail:"Canopy-density category.",detailHi:"वृक्ष छत्र घनत्व की श्रेणी।",icon:Trees},
  {title:"Moderately dense forest",hi:"मध्यम सघन वन",value:"441.18 km²",detail:"Canopy-density category.",detailHi:"वृक्ष छत्र घनत्व की श्रेणी।",icon:Leaf},
  {title:"Open forest",hi:"खुले वन",value:"1,145.91 km²",detail:"About 71% of total 2023 forest cover.",detailHi:"2023 के कुल वनावरण का लगभग 71%।",icon:Sprout},
  {title:"Total forest cover",hi:"कुल वनावरण",value:"1,614.26 km²",detail:"3.65% of Haryana’s geographical area. Scrub is separate.",detailHi:"राज्य के भौगोलिक क्षेत्र का 3.65%। झाड़ी क्षेत्र अलग है।",icon:Target}
 ]},
 "/haryana-gk/soil-resources":{title:"Soil types and conservation",hi:"मृदा के प्रकार एवं संरक्षण",cards:[
  {title:"Khadar",hi:"खादर",value:"New alluvium",detail:"Newer floodplain deposits.",detailHi:"बाढ़ के मैदानों की नवीन जलोढ़ मिट्टी।",icon:Sprout},
  {title:"Bangar",hi:"बांगर",value:"Old alluvium",detail:"Older alluvial deposits.",detailHi:"पुरानी जलोढ़ मिट्टी।",icon:Leaf},
  {title:"Salinity and sodicity",hi:"लवणता और सोडिसिटी",value:"Different properties",detail:"Salinity concerns soluble salts; sodicity concerns exchangeable sodium.",detailHi:"लवणता घुलनशील लवणों से और सोडिसिटी विनिमेय सोडियम से संबंधित है।",icon:BookOpen},
  {title:"Erosion control",hi:"कटाव नियंत्रण",value:"Water / wind",detail:"Contour barriers reduce runoff; shelterbelts reduce wind erosion.",detailHi:"समोच्च अवरोध बहाव कम करते हैं; रक्षक वृक्ष पट्टियाँ पवन कटाव कम करती हैं।",icon:Trees}
 ]},
 "/haryana-gk/industries":{title:"Industrial centres and clusters",hi:"औद्योगिक केंद्र और क्लस्टर",cards:[
  {title:"Panipat",hi:"पानीपत",value:"Textiles",detail:"Textile hub identified by MSME Haryana.",detailHi:"MSME हरियाणा द्वारा चिह्नित वस्त्र केंद्र।",icon:Factory},
  {title:"Ambala",hi:"अंबाला",value:"Precision engineering",detail:"Scientific instruments, medical devices and electronics cluster projects.",detailHi:"वैज्ञानिक उपकरण, चिकित्सा उपकरण और इलेक्ट्रॉनिक्स क्लस्टर परियोजनाएँ।",icon:Factory},
  {title:"Gurugram–Manesar–Bawal",hi:"गुरुग्राम–मानेसर–बावल",value:"Automobile belt",detail:"Regional automobile hub identified in Haryana's enterprises policy.",detailHi:"हरियाणा उद्यम नीति में चिह्नित क्षेत्रीय ऑटोमोबाइल केंद्र।",icon:MapPin},
  {title:"Sirsa & Faridabad",hi:"सिरसा और फरीदाबाद",value:"Cluster projects",detail:"Furniture in Sirsa and women’s knitwear in Faridabad, respectively.",detailHi:"क्रमशः सिरसा में फर्नीचर और फरीदाबाद में महिला बुने वस्त्र।",icon:Factory}
 ]},
 "/haryana-cet-group-c-syllabus":{title:"CET Group C · notice 01/2025",hi:"CET ग्रुप C · विज्ञापन 01/2025",cards:[
  {title:"Haryana knowledge",hi:"हरियाणा ज्ञान",value:"25%",detail:"History, current affairs, literature, geography, environment and culture.",detailHi:"इतिहास, समसामयिकी, साहित्य, भूगोल, पर्यावरण और संस्कृति।",icon:BookOpen},
  {title:"Common subjects",hi:"सामान्य विषय",value:"75%",detail:"Awareness, reasoning, quantitative ability, English, Hindi and computer knowledge.",detailHi:"सामान्य जागरूकता, तर्कशक्ति, गणित, अंग्रेज़ी, हिंदी और कंप्यूटर ज्ञान।",icon:Target},
  {title:"Exam pattern",hi:"परीक्षा पैटर्न",value:"100 marks · 105 min",detail:"Wrong selected answers carry no deduction; a completely blank OMR row loses 1 mark. Fill the fifth circle when skipping.",detailHi:"गलत चुने उत्तर पर कटौती नहीं; पूरी खाली OMR पंक्ति पर 1 अंक कटता है। छोड़ने पर पाँचवाँ गोला भरें।",icon:Clock}
 ]},
 "/haryana-cet-group-d-syllabus":{title:"CET Group D · notice 05/2026",hi:"CET ग्रुप D · विज्ञापन 05/2026",cards:[
  {title:"Haryana knowledge",hi:"हरियाणा ज्ञान",value:"25%",detail:"History, current affairs, literature, geography, environment and culture.",detailHi:"इतिहास, समसामयिकी, साहित्य, भूगोल, पर्यावरण और संस्कृति।",icon:BookOpen},
  {title:"Common subjects",hi:"सामान्य विषय",value:"75%",detail:"Awareness, reasoning, quantitative ability, English and Hindi.",detailHi:"सामान्य जागरूकता, तर्कशक्ति, गणित, अंग्रेज़ी और हिंदी।",icon:Target},
  {title:"Exam pattern",hi:"परीक्षा पैटर्न",value:"100 marks · 105 min",detail:"No penalty for a wrong selected option; a completely blank OMR row costs 1 mark.",detailHi:"गलत चुने विकल्प पर कटौती नहीं; पूरी खाली OMR पंक्ति पर 1 अंक कटता है।",icon:Clock}
 ]},
 "/haryana-police-constable-syllabus":{title:"Selection stages · HSSC 01/2026",hi:"चयन चरण · HSSC 01/2026",cards:[
  {title:"Physical Measurement Test",hi:"शारीरिक माप परीक्षण",value:"PMT",detail:"General men: 170 cm and 83 cm unexpanded chest; eligible reserved men: 168 cm and 81 cm. Expansion at least 4 cm. Women: 158 cm and 156 cm respectively, no chest measurement.",detailHi:"सामान्य पुरुष: 170 सेमी, छाती 83 सेमी; पात्र आरक्षित पुरुष: 168 सेमी, छाती 81 सेमी। कम से कम 4 सेमी विस्तार। महिला: क्रमशः 158 और 156 सेमी, छाती माप नहीं।",icon:Shield},
  {title:"Physical Screening Test",hi:"शारीरिक स्क्रीनिंग टेस्ट",value:"PST",detail:"Men 2.5 km / 12 min; women 1 km / 6 min; ex-servicemen 1 km / 5 min. See category conditions.",detailHi:"पुरुष 2.5 किमी / 12 मिनट; महिला 1 किमी / 6 मिनट; पूर्व सैनिक 1 किमी / 5 मिनट। श्रेणी की शर्तें देखें।",icon:Clock},
  {title:"Knowledge test",hi:"ज्ञान परीक्षा",value:"97 marks",detail:"At least 10% computer and 20% Haryana topics; blank OMR row costs 0.97 mark. Up to 3 NCC marks.",detailHi:"कम से कम 10% कंप्यूटर और 20% हरियाणा विषय; पूरी खाली OMR पंक्ति पर 0.97 अंक कटते हैं। NCC के अधिकतम 3 अंक।",icon:Target}
 ]},
 "/uksssc-police-constable-syllabus":{title:"Written exam and physical screening",hi:"लिखित परीक्षा एवं शारीरिक स्क्रीनिंग",cards:[
  {title:"Written test · 84/2026",hi:"लिखित परीक्षा · 84/2026",value:"100 marks · 120 min",detail:"Objective test; correct +1, incorrect −0.25.",detailHi:"वस्तुनिष्ठ परीक्षा; सही +1, गलत −0.25 अंक।",icon:Clock},
  {title:"Subject list",hi:"विषय सूची",value:"Post-specific",detail:"Match the separate syllabus to the constable post. The subject-wise distribution has not been verified for this advertisement.",detailHi:"आरक्षी पद से अलग पाठ्यक्रम का मिलान करें। इस विज्ञापन के विषयवार अंक सत्यापित नहीं हैं।",icon:BookOpen},
  {title:"Physical screening",hi:"शारीरिक स्क्रीनिंग",value:"Check official notice",detail:"Use the post and category-specific physical standards in 84/2026; do not use Forest Guard criteria automatically.",detailHi:"84/2026 में पद और श्रेणी के शारीरिक मानक देखें; वन रक्षक के मानक स्वतः लागू न करें।",icon:Shield}
 ]},
 "/uksssc-vdo-syllabus":{title:"VDO syllabus · 70/2025 and graduate-level reference",hi:"VDO पाठ्यक्रम · 70/2025 और स्नातक स्तर संदर्भ",cards:[
  {title:"General Hindi",hi:"सामान्य हिंदी",value:"20 marks",detail:"Advertisement 70/2025 Appendix I gives this distribution for that recruitment. Apply the August 2026 scheme to later VDO recruitment only when adopted by its notice.",detailHi:"विज्ञापन 70/2025 के परिशिष्ट I में यह विभाजन है। बाद की VDO भर्ती पर अगस्त 2026 की योजना तभी लागू करें जब उसका विज्ञापन उसे अपनाए।",icon:BookOpen},
  {title:"General knowledge & studies",hi:"सामान्य ज्ञान एवं अध्ययन",value:"40 marks",detail:"Includes reasoning, history, geography, polity, economics, current affairs and computer fundamentals.",detailHi:"तर्कशक्ति, इतिहास, भूगोल, राजव्यवस्था, अर्थशास्त्र, समसामयिकी और कंप्यूटर मूल बातें।",icon:Target},
  {title:"Uttarakhand knowledge",hi:"उत्तराखंड ज्ञान",value:"40 marks",detail:"Confirm the scheme and any qualifying typing requirement with the VDO advertisement.",detailHi:"VDO विज्ञापन से योजना और किसी अर्हकारी टाइपिंग की आवश्यकता की पुष्टि करें।",icon:MapPin}
 ]},
 "/uksssc-exam-syllabus":{title:"Choose your syllabus",hi:"अपना पाठ्यक्रम चुनें",cards:[
  {title:"UKSSSC Police Constable",hi:"UKSSSC पुलिस आरक्षी",value:"Uniformed post",detail:"Written test and post-specific screening under the relevant notice.",detailHi:"संबंधित विज्ञापन के अनुसार लिखित परीक्षा और पद-विशिष्ट स्क्रीनिंग।",icon:Shield,href:"/uksssc-police-constable-syllabus"},
  {title:"UKSSSC VDO",hi:"UKSSSC ग्राम विकास अधिकारी",value:"Graduate-level reference",detail:"Confirm that the advertisement adopts the referenced graduate scheme.",detailHi:"पुष्टि करें कि विज्ञापन संदर्भित स्नातक योजना अपनाता है।",icon:BookOpen,href:"/uksssc-vdo-syllabus"}
 ]}
}
export default function BatchOneFactCards({path}:{path:string}) {
 const item=group[path]
 if(!item) return null
 return <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6" aria-label={item.title}>
   <div className="mb-6 flex items-center gap-3"><div className="rounded-xl bg-primary/10 p-3"><BookOpen aria-hidden="true" className="size-6"/></div><h2 className="text-2xl font-bold">{item.title} <span lang="hi" className="block text-lg font-medium">{item.hi}</span></h2></div>
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
   {item.cards.map(({title,hi,value,detail,detailHi,icon:Icon,href},i)=><article key={title} className="min-w-0 overflow-hidden rounded-2xl border bg-card p-6 shadow-sm">
     <div className={`mb-4 inline-flex rounded-xl p-3 ${i%3===0?"bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200":i%3===1?"bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200":"bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200"}`}><Icon aria-hidden="true" className="size-6"/></div>
     <h3 className="text-lg font-bold">{title} <span lang="hi" className="block text-base font-medium">{hi}</span></h3>
     <p className="my-3 text-2xl font-bold leading-tight">{value}</p><p className="leading-7">{detail}</p><p lang="hi" className="mt-3 leading-7">{detailHi}</p>
     {href&&<Link href={href} className="mt-4 inline-flex min-h-11 items-center rounded-lg border px-4 py-2 font-semibold underline underline-offset-4">Open syllabus</Link>}
   </article>)}
   </div>
 </section>
}
