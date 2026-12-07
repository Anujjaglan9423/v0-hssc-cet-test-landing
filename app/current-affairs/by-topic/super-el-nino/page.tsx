"use client"

import CurrentAffairsExamNotes from "@/components/current-affairs-exam-notes"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"
import Link from "next/link"
import { useState } from "react"
import {
    ChevronRight, Sparkles, Target, Calendar, CheckCircle2, HelpCircle,
    ArrowLeft, Globe2, Languages, Award, BookOpen, Waves,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface MCQ { id: string; questionEn: string; questionHi: string; options: { key: string; en: string; hi: string }[]; correctKey: string; explanationEn: string; explanationHi: string }

const mcqs: MCQ[] = [
    {
        id: "elnino-q1",
        questionEn:
            "With reference to a 'Super El Niño', consider: 1. A three-month Niño-3.4 temperature anomaly of at least 2.0°C is commonly described as very strong El Niño. 2. It strengthens the equatorial Trade Winds, enhancing the Walker Circulation. 3. It suppresses oceanic upwelling of nutrient-rich cold waters off the South American coast. How many are correct?",
        questionHi:
            "'सुपर अल नीनो' के संदर्भ में: 1. नीनो-3.4 क्षेत्र में तीन महीने की औसत तापमान विसंगति कम से कम 2.0°C होने पर इसे सामान्यतः अत्यंत प्रबल अल नीनो कहा जाता है। 2. यह व्यापारिक हवाओं को मजबूत कर वॉकर सर्कुलेशन को सुदृढ़ करता है। 3. दक्षिण अमेरिकी तट पर पोषक तत्वों से भरपूर ठंडे पानी की अपवेलिंग को दबाता है। कितने सही हैं?",
        options: [
            { key: "a", en: "Only one", hi: "केवल एक" },
            { key: "b", en: "Only two", hi: "केवल दो" },
            { key: "c", en: "All three", hi: "सभी तीन" },
            { key: "d", en: "None", hi: "कोई नहीं" },
        ],
        correctKey: "b",
        explanationEn:
            "Statement 2 is WRONG — El Niño WEAKENS/reverses Trade Winds and disrupts the Walker Circulation (La Niña strengthens them). Statements 1 and 3 are correct.",
        explanationHi:
            "कथन 2 गलत — अल नीनो व्यापारिक हवाओं को कमजोर/उलट देता है और वॉकर सर्कुलेशन को बाधित करता है (ला नीना उन्हें मजबूत करता है)। कथन 1 और 3 सही हैं।",
    },
    {
        id: "elnino-q2",
        questionEn:
            "Assertion (A): Very strong El Niño can increase drought risk for Kharif crops in India, but does not guarantee drought. Reason (R): El Niño can alter tropical atmospheric circulation and weaken the Indian summer monsoon; other climate drivers also influence rainfall.",
        questionHi:
            "अभिकथन (A): अत्यंत प्रबल अल नीनो भारत में खरीफ फसलों के लिए सूखे का जोखिम बढ़ा सकता है, लेकिन सूखा निश्चित नहीं है। कारण (R): अल नीनो उष्णकटिबंधीय वायुमंडलीय परिसंचरण बदलकर भारतीय ग्रीष्म मानसून को कमजोर कर सकता है; अन्य जलवायु कारक भी वर्षा को प्रभावित करते हैं।",
        options: [
            { key: "a", en: "Both A and R correct, R explains A", hi: "A और R सही, R, A की व्याख्या है" },
            { key: "b", en: "Both A and R correct, R does not explain A", hi: "A और R सही, R व्याख्या नहीं" },
            { key: "c", en: "A correct, R incorrect", hi: "A सही, R गलत" },
            { key: "d", en: "A incorrect, R correct", hi: "A गलत, R सही" },
        ],
        correctKey: "a",
        explanationEn: "Both A and R are correct, and R is the correct explanation of A.",
        explanationHi: "A और R दोनों सही हैं, और R, A की सही व्याख्या है।",
    },
]

function MCQBlock({ mcq }: { mcq: MCQ }) {
    const [selected, setSelected] = useState<string | null>(null)
    const isCorrect = selected === mcq.correctKey
    return (
        <div className="rounded-xl border bg-card p-5 shadow-sm">
            <div className="mb-4"><p className="font-semibold text-base">{mcq.questionEn}</p><p className="text-sm text-muted-foreground mt-1">{mcq.questionHi}</p></div>
            <div className="space-y-2 mb-4">
                {mcq.options.map((opt) => {
                    let extra = ""
                    if (selected !== null) {
                        if (opt.key === mcq.correctKey) extra = "bg-green-100 border-green-400"
                        else if (opt.key === selected) extra = "bg-red-100 border-red-400"
                    }
                    return (
                        <button type="button" aria-pressed={selected === opt.key} disabled={selected !== null} key={opt.key} onClick={() => selected === null && setSelected(opt.key)} className={`w-full text-left focus-visible:ring-2 focus-visible:ring-primary flex items-start gap-3 rounded-lg border p-3 text-sm cursor-pointer hover:bg-muted/50 ${extra}`}>
                            <span className="font-bold uppercase w-5 shrink-0 text-muted-foreground">{opt.key}.</span>
                            <span><span className="block">{opt.en}</span><span className="block text-xs text-muted-foreground mt-0.5">{opt.hi}</span></span>
                        </button>
                    )
                })}
            </div>
            {selected !== null && (
                <div role="status" className={`p-3 rounded-lg border-l-4 ${isCorrect ? "bg-green-50 border-green-500" : "bg-red-50 border-red-400"}`}>
                    <div className="flex items-center gap-2 mb-1">{isCorrect ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <HelpCircle className="w-4 h-4 text-red-500" />}<span className="text-sm font-semibold">{isCorrect ? "Correct! / सही उत्तर!" : `Correct: ${mcq.correctKey.toUpperCase()}`}</span></div>
                    <p className="text-sm text-muted-foreground">{mcq.explanationEn}</p>
                    <p className="text-sm text-muted-foreground mt-1">{mcq.explanationHi}</p>
                </div>
            )}
        </div>
    )
}

export default function SuperElNinoPage() {
    return (
        <div className="min-h-screen bg-background">
            <FooterLinkNavbar />
            <section className="pt-28 pb-12 md:pt-32 md:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-background relative overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="max-w-5xl mx-auto relative z-10">
                    <Link href="/current-affairs" className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-900 mb-6"><ArrowLeft className="w-4 h-4" /> Back to Current Affairs</Link>
                    <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-teal-100 text-teal-700 text-sm font-medium"><Sparkles className="w-4 h-4" /> Topic Digest · Geography & Environment</div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3">Super El Niño</h1>
                    <p className="text-xl text-muted-foreground mb-6">सुपर अल नीनो</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border"><Calendar className="w-4 h-4 text-teal-600" /><span>WMO update: 3 Dec 2026</span></div>
                        <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border"><Waves className="w-4 h-4 text-teal-600" /><span>ENSO warm phase</span></div>
                        <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border"><Target className="w-4 h-4 text-teal-600" /><span>{mcqs.length} MCQs</span></div>
                    </div>
                </div>
            </section>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-4"><Languages className="w-5 h-5 text-teal-600" /><h2 className="text-2xl font-bold">Overview / अवलोकन</h2></div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-teal-50/60 rounded-xl p-5 border border-teal-100">
                            <h3 className="text-xs font-semibold uppercase text-teal-700 mb-3">English</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />WMO reported on 3 December 2026 that a very strong El Niño was underway and expected to persist through March 2027.</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />El Niño can temporarily raise global temperatures; a single year above 1.5°C does not establish that the Paris Agreement's long-term warming goal has been exceeded.</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />Signifies an extreme intensification of the El Niño-Southern Oscillation (ENSO) warm phase. Sources: <a className="underline" href="https://wmo.int/news/media-centre/record-breaking-el-nino-set-continue-until-least-march-2027">WMO (3 Dec 2026)</a>; <a className="underline" href="https://www.climate.gov/news-features/blogs/enso/december-2023-el-nino-update-adventure">NOAA (Dec 2023)</a>.</li>
                            </ul>
                        </div>
                        <div className="bg-amber-50/60 rounded-xl p-5 border border-amber-100">
                            <h3 className="text-xs font-semibold uppercase text-amber-700 mb-3">हिन्दी</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />WMO ने 3 दिसंबर 2026 को बताया कि अत्यंत प्रबल अल नीनो जारी था और मार्च 2027 तक बने रहने की संभावना थी।</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />अल नीनो वैश्विक तापमान अस्थायी रूप से बढ़ा सकता है; एक वर्ष में 1.5°C से अधिक वृद्धि पेरिस समझौते के दीर्घकालिक लक्ष्य के पार होने का प्रमाण नहीं है।</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />यह ENSO के उष्ण चरण की अत्यधिक तीव्रता को दर्शाता है। स्रोत: <a className="underline" href="https://wmo.int/news/media-centre/record-breaking-el-nino-set-continue-until-least-march-2027">WMO (3 दिसंबर 2026)</a>; <a className="underline" href="https://www.climate.gov/news-features/blogs/enso/december-2023-el-nino-update-adventure">NOAA (दिसंबर 2023)</a>।</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-4"><Waves className="w-5 h-5 text-teal-600" /><h2 className="text-2xl font-bold">Key Features / मुख्य तथ्य</h2></div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-card rounded-xl border p-5">
                            <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">English</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />SST anomaly: NOAA describes a three-month Niño-3.4 anomaly of at least 2.0°C as an informal very-strong threshold, not a separate official Super El Niño declaration.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Walker Circulation Collapse: severe weakening or complete reversal of equatorial Trade Winds; warm surface waters displaced eastward toward South America.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Suppression of Oceanic Upwelling: anomalous eastern Pacific warming depresses the thermocline, blocking cold-water upwelling off Peru/Ecuador — collapsing the anchovy fishery.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Indian monsoon: El Niño raises the risk of deficient rainfall and crop stress, but regional outcomes depend on other climate drivers too.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Standard El Niño: SST anomaly ≥ 0.5°C above average. La Niña: SST 0.5°C or more below average (often strengthens trade winds; above-normal Indian monsoon rainfall is not guaranteed).</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Historical Super El Niño events: 1982–83, 1997–98, 2015–16 — linked to economic disruptions, disease pattern shifts and coral bleaching.</li>
                            </ul>
                        </div>
                        <div className="bg-card rounded-xl border p-5">
                            <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">हिन्दी</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />SST विसंगति: NOAA के अनुसार नीनो-3.4 क्षेत्र में तीन महीने की औसत विसंगति कम से कम 2.0°C होना अत्यंत प्रबल श्रेणी का अनौपचारिक मानदंड है, अलग आधिकारिक सुपर अल नीनो घोषणा नहीं।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />वॉकर सर्कुलेशन का पतन: व्यापारिक हवाओं का गंभीर कमजोर होना/उलटना; गर्म सतही जल पूर्व की ओर दक्षिण अमेरिका की ओर।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />अपवेलिंग का दमन: थर्मोक्लाइन नीचे, पेरू/इक्वाडोर के तट पर ठंडे जल का उत्थान अवरुद्ध — एंकोवी मत्स्य उद्योग प्रभावित।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />भारतीय मानसून: अल नीनो कम वर्षा और फसल तनाव का जोखिम बढ़ाता है, लेकिन क्षेत्रीय परिणाम अन्य जलवायु कारकों पर भी निर्भर करते हैं।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />मानक अल नीनो: SST विसंगति ≥ 0.5°C। ला नीना: SST 0.5°C या अधिक नीचे (व्यापारिक हवाएँ प्रायः मजबूत होती हैं; भारत में सामान्य से अधिक मानसून वर्षा निश्चित नहीं है)।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />ऐतिहासिक सुपर अल नीनो: 1982–83, 1997–98, 2015–16 — आर्थिक व्यवधान, रोग पैटर्न, कोरल ब्लीचिंग।</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="mb-10">
                    <div className="bg-slate-100 rounded-xl p-5 border border-slate-200">
                        <h3 className="text-sm font-semibold mb-2 flex items-center gap-2"><BookOpen className="w-4 h-4" /> PYQ Linkage / पिछले वर्षों के प्रश्न</h3>
                        <p className="text-sm"><strong>Q.</strong> With reference to "El-Nino": 1. El-Nino involves appearance of warm current off the coast of Peru in eastern Pacific. 2. This warm current increases the temperature of water on the Peruvian coast by 10°C, thereby increasing plankton in the sea. <em>(UPPSC PCS Prelims 2023)</em></p>
                        <p className="text-sm text-muted-foreground mt-1"><strong>Answer:</strong> Only 1 is correct.</p>
                    </div>
                </section>

                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-4"><Target className="w-5 h-5 text-teal-600" /><h2 className="text-2xl font-bold">Probable MCQs / संभावित प्रश्न</h2><span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full">Click an option to reveal the answer</span></div>
                    <div className="space-y-5">{mcqs.map((m) => <MCQBlock key={m.id} mcq={m} />)}</div>
                </section>

                <div className="flex flex-col sm:flex-row gap-3 justify-between items-center border-t pt-8">
                    <Link href="/current-affairs"><Button variant="outline" className="gap-2 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back to Current Affairs</Button></Link>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/current-affairs/by-topic/uae-exit-opec"><Button variant="outline" className="gap-2 cursor-pointer">Next: UAE Exits OPEC <ChevronRight className="w-4 h-4" /></Button></Link>
                        <Link href="/mock-test"><Button className="gap-2 cursor-pointer">Practice Quiz <Target className="w-4 h-4" /></Button></Link>
                    </div>
                </div>
                <CurrentAffairsExamNotes slug="super-el-nino" />
            </main>
            <FooterLinkFooter />
        </div>
    )
}