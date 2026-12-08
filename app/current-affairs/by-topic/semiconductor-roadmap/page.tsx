"use client"

import CurrentAffairsExamNotes from "@/components/current-affairs-exam-notes"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"
import Link from "next/link"
import { useState } from "react"
import { ChevronRight, Sparkles, Target, Calendar, CheckCircle2, HelpCircle, ArrowLeft, Globe2, Languages, BookOpen, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MCQ { id: string; questionEn: string; questionHi: string; options: { key: string; en: string; hi: string }[]; correctKey: string; explanationEn: string; explanationHi: string }

const mcqs: MCQ[] = [
    {
        id: "semi-q1",
        questionEn: "Assertion (A): MeitY recently launched 'Future of India's Semiconductor Industry', marking India's first comprehensive 10-year master plan. Reason (R): The blueprint recommends aiming for a USD 120–150 billion semiconductor value chain by 2035.",
        questionHi: "अभिकथन (A): MeitY ने 'Future of India's Semiconductor Industry' लॉन्च किया। कारण (R): ब्लूप्रिंट 2035 तक USD 120-150 बिलियन सेमीकंडक्टर वैल्यू चेन बनाने का लक्ष्य सुझाता है।",
        options: [
            { key: "a", en: "Both A and R true, R explains A", hi: "A और R सही, R व्याख्या है" },
            { key: "b", en: "Both A and R true, R does not explain A", hi: "A और R सही, R व्याख्या नहीं" },
            { key: "c", en: "A true, R false", hi: "A सही, R गलत" },
            { key: "d", en: "A false, R true", hi: "A गलत, R सही" },
        ],
        correctKey: "d",
        explanationEn: "NITI Aayog’s Frontier Tech Hub published the roadmap. Its USD 120–150 billion figure is a recommended goal for 2035. MeitY is the ministry for the separate India Semiconductor Mission.",
        explanationHi: "रोडमैप नीति आयोग के Frontier Tech Hub ने प्रकाशित किया। 120–150 अरब अमेरिकी डॉलर का आँकड़ा 2035 के लिए सुझाया गया लक्ष्य है। भारत सेमीकंडक्टर मिशन अलग है और MeitY के अधीन है।",
    },
    {
        id: "semi-q2",
        questionEn: "What is the 'doping' principle in semiconductors?",
        questionHi: "सेमीकंडक्टर में 'डोपिंग' सिद्धांत क्या है?",
        options: [
            { key: "a", en: "Adding tiny impurities to control conductivity", hi: "चालकता नियंत्रित करने के लिए अशुद्धियां मिलाना" },
            { key: "b", en: "Cooling the material to absolute zero", hi: "पदार्थ को परम शून्य तक ठंडा करना" },
            { key: "c", en: "Coating with copper for better conduction", hi: "बेहतर चालन के लिए तांबे की परत" },
            { key: "d", en: "Removing all impurities entirely", hi: "सभी अशुद्धियां पूरी तरह हटाना" },
        ],
        correctKey: "a",
        explanationEn: "Doping introduces a small, controlled amount of impurity atoms to change the number of mobile charge carriers and adjust the semiconductor’s conductivity.",
        explanationHi: "डोपिंग में अशुद्धि के परमाणु नियंत्रित मात्रा में मिलाए जाते हैं। इससे गतिशील आवेश वाहकों की संख्या और अर्धचालक की चालकता बदलती है।",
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

export default function SemiconductorPage() {
    return (
        <div className="min-h-screen bg-background">
            <FooterLinkNavbar />
            <section className="pt-28 pb-12 md:pt-32 md:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-background relative overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="max-w-5xl mx-auto relative z-10">
                    <Link href="/current-affairs" className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900 mb-6"><ArrowLeft className="w-4 h-4" /> Back to Current Affairs</Link>
                    <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium"><Sparkles className="w-4 h-4" /> Topic Digest · Economy & Technology</div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3">Future of India's Semiconductor Industry</h1>
                    <p className="text-xl text-muted-foreground mb-6">भारत के सेमीकंडक्टर उद्योग का भविष्य</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border"><Calendar className="w-4 h-4 text-blue-600" /><span>10-year roadmap</span></div>
                        <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border"><Cpu className="w-4 h-4 text-blue-600" /><span>NITI Aayog Frontier Tech Hub</span></div>
                        <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border"><Target className="w-4 h-4 text-blue-600" /><span>{mcqs.length} MCQs</span></div>
                    </div>
                </div>
            </section>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-4"><Languages className="w-5 h-5 text-blue-600" /><h2 className="text-2xl font-bold">Overview / अवलोकन</h2></div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-blue-50/60 rounded-xl p-5 border border-blue-100">
                            <h3 className="text-xs font-semibold uppercase text-blue-700 mb-3">English</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />NITI Aayog’s Frontier Tech Hub published “Future of India’s Semiconductor Industry,” a roadmap for developing the supply chain through 2035.</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />Framework aims to secure economic resilience and national digital sovereignty against geopolitical supply-chain shocks.</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />The report recommends a semiconductor value chain worth USD 120–150 billion by 2035. The estimate is a policy goal for the full value chain.</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />The 2026 report estimates that imports met about 90–95% of domestic semiconductor demand at the time of its analysis.</li>
                            </ul>
                        </div>
                        <div className="bg-amber-50/60 rounded-xl p-5 border border-amber-100">
                            <h3 className="text-xs font-semibold uppercase text-amber-700 mb-3">हिन्दी</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />नीति आयोग के Frontier Tech Hub ने “Future of India’s Semiconductor Industry” प्रकाशित किया। इसमें 2035 तक आपूर्ति शृंखला के विकास के सुझाव हैं।</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />आर्थिक लचीलापन और राष्ट्रीय डिजिटल संप्रभुता।</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />रिपोर्ट में 2035 तक 120–150 अरब अमेरिकी डॉलर की सेमीकंडक्टर मूल्य शृंखला का लक्ष्य सुझाया गया है। यह पूरी मूल्य शृंखला के लिए नीतिगत लक्ष्य है।</li>
                                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />2026 की रिपोर्ट का अनुमान है कि उसके विश्लेषण के समय घरेलू सेमीकंडक्टर माँग का लगभग 90–95% आयात से पूरा होता था।</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-4"><Cpu className="w-5 h-5 text-blue-600" /><h2 className="text-2xl font-bold">Key Facts / मुख्य तथ्य</h2></div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-card rounded-xl border p-5">
                            <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">English</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />India Semiconductor Mission (ISM) launched Dec 2021; ISM 2.0 announced in Union Budget 2026–27 with ₹1,000 crore allocation for R&D, training, and domestic manufacturing.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Nodal Ministry: MeitY (Ministry of Electronics and Information Technology).</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />The Union Cabinet approved a semiconductor fabrication plant at Dholera, Gujarat, in February 2024. Fabrication makes chips on wafers. Assembly and testing follow fabrication.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Semiconductor: material with conductivity between a conductor (copper) and insulator (rubber).</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Key elements: Silicon and Germanium.</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />Doping principle: conductivity controlled by adding tiny impurities — allows acting as switches or amplifiers.</li>
                            </ul>
                        </div>
                        <div className="bg-card rounded-xl border p-5">
                            <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">हिन्दी</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />ISM दिसंबर 2021 में; ISM 2.0 बजट 2026-27 में ₹1,000 करोड़ आवंटन।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />नोडल मंत्रालय: MeitY।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />केंद्रीय मंत्रिमंडल ने फरवरी 2024 में धोलेरा, गुजरात में सेमीकंडक्टर निर्माण संयंत्र को मंजूरी दी। फैब्रिकेशन में वेफर पर चिप बनती है। इसके बाद असेंबली और परीक्षण होते हैं।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />सेमीकंडक्टर: चालक और कुचालक के बीच चालकता।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />मुख्य तत्व: सिलिकॉन और जर्मेनियम।</li>
                                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />डोपिंग: अशुद्धियां मिलाकर चालकता नियंत्रित; स्विच/एम्पलीफायर।</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="mb-10">
                    <div className="flex items-center gap-2 mb-4"><Target className="w-5 h-5 text-blue-600" /><h2 className="text-2xl font-bold">Probable MCQs / संभावित प्रश्न</h2><span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Click an option to reveal the answer</span></div>
                    <div className="space-y-5">{mcqs.map((m) => <MCQBlock key={m.id} mcq={m} />)}</div>
                </section>

                <div className="flex flex-col sm:flex-row gap-3 justify-between items-center border-t pt-8">
                    <Link href="/current-affairs"><Button variant="outline" className="gap-2 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back to Current Affairs</Button></Link>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/current-affairs/by-topic/srs-2024"><Button variant="outline" className="gap-2 cursor-pointer">Next: SRS 2024 <ChevronRight className="w-4 h-4" /></Button></Link>
                        <Link href="/mock-test"><Button className="gap-2 cursor-pointer">Practice Quiz <Target className="w-4 h-4" /></Button></Link>
                    </div>
                </div>
                <CurrentAffairsExamNotes slug="semiconductor-roadmap" />
            </main>
            <FooterLinkFooter />
        </div>
    )
}