"use client"

import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"
import Link from "next/link"
import { useState } from "react"
import {
    BookOpen,
    ChevronRight,
    Sparkles,
    Target,
    Clock,
    Award,
    Calendar,
    Download,
    Globe,
    TrendingUp,
    CheckCircle2,
    FileText,
    Users,
    Rocket,
    Leaf,
    Building2,
    Landmark,
    Trophy,
    HelpCircle,
    ChevronDown,
    Newspaper,
    BarChart3,
    GraduationCap,
    Languages,
    Mic,
    Wallet,
    Shield,
    Zap,
    Sun,
    Cloud,
    Cpu,
    Flag,
    Heart
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Category tabs
const categories = [
    { id: "all", name: "All", nameHi: "सभी", icon: <Newspaper className="w-4 h-4" /> },
    { id: "national", name: "National Affairs", nameHi: "राष्ट्रीय मामले", icon: <Landmark className="w-4 h-4" /> },
    { id: "international", name: "International", nameHi: "अंतर्राष्ट्रीय", icon: <Globe className="w-4 h-4" /> },
    { id: "economy", name: "Economy & Banking", nameHi: "अर्थव्यवस्था और बैंकिंग", icon: <Building2 className="w-4 h-4" /> },
    { id: "science", name: "Science & Tech", nameHi: "विज्ञान और प्रौद्योगिकी", icon: <Rocket className="w-4 h-4" /> },
    { id: "environment", name: "Environment", nameHi: "पर्यावरण", icon: <Leaf className="w-4 h-4" /> }
]

interface NewsItem {
    id: string
    title: string
    titleHi: string
    category: string
    summary: string
    summaryHi: string
    detailedAnalysis: string
    detailedAnalysisHi: string
    impact: string[]
    impactHi: string[]
    staticGk: { fact: string; description: string; factHi: string; descriptionHi: string }[]
    examSignificance: { prelims: string; mains: string; prelimsHi: string; mainsHi: string }
    date?: string
}

export default function JanuaryCurrentAffairsPage() {
    const [activeCategory, setActiveCategory] = useState("all")
    const [selectedNews, setSelectedNews] = useState<string | null>(null)
    const [showAllFaqs, setShowAllFaqs] = useState(false)
    const [language, setLanguage] = useState<"en" | "hi">("en")

    const newsItems: NewsItem[] = [
        {
            "id": "finance-commission-jan",
            "title": "16th Finance Commission: report recap",
            "titleHi": "16वां वित्त आयोग: रिपोर्ट का पुनरावलोकन",
            "category": "national",
            "summary": "The report was submitted to the President on 17 November 2025, not January 2026.",
            "summaryHi": "रिपोर्ट 17 नवंबर 2025 को राष्ट्रपति को सौंपी गई, जनवरी 2026 में नहीं।",
            "detailedAnalysis": "The award period is FY2026–27 to FY2030–31. The government announced acceptance of the 41% vertical tax share on 1 February 2026. This later decision is not a January event. Article 280 concerns the Finance Commission and Article 281 concerns laying its recommendations before Parliament.",
            "detailedAnalysisHi": "अवधि वित्त वर्ष 2026–27 से 2030–31 है। सरकार ने 1 फरवरी 2026 को 41% कर हिस्सेदारी स्वीकार करने की घोषणा की। यह बाद का निर्णय जनवरी की घटना नहीं है। अनुच्छेद 280 वित्त आयोग और अनुच्छेद 281 संसद के समक्ष सिफारिशें रखने से संबंधित है।",
            "impact": [
                "17 November 2025",
                "Arvind Panagariya"
            ],
            "impactHi": [
                "17 नवंबर 2025",
                "अरविंद पनगढ़िया"
            ],
            "staticGk": [
                {
                    "fact": "Report submitted",
                    "description": "17 November 2025",
                    "factHi": "रिपोर्ट सौंपी",
                    "descriptionHi": "17 नवंबर 2025"
                },
                {
                    "fact": "Chair",
                    "description": "Arvind Panagariya",
                    "factHi": "अध्यक्ष",
                    "descriptionHi": "अरविंद पनगढ़िया"
                },
                {
                    "fact": "Constitution",
                    "description": "Articles 280 and 281",
                    "factHi": "संविधान",
                    "descriptionHi": "अनुच्छेद 280 और 281"
                }
            ],
            "examSignificance": {
                "prelims": "Revise the dated facts and institutions.",
                "mains": "Distinguish historical facts from later developments.",
                "prelimsHi": "तिथि सहित तथ्य और संस्थाएँ दोहराएँ।",
                "mainsHi": "ऐतिहासिक तथ्य और बाद के घटनाक्रम में अंतर करें।"
            }
        },
        {
            "id": "republic-day",
            "title": "77th Republic Day: European Union leaders as Chief Guests",
            "titleHi": "77वां गणतंत्र दिवस: यूरोपीय संघ के नेता मुख्य अतिथि",
            "category": "international",
            "summary": "António Costa, President of the European Council, and Ursula von der Leyen, President of the European Commission, were chief guests on 26 January 2026.",
            "summaryHi": "26 जनवरी 2026 को यूरोपीय परिषद के अध्यक्ष एंटोनियो कोस्टा और यूरोपीय आयोग की अध्यक्ष उर्सुला वॉन डेर लेयेन मुख्य अतिथि थे।",
            "detailedAnalysis": "The celebrations at Kartavya Path included a commemoration of 150 years of Vande Mataram. PIB records that this was the first participation of EU leaders as Republic Day chief guests. The European Council and European Commission are distinct EU institutions.",
            "detailedAnalysisHi": "कर्तव्य पथ पर समारोह में वंदे मातरम के 150 वर्ष का स्मरण शामिल था। PIB के अनुसार यूरोपीय संघ के नेताओं ने पहली बार गणतंत्र दिवस में मुख्य अतिथि के रूप में भाग लिया। यूरोपीय परिषद और यूरोपीय आयोग अलग संस्थाएँ हैं।",
            "impact": [
                "26 January 2026",
                "António Costa"
            ],
            "impactHi": [
                "26 जनवरी 2026",
                "एंटोनियो कोस्टा"
            ],
            "staticGk": [
                {
                    "fact": "Date",
                    "description": "26 January 2026",
                    "factHi": "तिथि",
                    "descriptionHi": "26 जनवरी 2026"
                },
                {
                    "fact": "European Council",
                    "description": "António Costa",
                    "factHi": "यूरोपीय परिषद",
                    "descriptionHi": "एंटोनियो कोस्टा"
                },
                {
                    "fact": "European Commission",
                    "description": "Ursula von der Leyen",
                    "factHi": "यूरोपीय आयोग",
                    "descriptionHi": "उर्सुला वॉन डेर लेयेन"
                }
            ],
            "examSignificance": {
                "prelims": "Revise the dated facts and institutions.",
                "mains": "Distinguish historical facts from later developments.",
                "prelimsHi": "तिथि सहित तथ्य और संस्थाएँ दोहराएँ।",
                "mainsHi": "ऐतिहासिक तथ्य और बाद के घटनाक्रम में अंतर करें।"
            }
        },
        {
            "id": "digital-rupee",
            "title": "Digital Rupee: CBDC revision",
            "titleHi": "डिजिटल रुपया: CBDC पुनरावृत्ति",
            "category": "economy",
            "summary": "The RBI launched the retail digital rupee pilot on 1 December 2022. A January 2026 daily transaction milestone has not been established here.",
            "summaryHi": "RBI ने खुदरा डिजिटल रुपया पायलट 1 दिसंबर 2022 को शुरू किया। जनवरी 2026 की दैनिक लेनदेन संख्या की पुष्टि यहाँ नहीं है।",
            "detailedAnalysis": "The e-rupee is central bank money in digital form. Unlike a payment instruction that transfers commercial bank deposits, it represents a digital form of sovereign currency. This is background revision rather than a new January launch.",
            "detailedAnalysisHi": "ई-रुपया केंद्रीय बैंक की डिजिटल मुद्रा है। वाणिज्यिक बैंक जमा के हस्तांतरण वाले भुगतान निर्देश के विपरीत यह संप्रभु मुद्रा का डिजिटल रूप है। यह पृष्ठभूमि की पुनरावृत्ति है, जनवरी की नई शुरुआत नहीं।",
            "impact": [
                "Reserve Bank of India",
                "1 December 2022"
            ],
            "impactHi": [
                "भारतीय रिजर्व बैंक",
                "1 दिसंबर 2022"
            ],
            "staticGk": [
                {
                    "fact": "Issuer",
                    "description": "Reserve Bank of India",
                    "factHi": "जारीकर्ता",
                    "descriptionHi": "भारतीय रिजर्व बैंक"
                },
                {
                    "fact": "Retail pilot",
                    "description": "1 December 2022",
                    "factHi": "खुदरा पायलट",
                    "descriptionHi": "1 दिसंबर 2022"
                },
                {
                    "fact": "CBDC",
                    "description": "Central Bank Digital Currency",
                    "factHi": "CBDC",
                    "descriptionHi": "केंद्रीय बैंक डिजिटल मुद्रा"
                }
            ],
            "examSignificance": {
                "prelims": "Revise the dated facts and institutions.",
                "mains": "Distinguish historical facts from later developments.",
                "prelimsHi": "तिथि सहित तथ्य और संस्थाएँ दोहराएँ।",
                "mainsHi": "ऐतिहासिक तथ्य और बाद के घटनाक्रम में अंतर करें।"
            }
        },
        {
            "id": "gaganyaan",
            "title": "PSLV-C62 / EOS-N1 mission",
            "titleHi": "PSLV-C62 / EOS-N1 मिशन",
            "category": "science",
            "summary": "ISRO launched PSLV-C62 carrying EOS-N1 on 12 January 2026. ISRO's spacecraft record lists the launch as unsuccessful.",
            "summaryHi": "ISRO ने 12 जनवरी 2026 को EOS-N1 के साथ PSLV-C62 प्रक्षेपित किया। ISRO की अंतरिक्षयान सूची में प्रक्षेपण असफल दर्ज है।",
            "detailedAnalysis": "NSIL's commercial mission included an Earth observation satellite and planned launch services for 15 co-passenger satellites. Distinguish an attempted launch from successful orbital deployment. This was not a Gaganyaan crewed or uncrewed mission.",
            "detailedAnalysisHi": "NSIL के वाणिज्यिक मिशन में पृथ्वी अवलोकन उपग्रह और 15 सहयात्री उपग्रहों की नियोजित प्रक्षेपण सेवाएँ शामिल थीं। प्रक्षेपण प्रयास और सफल कक्षीय स्थापना में अंतर करें। यह गगनयान मिशन नहीं था।",
            "impact": [
                "12 January 2026",
                "PSLV-C62"
            ],
            "impactHi": [
                "12 जनवरी 2026",
                "PSLV-C62"
            ],
            "staticGk": [
                {
                    "fact": "Launch date",
                    "description": "12 January 2026",
                    "factHi": "प्रक्षेपण तिथि",
                    "descriptionHi": "12 जनवरी 2026"
                },
                {
                    "fact": "Vehicle",
                    "description": "PSLV-C62",
                    "factHi": "यान",
                    "descriptionHi": "PSLV-C62"
                },
                {
                    "fact": "Result",
                    "description": "Launch unsuccessful",
                    "factHi": "परिणाम",
                    "descriptionHi": "प्रक्षेपण असफल"
                }
            ],
            "examSignificance": {
                "prelims": "Revise the dated facts and institutions.",
                "mains": "Distinguish historical facts from later developments.",
                "prelimsHi": "तिथि सहित तथ्य और संस्थाएँ दोहराएँ।",
                "mainsHi": "ऐतिहासिक तथ्य और बाद के घटनाक्रम में अंतर करें।"
            }
        },
        {
            "id": "renewable-energy",
            "title": "India's non-fossil installed power capacity: 2025 review",
            "titleHi": "भारत की गैर-जीवाश्म स्थापित विद्युत क्षमता: 2025 समीक्षा",
            "category": "environment",
            "summary": "The January 2026 government release reported 266.78 GW of non-fossil installed capacity at the end of 2025.",
            "summaryHi": "जनवरी 2026 की सरकारी विज्ञप्ति में 2025 के अंत में गैर-जीवाश्म स्थापित क्षमता 266.78 GW बताई गई।",
            "detailedAnalysis": "Non-fossil capacity includes renewable and nuclear sources. The January release reported growth of 22.6% compared with 2024. Installed capacity is measured in GW; electricity generated over time is measured in energy units such as GWh. Do not confuse capacity share with generation share.",
            "detailedAnalysisHi": "गैर-जीवाश्म क्षमता में नवीकरणीय और परमाणु स्रोत आते हैं। जनवरी की विज्ञप्ति में 2024 के मुकाबले 22.6% वृद्धि बताई गई। स्थापित क्षमता GW में और समय के दौरान उत्पन्न बिजली GWh जैसी ऊर्जा इकाइयों में मापी जाती है। क्षमता हिस्सेदारी और उत्पादन हिस्सेदारी को अलग रखें।",
            "impact": [
                "266.78 GW (January release)",
                "22.6%"
            ],
            "impactHi": [
                "266.78 GW (जनवरी विज्ञप्ति)",
                "22.6%"
            ],
            "staticGk": [
                {
                    "fact": "End-2025 capacity",
                    "description": "266.78 GW (January release)",
                    "factHi": "2025 अंत क्षमता",
                    "descriptionHi": "266.78 GW (जनवरी विज्ञप्ति)"
                },
                {
                    "fact": "Year-on-year growth",
                    "description": "22.6%",
                    "factHi": "वार्षिक वृद्धि",
                    "descriptionHi": "22.6%"
                },
                {
                    "fact": "Unit",
                    "description": "GW measures power capacity",
                    "factHi": "इकाई",
                    "descriptionHi": "GW विद्युत क्षमता की इकाई है"
                }
            ],
            "examSignificance": {
                "prelims": "Revise the dated facts and institutions.",
                "mains": "Distinguish historical facts from later developments.",
                "prelimsHi": "तिथि सहित तथ्य और संस्थाएँ दोहराएँ।",
                "mainsHi": "ऐतिहासिक तथ्य और बाद के घटनाक्रम में अंतर करें।"
            }
        }
    ]

    const awardsAndPersons = [
        { title: "Padma Awards 2026", titleHi: "पद्म पुरस्कार 2026", winner: "131 awards announced", winnerHi: "131 पुरस्कार घोषित", detail: "5 Padma Vibhushan, 13 Padma Bhushan and 113 Padma Shri, including two duo cases counted as one award each.", detailHi: "5 पद्म विभूषण, 13 पद्म भूषण और 113 पद्म श्री; दो संयुक्त मामलों को एक-एक पुरस्कार गिना गया है।" },
        { title: "Khelo India Youth Games 2026", titleHi: "खेलो इंडिया यूथ गेम्स 2026", winner: "Maharashtra topped medal tally", winnerHi: "महाराष्ट्र ने पदक तालिका में शीर्ष स्थान प्राप्त किया", detail: "8th edition hosted by Bihar/Jharkhand. Maharashtra topped for third consecutive year, followed by Haryana. New record in 100m sprint by 17-year-old athlete from Odisha.", detailHi: "8वां संस्करण बिहार/झारखंड द्वारा आयोजित। महाराष्ट्र लगातार तीसरे वर्ष शीर्ष पर रहा, उसके बाद हरियाणा। ओडिशा के 17 वर्षीय एथलीट द्वारा 100 मीटर स्प्रिंट में नया रिकॉर्ड।" }
    ]

    const importantDays = [
        { date: "Jan 1", day: "Global Family Day", dayHi: "वैश्विक परिवार दिवस", theme: "Families: Embracing Diversity", themeHi: "परिवार: विविधता को अपनाना" },
        { date: "Jan 4", day: "World Braille Day", dayHi: "विश्व ब्रेल दिवस", theme: "Inclusion through Literacy", themeHi: "साक्षरता के माध्यम से समावेशन" },
        { date: "Jan 9", day: "Pravasi Bharatiya Divas", dayHi: "प्रवासी भारतीय दिवस", theme: "Diaspora: Partners in Viksit Bharat", themeHi: "प्रवासी: विकसित भारत में भागीदार" },
        { date: "Jan 10", day: "World Hindi Day", dayHi: "विश्व हिंदी दिवस", theme: "Hindi: Bridging Traditional Knowledge & AI", themeHi: "हिंदी: पारंपरिक ज्ञान और AI को जोड़ना" },
        { date: "Jan 12", day: "National Youth Day", dayHi: "राष्ट्रीय युवा दिवस", theme: "Youth for a Sustainable Future", themeHi: "सतत भविष्य के लिए युवा" },
        { date: "Jan 15", day: "Indian Army Day", dayHi: "भारतीय सेना दिवस", theme: "Modernizing for the Future", themeHi: "भविष्य के लिए आधुनिकीकरण" },
        { date: "Jan 23", day: "Parakram Diwas", dayHi: "पराक्रम दिवस", theme: "Netaji: The Beacon of Courage", themeHi: "नेताजी: साहस का प्रकाश स्तंभ" },
        { date: "Jan 24", day: "National Girl Child Day", dayHi: "राष्ट्रीय बालिका दिवस", theme: "Empowering Girls for a Brighter Tomorrow", themeHi: "उज्जवल कल के लिए बालिकाओं को सशक्त बनाना" },
        { date: "Jan 26", day: "Republic Day", dayHi: "गणतंत्र दिवस", theme: "150 years of Vande Mataram commemorated", themeHi: "वंदे मातरम के 150 वर्ष का स्मरण" },
        { date: "Jan 30", day: "Martyrs' Day (Shaheed Diwas)", dayHi: "शहीद दिवस", theme: "Remembering the Sacrifice", themeHi: "बलिदान को याद करना" }
    ]

    const filteredNews = activeCategory === "all"
        ? newsItems
        : newsItems.filter(item => item.category === activeCategory)

    const selectedNewsItem = newsItems.find(item => item.id === selectedNews)

    const faqs = [
        {
            "q": "When was the 16th Finance Commission report submitted?",
            "qHi": "16वें वित्त आयोग की रिपोर्ट कब सौंपी गई?",
            "a": "17 November 2025.",
            "aHi": "17 नवंबर 2025।"
        },
        {
            "q": "Who were the 77th Republic Day chief guests?",
            "qHi": "77वें गणतंत्र दिवस के मुख्य अतिथि कौन थे?",
            "a": "António Costa and Ursula von der Leyen.",
            "aHi": "एंटोनियो कोस्टा और उर्सुला वॉन डेर लेयेन।"
        },
        {
            "q": "When did the retail e-rupee pilot begin?",
            "qHi": "खुदरा ई-रुपया पायलट कब शुरू हुआ?",
            "a": "1 December 2022.",
            "aHi": "1 दिसंबर 2022।"
        },
        {
            "q": "Which ISRO mission launched on 12 January 2026?",
            "qHi": "12 जनवरी 2026 को कौन सा ISRO मिशन प्रक्षेपित हुआ?",
            "a": "PSLV-C62 / EOS-N1; launch unsuccessful.",
            "aHi": "PSLV-C62 / EOS-N1; प्रक्षेपण असफल।"
        },
        {
            "q": "What was end-2025 non-fossil capacity in the January release?",
            "qHi": "जनवरी विज्ञप्ति में 2025 के अंत की गैर-जीवाश्म क्षमता क्या थी?",
            "a": "266.78 GW.",
            "aHi": "266.78 GW।"
        },
        {
            "q": "How many Padma Awards were announced in 2026?",
            "qHi": "2026 में कितने पद्म पुरस्कार घोषित हुए?",
            "a": "131: 5 Padma Vibhushan, 13 Padma Bhushan and 113 Padma Shri.",
            "aHi": "131: 5 पद्म विभूषण, 13 पद्म भूषण और 113 पद्म श्री।"
        }
    ]

    return (
        <div className="min-h-screen bg-background">
            <FooterLinkNavbar />

            {/* Hero Section */}
            <section className="pt-28 pb-12 md:pt-36 md:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background relative overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />

                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium backdrop-blur-sm">
                        <Sparkles className="w-4 h-4" />
                        Chronos Intelligence Hub • Legacy source
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                        {language === "en" ? "January" : "जनवरी"} <span className="text-primary">2026</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground mb-4">
                        {language === "en" ? "Monthly Current Affairs Digest" : "मासिक करेंट अफेयर्स डाइजेस्ट"}
                    </p>

                    {/* Language Toggle */}
                    <div className="flex justify-center mb-6">
                        <div className="inline-flex rounded-lg border bg-card p-1">
                            <button
                                onClick={() => setLanguage("en")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${language === "en" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:bg-muted"}`}
                            >
                                <Languages className="w-4 h-4" />
                                English
                            </button>
                            <button
                                onClick={() => setLanguage("hi")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all cursor-pointer ${language === "hi" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:bg-muted"}`}
                            >
                                <Languages className="w-4 h-4" />
                                हिंदी
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <FileText className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "5 Major Topics" : "5 प्रमुख विषय"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Trophy className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "Padma Awards 2026" : "पद्म पुरस्कार 2026"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "10 Important Days" : "10 महत्वपूर्ण दिवस"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Rocket className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "PSLV-C62" : "PSLV-C62"}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        <Button size="lg" className="cursor-pointer gap-2" onClick={() => document.getElementById("syllabus-content")?.scrollIntoView({ behavior: "smooth" })}>
                            {language === "en" ? "Read Full Digest" : "पूरा डाइजेस्ट पढ़ें"} <ChevronRight className="w-4 h-4" />
                        </Button>
                        {/* <Button variant="outline" size="lg" className="cursor-pointer gap-2">
                            <Download className="w-4 h-4" />
                            {language === "en" ? "Read Digest" : "पीडीएफ डाउनलोड करें"}
                        </Button> */}
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-6 px-4 border-y bg-muted/20">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">17 Nov 2025</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "FC submission" : "वित्त आयोग रिपोर्ट"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">Dec 2022</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Retail CBDC pilot" : "खुदरा CBDC पायलट"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">266.78 GW</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "End-2025 non-fossil" : "2025 अंत गैर-जीवाश्म"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">131</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Padma Awards" : "पद्म पुरस्कार"}</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section id="syllabus-content" className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    {/* Category Tabs */}
                    <div className="flex flex-wrap justify-center gap-2 mb-8">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${activeCategory === cat.id
                                    ? "bg-primary text-white shadow-md"
                                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                                    }`}
                            >
                                {cat.icon}
                                {language === "en" ? cat.name : cat.nameHi}
                            </button>
                        ))}
                    </div>

                    {/* News Grid */}
                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* News List */}
                        <div className="lg:col-span-2 space-y-4">
                            {filteredNews.map((news) => (
                                <div
                                    key={news.id}
                                    onClick={() => setSelectedNews(selectedNews === news.id ? null : news.id)}
                                    className={`rounded-xl border bg-card overflow-hidden cursor-pointer transition-all hover:shadow-md ${selectedNews === news.id ? "ring-2 ring-primary" : ""
                                        }`}
                                >
                                    <div className="p-5">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className={`text-xs px-2 py-0.5 rounded-full bg-${getCategoryColor(news.category)}-100 text-${getCategoryColor(news.category)}-700`}>
                                                        {language === "en" ? getCategoryLabel(news.category) : getCategoryLabelHi(news.category)}
                                                    </span>
                                                </div>
                                                <h3 className="font-bold text-lg mb-2">{language === "en" ? news.title : news.titleHi}</h3>
                                                <p className="text-sm text-muted-foreground line-clamp-2">{language === "en" ? news.summary : news.summaryHi}</p>
                                            </div>
                                            <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${selectedNews === news.id ? "rotate-180" : ""}`} />
                                        </div>
                                    </div>

                                    {selectedNews === news.id && (
                                        <div className="border-t p-5 bg-muted/20 space-y-4">
                                            <div>
                                                <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                                                    <Mic className="w-4 h-4 text-primary" />
                                                    {language === "en" ? "Detailed Analysis" : "विस्तृत विश्लेषण"}
                                                </h4>
                                                <p className="text-sm text-muted-foreground leading-relaxed">{language === "en" ? news.detailedAnalysis : news.detailedAnalysisHi}</p>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                                                    <Target className="w-4 h-4 text-primary" />
                                                    {language === "en" ? "Impact Assessment" : "प्रभाव आकलन"}
                                                </h4>
                                                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                                    {(language === "en" ? news.impact : news.impactHi).map((imp, idx) => (
                                                        <li key={idx}>{imp}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                                                    <BookOpen className="w-4 h-4 text-primary" />
                                                    {language === "en" ? "Static GK" : "स्थिर सामान्य ज्ञान"}
                                                </h4>
                                                <div className="grid sm:grid-cols-2 gap-2">
                                                    {news.staticGk.map((gk, idx) => (
                                                        <div key={idx} className="text-xs bg-card rounded-lg p-2">
                                                            <span className="font-medium">{language === "en" ? gk.fact : gk.factHi}:</span> {language === "en" ? gk.description : gk.descriptionHi}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                                                    <GraduationCap className="w-4 h-4 text-primary" />
                                                    {language === "en" ? "Exam Significance" : "परीक्षा महत्व"}
                                                </h4>
                                                <div className="space-y-1 text-sm">
                                                    <p><span className="font-medium">{language === "en" ? "Prelims:" : "प्रारंभिक:"}</span> {language === "en" ? news.examSignificance.prelims : news.examSignificance.prelimsHi}</p>
                                                    <p><span className="font-medium">{language === "en" ? "Mains:" : "मुख्य:"}</span> {language === "en" ? news.examSignificance.mains : news.examSignificance.mainsHi}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Important Days Card */}
                            <div className="rounded-xl border bg-card p-5">
                                <div className="flex items-center gap-2 mb-4">
                                    <Calendar className="w-5 h-5 text-primary" />
                                    <h3 className="font-bold">{language === "en" ? "Important Days: January 2026" : "महत्वपूर्ण दिवस: जनवरी 2026"}</h3>
                                </div>
                                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                                    {importantDays.map((day, idx) => (
                                        <div key={idx} className="border-b pb-2 last:border-0">
                                            <div className="flex items-center justify-between">
                                                <span className="font-medium text-sm">{day.date}</span>
                                                <span className="text-xs text-primary">{language === "en" ? day.day : day.dayHi}</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1">{language === "en" ? day.theme : day.themeHi}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Awards & Persons Card */}
                            <div className="rounded-xl border bg-card p-5">
                                <div className="flex items-center gap-2 mb-4">
                                    <Trophy className="w-5 h-5 text-primary" />
                                    <h3 className="font-bold">{language === "en" ? "Awards & Sports Highlights" : "पुरस्कार और खेल मुख्य विशेषताएं"}</h3>
                                </div>
                                <div className="space-y-4">
                                    {awardsAndPersons.map((item, idx) => (
                                        <div key={idx} className="border-b pb-3 last:border-0">
                                            <p className="font-medium text-sm">{language === "en" ? item.title : item.titleHi}</p>
                                            <p className="text-xs text-green-600 font-medium mt-1">🏆 {language === "en" ? item.winner : item.winnerHi}</p>
                                            <p className="text-xs text-muted-foreground mt-1">{language === "en" ? item.detail : item.detailHi}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="rounded-xl border bg-gradient-to-br from-primary/5 to-primary/10 p-5">
                                <h3 className="font-bold mb-3 flex items-center gap-2">
                                    <BarChart3 className="w-4 h-4 text-primary" />
                                    {language === "en" ? "January 2026: Key Numbers" : "जनवरी 2026: प्रमुख आंकड़े"}
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span>{language === "en" ? "FC submission:" : "वित्त आयोग रिपोर्ट:"}</span><span className="font-bold">17 Nov 2025</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Retail pilot launch:" : "खुदरा पायलट आरंभ:"}</span><span className="font-bold">1 Dec 2022</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "End-2025 non-fossil:" : "2025 अंत गैर-जीवाश्म:"}</span><span className="font-bold">266.78 GW</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Non-fossil capacity growth (2025):" : "गैर-जीवाश्म क्षमता वृद्धि (2025):"}</span><span className="font-bold">22.6%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Padma Vibhushan:" : "पद्म विभूषण:"}</span><span className="font-bold">5</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Padma Bhushan / Shri:" : "पद्म भूषण / श्री:"}</span><span className="font-bold">13 / 113</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Padma Awards 2026:" : "पद्म पुरस्कार 2026:"}</span><span className="font-bold">131 Awards</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "PSLV-C62 date:" : "PSLV-C62 तिथि:"}</span><span className="font-bold">12 Jan 2026</span></div>
                                </div>
                            </div>

                            {/* Download Card */}
                            {/* <div className="rounded-xl border bg-card p-5 text-center">
                                <Download className="w-8 h-8 text-primary mx-auto mb-3" />
                                <h3 className="font-bold mb-2">{language === "en" ? "Read Digest" : "पीडीएफ डाउनलोड करें"}</h3>
                                <p className="text-xs text-muted-foreground mb-3">
                                    {language === "en" ? "Get the complete January 2026 Current Affairs PDF for offline study" : "ऑफलाइन अध्ययन के लिए संपूर्ण जनवरी 2026 करेंट अफेयर्स पीडीएफ प्राप्त करें"}
                                </p>
                                <Button size="sm" className="w-full gap-2 cursor-pointer">
                                    <Download className="w-4 h-4" />
                                    {language === "en" ? "Download Now" : "अभी डाउनलोड करें"}
                                </Button>
                            </div> */}
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-background">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4">
                            <HelpCircle className="w-4 h-4" />
                            {language === "en" ? "Quick Revision" : "त्वरित पुनरावृत्ति"}
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-2">
                            {language === "en" ? "Frequently Asked Questions" : "अक्सर पूछे जाने वाले प्रश्न"}
                        </h2>
                        <p className="text-muted-foreground">
                            {language === "en" ? "Based on January 2026 current affairs" : "जनवरी 2026 करेंट अफेयर्स पर आधारित"}
                        </p>
                    </div>

                    <div className="space-y-3">
                        {(showAllFaqs ? faqs : faqs.slice(0, 4)).map((faq, idx) => (
                            <div key={idx} className="rounded-xl border bg-card p-4">
                                <h3 className="font-semibold text-sm mb-1">{language === "en" ? faq.q : faq.qHi}</h3>
                                <p className="text-sm text-muted-foreground">{language === "en" ? faq.a : faq.aHi}</p>
                            </div>
                        ))}
                    </div>

                    {faqs.length > 4 && (
                        <div className="text-center mt-4">
                            <Button variant="ghost" size="sm" onClick={() => setShowAllFaqs(!showAllFaqs)} className="cursor-pointer">
                                {showAllFaqs
                                    ? (language === "en" ? "Show Less" : "कम दिखाएं")
                                    : (language === "en" ? `Show All ${faqs.length} FAQs` : `सभी ${faqs.length} FAQs दिखाएं`)}
                                <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showAllFaqs ? "rotate-180" : ""}`} />
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                        <Target className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold mb-3">
                        {language === "en" ? "Test Your Knowledge" : "अपने ज्ञान का परीक्षण करें"}
                    </h2>
                    <p className="text-muted-foreground mb-5">
                        {language === "en" ? "Practice MCQs based on January 2026 current affairs" : "जनवरी 2026 करेंट अफेयर्स पर आधारित MCQ का अभ्यास करें"}
                    </p>
                    <Link href="/mock-test">
                        <Button size="lg" className="gap-2 cursor-pointer">
                            {language === "en" ? "Start Practice Quiz" : "अभ्यास क्विज़ शुरू करें"} <ChevronRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* SEO Footer */}
            <section className="py-8 px-4 bg-muted/30 border-t">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-lg font-semibold mb-2">
                        {language === "en" ? "January 2026 Current Affairs for Competitive Exams" : "प्रतियोगी परीक्षाओं के लिए जनवरी 2026 करेंट अफेयर्स"}
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        {language === "en"
                            ? "Corrected bilingual revision notes with dated official references. Remaining legacy entries require verification before examination use."
                            : "तिथि सहित आधिकारिक संदर्भों के साथ सुधारे गए द्विभाषी नोट्स। परीक्षा के लिए शेष पुरानी प्रविष्टियों का सत्यापन आवश्यक है।"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-3">
                        {language === "en" ? "Legacy source attribution: Chronos Intelligence Hub. Selected entries independently corrected; other entries await review." : "पुराना स्रोत: Chronos Intelligence Hub। चयनित प्रविष्टियाँ स्वतंत्र रूप से सुधारी गई हैं; शेष की समीक्षा आवश्यक है।"} <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218449&amp;lang=1&amp;reg=6">PIB Republic Day</a> · <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218547&amp;lang=1&amp;reg=3">Padma Awards</a> · <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2213238&amp;lang=2&amp;reg=3">Energy</a> · <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221390&amp;lang=2&amp;reg=3">Finance Commission</a> · <a className="underline" href="https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=54773">RBI</a> · <a className="underline" href="https://www.isro.gov.in/ISRO_EN/SpacecraftMissions.html">ISRO</a>
                    </p>
                </div>
            </section>

            <FooterLinkFooter />
        </div>
    )
}

// Helper functions
function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
        national: "blue",
        international: "purple",
        economy: "green",
        science: "orange",
        environment: "emerald"
    }
    return colors[category] || "gray"
}

function getCategoryLabel(category: string): string {
    const labels: Record<string, string> = {
        national: "National Affairs",
        international: "International",
        economy: "Economy & Banking",
        science: "Science & Tech",
        environment: "Environment"
    }
    return labels[category] || category
}

function getCategoryLabelHi(category: string): string {
    const labels: Record<string, string> = {
        national: "राष्ट्रीय मामले",
        international: "अंतर्राष्ट्रीय",
        economy: "अर्थव्यवस्था और बैंकिंग",
        science: "विज्ञान और प्रौद्योगिकी",
        environment: "पर्यावरण"
    }
    return labels[category] || category
}
