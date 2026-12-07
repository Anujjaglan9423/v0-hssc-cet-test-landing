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
    Snowflake,
    Droplets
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

export default function FebruaryCurrentAffairsPage() {
    const [activeCategory, setActiveCategory] = useState("all")
    const [selectedNews, setSelectedNews] = useState<string | null>(null)
    const [showAllFaqs, setShowAllFaqs] = useState(false)
    const [language, setLanguage] = useState<"en" | "hi">("en")

    const newsItems: NewsItem[] = [
        {
            "id": "union-budget",
            "title": "Union Budget 2026–27: key estimates",
            "titleHi": "केंद्रीय बजट 2026–27: प्रमुख अनुमान",
            "category": "national",
            "summary": "Presented on 1 February 2026, the budget estimated expenditure of ₹53.47 lakh crore and capital expenditure of ₹12.22 lakh crore.",
            "summaryHi": "1 फरवरी 2026 को प्रस्तुत बजट में कुल व्यय ₹53.47 लाख करोड़ और पूंजीगत व्यय ₹12.22 लाख करोड़ अनुमानित था।",
            "detailedAnalysis": "The fiscal deficit budget estimate was 4.3% of GDP. Effective capital expenditure includes central capital expenditure plus grants for capital assets; it was estimated at ₹17.15 lakh crore. Budget estimates are planned figures, not final actual expenditure.",
            "detailedAnalysisHi": "राजकोषीय घाटे का बजट अनुमान GDP का 4.3% था। प्रभावी पूंजीगत व्यय में केंद्र का पूंजीगत व्यय और पूंजीगत संपत्ति हेतु अनुदान शामिल हैं; इसका अनुमान ₹17.15 लाख करोड़ था। बजट अनुमान नियोजित आँकड़े हैं, अंतिम वास्तविक व्यय नहीं।",
            "impact": [
                "₹53.47 lakh crore",
                "₹12.22 lakh crore"
            ],
            "impactHi": [
                "₹53.47 लाख करोड़",
                "₹12.22 लाख करोड़"
            ],
            "staticGk": [
                {
                    "fact": "Total expenditure",
                    "description": "₹53.47 lakh crore",
                    "factHi": "कुल व्यय",
                    "descriptionHi": "₹53.47 लाख करोड़"
                },
                {
                    "fact": "Capital expenditure",
                    "description": "₹12.22 lakh crore",
                    "factHi": "पूंजीगत व्यय",
                    "descriptionHi": "₹12.22 लाख करोड़"
                },
                {
                    "fact": "Fiscal deficit",
                    "description": "4.3% of GDP",
                    "factHi": "राजकोषीय घाटा",
                    "descriptionHi": "GDP का 4.3%"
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
            "id": "quad-summit-feb",
            "title": "16th Finance Commission: government response",
            "titleHi": "16वां वित्त आयोग: सरकार की प्रतिक्रिया",
            "category": "international",
            "summary": "On 1 February 2026 the government announced acceptance of the recommendation to retain the states' vertical tax share at 41%.",
            "summaryHi": "1 फरवरी 2026 को सरकार ने राज्यों की ऊर्ध्वाधर कर हिस्सेदारी 41% बनाए रखने की सिफारिश स्वीकार करने की घोषणा की।",
            "detailedAnalysis": "The report had been submitted on 17 November 2025. Vertical devolution concerns sharing between Union and states, while horizontal devolution concerns distribution among states. The February Quad summit claim in the legacy text is not established and is replaced with this documented event.",
            "detailedAnalysisHi": "रिपोर्ट 17 नवंबर 2025 को सौंपी गई थी। ऊर्ध्वाधर हस्तांतरण केंद्र और राज्यों के बीच तथा क्षैतिज हस्तांतरण राज्यों के बीच वितरण है। पुरानी सामग्री में फरवरी क्वाड शिखर सम्मेलन का दावा पुष्ट नहीं है; उसके स्थान पर यह प्रमाणित घटना दी गई है।",
            "impact": [
                "41%",
                "1 February 2026"
            ],
            "impactHi": [
                "41%",
                "1 फरवरी 2026"
            ],
            "staticGk": [
                {
                    "fact": "Vertical share",
                    "description": "41%",
                    "factHi": "ऊर्ध्वाधर हिस्सेदारी",
                    "descriptionHi": "41%"
                },
                {
                    "fact": "Announcement",
                    "description": "1 February 2026",
                    "factHi": "घोषणा",
                    "descriptionHi": "1 फरवरी 2026"
                },
                {
                    "fact": "Article",
                    "description": "280",
                    "factHi": "अनुच्छेद",
                    "descriptionHi": "280"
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
            "id": "rbi-mpc-feb",
            "title": "RBI MPC February 2026: repo rate 5.25%",
            "titleHi": "RBI MPC फरवरी 2026: रेपो दर 5.25%",
            "category": "economy",
            "summary": "The MPC met on 4–6 February and unanimously retained the repo rate at 5.25% and the neutral stance.",
            "summaryHi": "MPC ने 4–6 फरवरी की बैठक में सर्वसम्मति से रेपो दर 5.25% और तटस्थ रुख बनाए रखा।",
            "detailedAnalysis": "The standing deposit facility rate was 5.00%; the marginal standing facility and Bank Rate were 5.50%. These are dated policy rates, not today's rates. The February decision was to hold, following the December 2025 reduction.",
            "detailedAnalysisHi": "स्थायी जमा सुविधा दर 5.00% और सीमांत स्थायी सुविधा तथा बैंक दर 5.50% थी। ये उस समय की नीतिगत दरें हैं, आज की नहीं। दिसंबर 2025 की कटौती के बाद फरवरी में दर नहीं बदली गई।",
            "impact": [
                "5.25%",
                "5.00%"
            ],
            "impactHi": [
                "5.25%",
                "5.00%"
            ],
            "staticGk": [
                {
                    "fact": "Repo",
                    "description": "5.25%",
                    "factHi": "रेपो",
                    "descriptionHi": "5.25%"
                },
                {
                    "fact": "SDF",
                    "description": "5.00%",
                    "factHi": "SDF",
                    "descriptionHi": "5.00%"
                },
                {
                    "fact": "MSF / Bank Rate",
                    "description": "5.50%",
                    "factHi": "MSF / बैंक दर",
                    "descriptionHi": "5.50%"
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
            "id": "winter-olympics",
            "title": "Milano Cortina 2026 Winter Olympics",
            "titleHi": "मिलानो कोर्टिना 2026 शीतकालीन ओलंपिक",
            "category": "science",
            "summary": "The Winter Games opened on 6 February 2026 in Italy. India was represented by Arif Khan in alpine skiing and Stanzin Lundup in cross-country skiing.",
            "summaryHi": "शीतकालीन खेल 6 फरवरी 2026 को इटली में शुरू हुए। भारत से अल्पाइन स्कीइंग में आरिफ खान और क्रॉस-कंट्री स्कीइंग में स्टांजिन लुंडुप ने भाग लिया।",
            "detailedAnalysis": "The Olympic Council of Asia lists Arif Khan as India's opening ceremony flagbearer. The two disciplines differ: alpine skiing involves downhill courses, while cross-country skiing involves traversing snow-covered terrain. The earlier claim of seven Indian athletes is incorrect.",
            "detailedAnalysisHi": "एशियाई ओलंपिक परिषद की सूची में आरिफ खान भारत के उद्घाटन ध्वजवाहक हैं। अल्पाइन स्कीइंग ढलान के मार्गों और क्रॉस-कंट्री स्कीइंग बर्फीले क्षेत्र में दूरी तय करने से संबंधित है। सात भारतीय खिलाड़ियों का पुराना दावा गलत है।",
            "impact": [
                "Italy",
                "6 February 2026"
            ],
            "impactHi": [
                "इटली",
                "6 फरवरी 2026"
            ],
            "staticGk": [
                {
                    "fact": "Host",
                    "description": "Italy",
                    "factHi": "मेजबान",
                    "descriptionHi": "इटली"
                },
                {
                    "fact": "Opening",
                    "description": "6 February 2026",
                    "factHi": "उद्घाटन",
                    "descriptionHi": "6 फरवरी 2026"
                },
                {
                    "fact": "Indian athletes",
                    "description": "2",
                    "factHi": "भारतीय खिलाड़ी",
                    "descriptionHi": "2"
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
            "id": "ramsar-feb",
            "title": "World Wetlands Day 2026: India reaches 98 Ramsar sites",
            "titleHi": "विश्व आर्द्रभूमि दिवस 2026: भारत के 98 रामसर स्थल",
            "category": "environment",
            "summary": "Ahead of 2 February 2026, two additions brought India's Ramsar network to 98 sites.",
            "summaryHi": "2 फरवरी 2026 से पहले दो नए स्थल जुड़ने से भारत के रामसर स्थलों की संख्या 98 हुई।",
            "detailedAnalysis": "The 2026 observance focused on traditional knowledge and cultural heritage. The Ramsar Convention provides a framework for conservation and wise use of wetlands. The site count is a dated figure, not a current total.",
            "detailedAnalysisHi": "2026 का आयोजन पारंपरिक ज्ञान और सांस्कृतिक विरासत पर केंद्रित था। रामसर अभिसमय आर्द्रभूमियों के संरक्षण और विवेकपूर्ण उपयोग का ढाँचा प्रदान करता है। स्थलों की संख्या उस तिथि की है, वर्तमान कुल नहीं।",
            "impact": [
                "98 as of 2 February 2026",
                "2 ahead of World Wetlands Day"
            ],
            "impactHi": [
                "2 फरवरी 2026 को 98",
                "विश्व आर्द्रभूमि दिवस से पहले 2"
            ],
            "staticGk": [
                {
                    "fact": "Sites",
                    "description": "98 as of 2 February 2026",
                    "factHi": "स्थल",
                    "descriptionHi": "2 फरवरी 2026 को 98"
                },
                {
                    "fact": "New additions",
                    "description": "2 ahead of World Wetlands Day",
                    "factHi": "नए स्थल",
                    "descriptionHi": "विश्व आर्द्रभूमि दिवस से पहले 2"
                },
                {
                    "fact": "Theme",
                    "description": "Wetlands and Traditional Knowledge: Celebrating Cultural Heritage",
                    "factHi": "थीम",
                    "descriptionHi": "आर्द्रभूमियाँ और पारंपरिक ज्ञान: सांस्कृतिक विरासत का उत्सव"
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
        { title: "Bharat Ratna: 2024 recap", titleHi: "भारत रत्न: 2024 पुनरावलोकन", winner: "M. S. Swaminathan (posthumous)", winnerHi: "एम. एस. स्वामीनाथन (मरणोपरांत)", detail: "The official announcement was on 9 February 2024. This is historical revision, not a 2026 award.", detailHi: "आधिकारिक घोषणा 9 फरवरी 2024 को हुई। यह ऐतिहासिक पुनरावृत्ति है, 2026 का पुरस्कार नहीं।" },
        { title: "Dadasaheb Phalke Award 2026", titleHi: "दादासाहेब फाल्के पुरस्कार 2026", winner: "Shah Rukh Khan", winnerHi: "शाहरुख खान", detail: "For four decades of contribution to Indian cinema and global cultural impact", detailHi: "भारतीय सिनेमा और वैश्विक सांस्कृतिक प्रभाव में चार दशकों के योगदान के लिए" },
        { title: "President of ICJ", titleHi: "अंतर्राष्ट्रीय न्यायालय के अध्यक्ष", winner: "Justice Dalveer Bhandari (India)", winnerHi: "न्यायमूर्ति दलवीर भंडारी (भारत)", detail: "Elected as President of International Court of Justice for three-year term", detailHi: "अंतर्राष्ट्रीय न्यायालय के अध्यक्ष के रूप में तीन वर्ष के कार्यकाल के लिए निर्वाचित" },
        { title: "Grammy Awards 2026", titleHi: "ग्रैमी पुरस्कार 2026", winner: "Rakesh Chaurasia (Flautist)", winnerHi: "राकेश चौरसिया (बांसुरी वादक)", detail: "Won 'Best Global Music Album' for collaborative project 'Himalayan Echoes'", detailHi: "सहयोगी परियोजना 'हिमालयन इकोज़' के लिए 'सर्वश्रेष्ठ वैश्विक संगीत एल्बम' जीता" }
    ]

    const sportsHighlights = [
        { title: "Khelo India Winter Games 2026", titleHi: "खेलो इंडिया शीतकालीन खेल 2026", detail: "Held in Gulmarg, Jammu & Kashmir. J&K topped medal tally for third consecutive year.", detailHi: "गुलमर्ग, जम्मू और कश्मीर में आयोजित। जम्मू और कश्मीर ने लगातार तीसरे वर्ष पदक तालिका में शीर्ष स्थान प्राप्त किया।" },
        { title: "Chess - R. Praggnanandhaa", titleHi: "शतरंज - आर. प्रज्ञानानंदा", detail: "Reached World No. 2 spot in FIDE rankings following victory at Tata Steel Chess Tournament.", detailHi: "टाटा स्टील शतरंज टूर्नामेंट में जीत के बाद फाइड रैंकिंग में विश्व नंबर 2 स्थान पर पहुंचे।" }
    ]

    const importantDays = [
        { date: "Feb 1", day: "Indian Coast Guard Day", dayHi: "भारतीय तटरक्षक दिवस", theme: "50th Raising Day. Focus on 'Maritime Security in the Age of AI'", themeHi: "50वां स्थापना दिवस। 'AI के युग में समुद्री सुरक्षा' पर फोकस" },
        { date: "Feb 2", day: "World Wetlands Day", dayHi: "विश्व आर्द्रभूमि दिवस", theme: "Wetlands and Traditional Knowledge: Celebrating Cultural Heritage", themeHi: "आर्द्रभूमियाँ और पारंपरिक ज्ञान: सांस्कृतिक विरासत का उत्सव" },
        { date: "Feb 4", day: "World Cancer Day", dayHi: "विश्व कैंसर दिवस", theme: "Close the Care Gap: Advancing Precision Medicine", themeHi: "देखभाल की खाई को पाटें: सटीक चिकित्सा को आगे बढ़ाएं" },
        { date: "Feb 10", day: "World Pulses Day", dayHi: "विश्व दलहन दिवस", theme: "Pulses: Nourishing Soils and People", themeHi: "दलहन: मिट्टी और लोगों का पोषण" },
        { date: "Feb 11", day: "International Day of Women and Girls in Science", dayHi: "अंतर्राष्ट्रीय महिला और बालिका विज्ञान दिवस", theme: "Women in the Lead: A New Era for Sustainability", themeHi: "महिलाएं नेतृत्व में: स्थिरता के लिए एक नया युग" },
        { date: "Feb 13", day: "World Radio Day", dayHi: "विश्व रेडियो दिवस", theme: "Radio: A Century of Informing, Entertaining, and Educating", themeHi: "रेडियो: सूचित, मनोरंजन और शिक्षित करने की एक सदी" },
        { date: "Feb 13", day: "National Women's Day", dayHi: "राष्ट्रीय महिला दिवस", theme: "Birth anniversary of Sarojini Naidu (Nightingale of India)", themeHi: "सरोजिनी नायडू (भारत की कोकिला) की जयंती" },
        { date: "Feb 20", day: "World Day of Social Justice", dayHi: "विश्व सामाजिक न्याय दिवस", theme: "Bridging Gaps, Building Alliances", themeHi: "अंतराल को पाटना, गठबंधन बनाना" },
        { date: "Feb 21", day: "International Mother Language Day", dayHi: "अंतर्राष्ट्रीय मातृभाषा दिवस", theme: "Multilingual Education: A Pillar of Intergenerational Learning", themeHi: "बहुभाषी शिक्षा: अंतरपीढ़ीगत शिक्षा का एक स्तंभ" },
        { date: "Feb 24", day: "Central Excise Day", dayHi: "केंद्रीय उत्पाद शुल्क दिवस", theme: "Commemorates Central Excise and Salt Act, 1944", themeHi: "केंद्रीय उत्पाद शुल्क और नमक अधिनियम, 1944 का स्मरण" }
    ]

    const filteredNews = activeCategory === "all"
        ? newsItems
        : newsItems.filter(item => item.category === activeCategory)

    const selectedNewsItem = newsItems.find(item => item.id === selectedNews)

    const faqs = [
        {
            "q": "What was the fiscal deficit target for FY2026–27?",
            "qHi": "2026–27 का राजकोषीय घाटा लक्ष्य क्या था?",
            "a": "4.3% of GDP.",
            "aHi": "GDP का 4.3%।"
        },
        {
            "q": "What was the February 2026 repo rate?",
            "qHi": "फरवरी 2026 की रेपो दर क्या थी?",
            "a": "5.25%, unchanged.",
            "aHi": "5.25%, अपरिवर्तित।"
        },
        {
            "q": "How many Ramsar sites did India have on 2 February 2026?",
            "qHi": "2 फरवरी 2026 को भारत में कितने रामसर स्थल थे?",
            "a": "98.",
            "aHi": "98।"
        },
        {
            "q": "What was the World Wetlands Day 2026 theme?",
            "qHi": "विश्व आर्द्रभूमि दिवस 2026 की थीम क्या थी?",
            "a": "Wetlands and Traditional Knowledge: Celebrating Cultural Heritage.",
            "aHi": "आर्द्रभूमियाँ और पारंपरिक ज्ञान: सांस्कृतिक विरासत का उत्सव।"
        },
        {
            "q": "When was M. S. Swaminathan awarded Bharat Ratna?",
            "qHi": "एम. एस. स्वामीनाथन को भारत रत्न कब मिला?",
            "a": "2024, posthumously.",
            "aHi": "2024, मरणोपरांत।"
        },
        {
            "q": "What vertical share did the government accept?",
            "qHi": "सरकार ने कितनी ऊर्ध्वाधर हिस्सेदारी स्वीकार की?",
            "a": "41% on 1 February 2026.",
            "aHi": "1 फरवरी 2026 को 41%।"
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
                        {language === "en" ? "February" : "फरवरी"} <span className="text-primary">2026</span>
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
                            <span>{language === "en" ? "Awards & Sports" : "पुरस्कार और खेल"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "10 Important Days" : "10 महत्वपूर्ण दिवस"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Wallet className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "Budget 2026-27" : "बजट 2026-27"}</span>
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
                            <div className="text-2xl font-bold text-primary">₹53.47L Cr</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Budget expenditure" : "बजट व्यय"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">5.25%</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Repo rate" : "रेपो दर"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">98</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Ramsar sites (2 Feb)" : "रामसर स्थल (2 फरवरी)"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">2</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Indian athletes" : "भारतीय खिलाड़ी"}</div>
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
                                    <h3 className="font-bold">{language === "en" ? "Important Days: February 2026" : "महत्वपूर्ण दिवस: फरवरी 2026"}</h3>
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
                                    <h3 className="font-bold">{language === "en" ? "Awards & Persons in News" : "पुरस्कार और समाचार में व्यक्ति"}</h3>
                                </div>
                                <div className="space-y-3">
                                    {awardsAndPersons.map((item, idx) => (
                                        <div key={idx} className="border-b pb-3 last:border-0">
                                            <p className="font-medium text-sm">{language === "en" ? item.title : item.titleHi}</p>
                                            <p className="text-xs text-green-600 font-medium mt-1">🏆 {language === "en" ? item.winner : item.winnerHi}</p>
                                            <p className="text-xs text-muted-foreground mt-1">{language === "en" ? item.detail : item.detailHi}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Sports Highlights Card */}
                            <div className="rounded-xl border bg-card p-5">
                                <div className="flex items-center gap-2 mb-4">
                                    <Zap className="w-5 h-5 text-primary" />
                                    <h3 className="font-bold">{language === "en" ? "Sports Highlights" : "खेल मुख्य विशेषताएं"}</h3>
                                </div>
                                <div className="space-y-3">
                                    {sportsHighlights.map((item, idx) => (
                                        <div key={idx} className="border-b pb-3 last:border-0">
                                            <p className="font-medium text-sm">{language === "en" ? item.title : item.titleHi}</p>
                                            <p className="text-xs text-muted-foreground mt-1">{language === "en" ? item.detail : item.detailHi}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="rounded-xl border bg-gradient-to-br from-primary/5 to-primary/10 p-5">
                                <h3 className="font-bold mb-3 flex items-center gap-2">
                                    <BarChart3 className="w-4 h-4 text-primary" />
                                    {language === "en" ? "February 2026: Key Numbers" : "फरवरी 2026: प्रमुख आंकड़े"}
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span>{language === "en" ? "Budget expenditure:" : "बजट व्यय:"}</span><span className="font-bold">₹53.47 lakh crore</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Capital expenditure:" : "पूंजीगत व्यय:"}</span><span className="font-bold">₹12.22 lakh crore</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Fiscal deficit estimate:" : "राजकोषीय घाटा अनुमान:"}</span><span className="font-bold">4.3% of GDP</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Repo rate:" : "रेपो दर:"}</span><span className="font-bold">5.25%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "SDF rate:" : "SDF दर:"}</span><span className="font-bold">5.00%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "New Ramsar sites:" : "नए रामसर स्थल:"}</span><span className="font-bold">2 (total 98)</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Effective capital expenditure:" : "प्रभावी पूंजीगत व्यय:"}</span><span className="font-bold">₹17.15 lakh crore</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Vertical tax share:" : "ऊर्ध्वाधर कर हिस्सेदारी:"}</span><span className="font-bold">41%</span></div>
                                </div>
                            </div>

                            {/* Download Card */}
                            {/* <div className="rounded-xl border bg-card p-5 text-center">
                                <Download className="w-8 h-8 text-primary mx-auto mb-3" />
                                <h3 className="font-bold mb-2">{language === "en" ? "Read Digest" : "पीडीएफ डाउनलोड करें"}</h3>
                                <p className="text-xs text-muted-foreground mb-3">
                                    {language === "en" ? "Get the complete February 2026 Current Affairs PDF for offline study" : "ऑफलाइन अध्ययन के लिए संपूर्ण फरवरी 2026 करेंट अफेयर्स पीडीएफ प्राप्त करें"}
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
                            {language === "en" ? "Based on February 2026 current affairs" : "फरवरी 2026 करेंट अफेयर्स पर आधारित"}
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
                        {language === "en" ? "Practice MCQs based on February 2026 current affairs" : "फरवरी 2026 करेंट अफेयर्स पर आधारित MCQ का अभ्यास करें"}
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
                        {language === "en" ? "February 2026 Current Affairs for Competitive Exams" : "प्रतियोगी परीक्षाओं के लिए फरवरी 2026 करेंट अफेयर्स"}
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        {language === "en"
                            ? "Corrected bilingual revision notes with dated official references. Remaining legacy entries require verification before examination use."
                            : "तिथि सहित आधिकारिक संदर्भों के साथ सुधारे गए द्विभाषी नोट्स। परीक्षा के लिए शेष पुरानी प्रविष्टियों का सत्यापन आवश्यक है।"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-3">
                        {language === "en" ? "Legacy source attribution: Chronos Intelligence Hub. Selected entries independently corrected; other entries await review." : "पुराना स्रोत: Chronos Intelligence Hub। चयनित प्रविष्टियाँ स्वतंत्र रूप से सुधारी गई हैं; शेष की समीक्षा आवश्यक है।"} <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221389&amp;lang=2&amp;reg=3">Budget</a> · <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221390&amp;lang=2&amp;reg=3">Finance Commission</a> · <a className="underline" href="https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62169">RBI</a> · <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2222330&amp;lang=2&amp;reg=48">Wetlands</a> · <a className="underline" href="https://oca.asia/news/6865-asias-flagbearers-at-milano-cortina-2026-opening-ceremony.html">OCA</a> · <a className="underline" href="https://www.olympedia.org/countries/IND/editions/72">Olympedia</a> · <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2004408&amp;lang=2&amp;reg=48">Bharat Ratna</a>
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
