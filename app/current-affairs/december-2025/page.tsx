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
    Heart,
    PawPrint,
    Wind,
    BookMarked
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

export default function DecemberCurrentAffairsPage() {
    const [activeCategory, setActiveCategory] = useState("all")
    const [selectedNews, setSelectedNews] = useState<string | null>(null)
    const [showAllFaqs, setShowAllFaqs] = useState(false)
    const [language, setLanguage] = useState<"en" | "hi">("en")

    const newsItems: NewsItem[] = [
        {
            "id": "finance-commission-final",
            "title": "16th Finance Commission: November report recap",
            "titleHi": "16वां वित्त आयोग: नवंबर रिपोर्ट का पुनरावलोकन",
            "category": "national",
            "summary": "The Commission chaired by Arvind Panagariya submitted its report to the President on 17 November 2025. This is a recap, not a December submission.",
            "summaryHi": "अरविंद पनगढ़िया की अध्यक्षता वाले आयोग ने 17 नवंबर 2025 को राष्ट्रपति को रिपोर्ट सौंपी। यह पुनरावलोकन है, दिसंबर की प्रस्तुति नहीं।",
            "detailedAnalysis": "The award period covers financial years 2026–27 through 2030–31. Article 280 provides for the Finance Commission; Article 281 requires its recommendations and the explanatory memorandum on action taken to be laid before Parliament. Submission is different from implementation.",
            "detailedAnalysisHi": "रिपोर्ट की अवधि वित्त वर्ष 2026–27 से 2030–31 है। अनुच्छेद 280 वित्त आयोग का प्रावधान करता है। अनुच्छेद 281 के अनुसार सिफारिशें और की गई कार्रवाई का स्पष्टीकरण संसद के समक्ष रखा जाता है। रिपोर्ट सौंपना और लागू करना अलग चरण हैं।",
            "impact": [
                "17 November 2025",
                "2026–27 to 2030–31"
            ],
            "impactHi": [
                "17 नवंबर 2025",
                "2026–27 से 2030–31"
            ],
            "staticGk": [
                {
                    "fact": "Submission",
                    "description": "17 November 2025",
                    "factHi": "रिपोर्ट सौंपी",
                    "descriptionHi": "17 नवंबर 2025"
                },
                {
                    "fact": "Award period",
                    "description": "2026–27 to 2030–31",
                    "factHi": "अवधि",
                    "descriptionHi": "2026–27 से 2030–31"
                },
                {
                    "fact": "Chair",
                    "description": "Arvind Panagariya",
                    "factHi": "अध्यक्ष",
                    "descriptionHi": "अरविंद पनगढ़िया"
                }
            ],
            "examSignificance": {
                "prelims": "Remember the dated facts and the responsible institution.",
                "mains": "Explain the event in its institutional context.",
                "prelimsHi": "तिथि सहित तथ्य और संबंधित संस्था याद रखें।",
                "mainsHi": "घटना का संस्थागत संदर्भ समझें।"
            }
        },
        {
            "id": "cop30",
            "title": "COP30 in Belém: November 2025 recap",
            "titleHi": "बेलेम में COP30: नवंबर 2025 पुनरावलोकन",
            "category": "international",
            "summary": "COP30 took place in Belém, Brazil; its closing plenaries were on 22 November 2025.",
            "summaryHi": "COP30 बेलेम, ब्राजील में हुआ; समापन पूर्ण सत्र 22 नवंबर 2025 को हुए।",
            "detailedAnalysis": "The UN climate conference considered implementation of climate commitments, adaptation and finance. The UNFCCC publishes adopted decisions in the Belém Political Package. Distinguish negotiated decisions from voluntary initiatives and pledges. This is a recap of the November conference, not a December event.",
            "detailedAnalysisHi": "संयुक्त राष्ट्र जलवायु सम्मेलन में जलवायु प्रतिबद्धताओं के क्रियान्वयन, अनुकूलन और वित्त पर विचार हुआ। UNFCCC बेलेम राजनीतिक पैकेज में स्वीकृत निर्णय प्रकाशित करता है। वार्ता से स्वीकृत निर्णयों और स्वैच्छिक पहलों तथा संकल्पों में अंतर रखें। यह नवंबर के सम्मेलन का पुनरावलोकन है, दिसंबर की घटना नहीं।",
            "impact": [
                "Belém, Brazil",
                "22 November 2025"
            ],
            "impactHi": [
                "बेलेम, ब्राजील",
                "22 नवंबर 2025"
            ],
            "staticGk": [
                {
                    "fact": "Host",
                    "description": "Belém, Brazil",
                    "factHi": "मेजबान",
                    "descriptionHi": "बेलेम, ब्राजील"
                },
                {
                    "fact": "Closing plenaries",
                    "description": "22 November 2025",
                    "factHi": "समापन सत्र",
                    "descriptionHi": "22 नवंबर 2025"
                },
                {
                    "fact": "COP",
                    "description": "Conference of the Parties",
                    "factHi": "COP",
                    "descriptionHi": "पक्षकारों का सम्मेलन"
                }
            ],
            "examSignificance": {
                "prelims": "Remember the dated facts and the responsible institution.",
                "mains": "Explain the event in its institutional context.",
                "prelimsHi": "तिथि सहित तथ्य और संबंधित संस्था याद रखें।",
                "mainsHi": "घटना का संस्थागत संदर्भ समझें।"
            }
        },
        {
            "id": "rbi-mpc-dec",
            "title": "RBI cuts repo rate to 5.25%",
            "titleHi": "RBI ने रेपो दर घटाकर 5.25% की",
            "category": "economy",
            "summary": "On 5 December 2025 the MPC reduced the repo rate by 25 basis points, from 5.50% to 5.25%, and retained its neutral stance.",
            "summaryHi": "5 दिसंबर 2025 को MPC ने रेपो दर 25 आधार अंक घटाकर 5.50% से 5.25% की और तटस्थ रुख बरकरार रखा।",
            "detailedAnalysis": "The December monetary policy resolution projected real GDP growth of 7.3% for FY2025–26. One basis point is one-hundredth of a percentage point; a reduction of 25 basis points is a reduction of 0.25 percentage points. Rate cuts can influence borrowing costs through monetary transmission.",
            "detailedAnalysisHi": "दिसंबर मौद्रिक नीति संकल्प में वित्त वर्ष 2025–26 की वास्तविक GDP वृद्धि 7.3% अनुमानित थी। एक आधार अंक एक प्रतिशत अंक का सौवाँ भाग है; 25 आधार अंक की कटौती 0.25 प्रतिशत अंक है। मौद्रिक प्रसारण से ऋण लागत प्रभावित हो सकती है।",
            "impact": [
                "5.25% on 5 December 2025",
                "25 basis point reduction"
            ],
            "impactHi": [
                "5 दिसंबर 2025 को 5.25%",
                "25 आधार अंक की कटौती"
            ],
            "staticGk": [
                {
                    "fact": "Repo rate",
                    "description": "5.25% on 5 December 2025",
                    "factHi": "रेपो दर",
                    "descriptionHi": "5 दिसंबर 2025 को 5.25%"
                },
                {
                    "fact": "Rate change",
                    "description": "25 basis point reduction",
                    "factHi": "दर परिवर्तन",
                    "descriptionHi": "25 आधार अंक की कटौती"
                },
                {
                    "fact": "GDP projection",
                    "description": "7.3% for FY2025–26, December forecast",
                    "factHi": "GDP अनुमान",
                    "descriptionHi": "दिसंबर अनुमान में 2025–26 के लिए 7.3%"
                }
            ],
            "examSignificance": {
                "prelims": "Remember the dated facts and the responsible institution.",
                "mains": "Explain the event in its institutional context.",
                "prelimsHi": "तिथि सहित तथ्य और संबंधित संस्था याद रखें।",
                "mainsHi": "घटना का संस्थागत संदर्भ समझें।"
            }
        },
        {
            "id": "gaganyaan-2",
            "title": "ISRO launches BlueBird Block-2",
            "titleHi": "ISRO ने BlueBird Block-2 प्रक्षेपित किया",
            "category": "science",
            "summary": "On 24 December 2025, ISRO launched the BlueBird Block-2 communication satellite aboard LVM3-M6.",
            "summaryHi": "24 दिसंबर 2025 को ISRO ने LVM3-M6 से BlueBird Block-2 संचार उपग्रह का प्रक्षेपण किया।",
            "detailedAnalysis": "The payload belonged to US company AST SpaceMobile. This was a commercial satellite mission, not a Gaganyaan uncrewed flight. ISRO's launch list records the date and mission name. Communication satellites support connectivity; human spaceflight missions have a different purpose.",
            "detailedAnalysisHi": "पेलोड अमेरिकी कंपनी AST SpaceMobile का था। यह व्यावसायिक उपग्रह मिशन था, गगनयान की मानव रहित उड़ान नहीं। ISRO के प्रक्षेपण अभिलेख में तिथि और मिशन का नाम दर्ज है। संचार उपग्रह संपर्क सेवाओं में सहायक होते हैं, जबकि मानव अंतरिक्ष उड़ान का उद्देश्य अलग है।",
            "impact": [
                "24 December 2025",
                "LVM3-M6"
            ],
            "impactHi": [
                "24 दिसंबर 2025",
                "LVM3-M6"
            ],
            "staticGk": [
                {
                    "fact": "Launch date",
                    "description": "24 December 2025",
                    "factHi": "प्रक्षेपण तिथि",
                    "descriptionHi": "24 दिसंबर 2025"
                },
                {
                    "fact": "Vehicle",
                    "description": "LVM3-M6",
                    "factHi": "यान",
                    "descriptionHi": "LVM3-M6"
                },
                {
                    "fact": "Payload",
                    "description": "BlueBird Block-2, AST SpaceMobile",
                    "factHi": "पेलोड",
                    "descriptionHi": "BlueBird Block-2, AST SpaceMobile"
                }
            ],
            "examSignificance": {
                "prelims": "Remember the dated facts and the responsible institution.",
                "mains": "Explain the event in its institutional context.",
                "prelimsHi": "तिथि सहित तथ्य और संबंधित संस्था याद रखें।",
                "mainsHi": "घटना का संस्थागत संदर्भ समझें।"
            }
        },
        {
            id: "cheetah-air-quality",
            title: "Project Cheetah Update & GRAP-IV in Delhi NCR",
            titleHi: "प्रोजेक्ट चीता अपडेट और दिल्ली एनसीआर में GRAP-IV",
            category: "environment",
            summary: "Third generation Cheetah cubs born in Kuno National Park; population reaches 15. Simultaneously, GRAP-IV invoked in NCR as AQI crossed 450, banning truck entry and construction activities.",
            summaryHi: "कूनो नेशनल पार्क में चीता शावकों की तीसरी पीढ़ी का जन्म; चीतों की संख्या 15 तक पहुंची। इसी समय, AQI के 450 पार करने पर एनसीआर में GRAP-IV लागू किया गया, जिसमें ट्रक प्रवेश और निर्माण गतिविधियों पर प्रतिबंध लगा।",
            detailedAnalysis: "The 'Project Cheetah,' which began in 2022, reached a milestone as the population of Indian-born cheetahs reached 15. The government also announced the 'Gandhi Sagar Sanctuary' in MP as the second home for Cheetahs to prevent overcrowding in Kuno. However, challenges remain regarding 'genetic bottlenecking' and prey-base density. In Delhi, the severe smog led to the implementation of the Graded Response Action Plan (GRAP) IV. This included a ban on the entry of truck traffic into Delhi (except for essential commodities), a ban on construction activities, and the 'Odd-Even' vehicle scheme. The CAQM utilized satellite data from ISRO to monitor 2,500+ farm fire incidents in Punjab and Haryana, highlighting the failure of the 'In-situ crop residue management' policy for the 2025 season.",
            detailedAnalysisHi: "2022 में शुरू किया गया 'प्रोजेक्ट चीता' एक मील के पत्थर पर पहुंच गया क्योंकि भारत में जन्मे चीतों की संख्या 15 तक पहुंच गई। सरकार ने कूनो में भीड़भाड़ को रोकने के लिए मध्य प्रदेश में 'गांधी सागर अभयारण्य' को चीतों के दूसरे घर के रूप में घोषित किया। हालांकि, 'जेनेटिक बॉटलनेकिंग' और शिकार-आधार घनत्व के संबंध में चुनौतियाँ बनी हुई हैं। दिल्ली में, गंभीर स्मॉग के कारण ग्रेडेड रिस्पॉन्स एक्शन प्लान (GRAP) IV लागू किया गया। इसमें दिल्ली में ट्रक ट्रैफिक के प्रवेश पर प्रतिबंध (आवश्यक वस्तुओं को छोड़कर), निर्माण गतिविधियों पर प्रतिबंध और 'ऑड-ईवन' वाहन योजना शामिल थी। CAQM ने पंजाब और हरियाणा में 2,500 से अधिक पराली जलाने की घटनाओं की निगरानी के लिए ISRO के उपग्रह डेटा का उपयोग किया, जो 2025 के सीजन के लिए 'इन-सीटू फसल अवशेष प्रबंधन' नीति की विफलताओं को दर्शाता है।",
            impact: [
                "Severe health crisis in NCR leading to 20% increase in respiratory ailments; economic loss due to construction bans",
                "Possible revision of National Clean Air Programme (NCAP) targets for 2026",
                "Shift towards mandatory 'Electric-only' public transport in NCR by 2028"
            ],
            impactHi: [
                "NCR में गंभीर स्वास्थ्य संकट जिससे श्वसन रोगों में 20% की वृद्धि; निर्माण प्रतिबंधों के कारण आर्थिक नुकसान",
                "2026 के लिए राष्ट्रीय स्वच्छ वायु कार्यक्रम (NCAP) लक्ष्यों का संभावित संशोधन",
                "2028 तक NCR में अनिवार्य 'इलेक्ट्रिक-ओनली' सार्वजनिक परिवहन की ओर बदलाव"
            ],
            staticGk: [
                { fact: "Kuno National Park", description: "Located in Sheopur district, Madhya Pradesh", factHi: "कूनो नेशनल पार्क", descriptionHi: "श्योपुर जिला, मध्य प्रदेश में स्थित" },
                { fact: "AQI Categories", description: "0-50 Good, 51-100 Satisfactory, 401-500 Severe", factHi: "AQI श्रेणियाँ", descriptionHi: "0-50 अच्छा, 51-100 संतोषजनक, 401-500 गंभीर" },
                { fact: "CAQM", description: "Statutory body established under CAQM Act, 2021", factHi: "CAQM", descriptionHi: "CAQM अधिनियम, 2021 के तहत स्थापित वैधानिक निकाय" },
                { fact: "Cheetah Status", description: "Declared extinct in India in 1952", factHi: "चीता स्थिति", descriptionHi: "1952 में भारत में विलुप्त घोषित" }
            ],
            examSignificance: {
                prelims: "GRAP stages, cheetah habitat details, CAQM powers",
                mains: "GS Paper III (Environment) - 'The conflict between development and air quality in urban India'",
                prelimsHi: "GRAP चरण, चीता आवास विवरण, CAQM की शक्तियाँ",
                mainsHi: "जीएस पेपर III (पर्यावरण) - 'शहरी भारत में विकास और वायु गुणवत्ता के बीच संघर्ष'"
            }
        }
    ]

    const awardsAndPersons = [
        { title: "Sahitya Akademi Awards 2025", titleHi: "साहित्य अकादमी पुरस्कार 2025", winner: "24 Indian Languages", winnerHi: "24 भारतीय भाषाएँ", detail: "English award for 'Post-Pandemic Rural India' novel; Hindi award for poetry anthology 'Samay Ke Hastakshar'. Each award includes ₹1,00,000, copper plaque, and shawl. Bhasha Samman for classical literature. Tribal literature recognized in Santhali and Bodo.", detailHi: "अंग्रेजी पुरस्कार 'पोस्ट-पैंडेमिक रूरल इंडिया' उपन्यास के लिए; हिंदी पुरस्कार कविता संग्रह 'समय के हस्ताक्षर' के लिए। प्रत्येक पुरस्कार में ₹1,00,000, तांबे की पट्टिका और शॉल शामिल है। शास्त्रीय साहित्य के लिए भाषा सम्मान। संथाली और बोडो में जनजातीय साहित्य को मान्यता।" },
        { title: "IPL 2026 Mega Auction", titleHi: "IPL 2026 मेगा ऑक्शन", winner: "Held in Jeddah, Saudi Arabia", winnerHi: "जेद्दाह, सऊदी अरब में आयोजित", detail: "Record-breaking bid of ₹28.5 Crore for Indian fast bowler. RTM (Right to Match) 2.0 introduced for more flexibility.", detailHi: "भारतीय तेज गेंदबाज के लिए ₹28.5 करोड़ का रिकॉर्ड-तोड़ बोली। अधिक लचीलेपन के लिए RTM 2.0 पेश किया गया।" },
        { title: "Asian Champions Trophy (Hockey) 2025", titleHi: "एशियाई चैंपियंस ट्रॉफी (हॉकी) 2025", winner: "India won 6th title", winnerHi: "भारत ने 6वां खिताब जीता", detail: "Defeated Pakistan 4-2 in final held in Muscat. Captain named 'Player of the Tournament'.", detailHi: "मस्कट में आयोजित फाइनल में पाकिस्तान को 4-2 से हराया। कप्तान को 'प्लेयर ऑफ द टूर्नामेंट' चुना गया।" }
    ]

    const importantDays = [
        { date: "Dec 1", day: "World AIDS Day", dayHi: "विश्व एड्स दिवस", theme: "Equity in Health: Ending the Epidemic", themeHi: "स्वास्थ्य में समानता: महामारी का अंत" },
        { date: "Dec 2", day: "National Pollution Control Day", dayHi: "राष्ट्रीय प्रदूषण नियंत्रण दिवस", theme: "Sustainable Technology for Clean Air", themeHi: "स्वच्छ हवा के लिए सतत प्रौद्योगिकी" },
        { date: "Dec 4", day: "Indian Navy Day", dayHi: "भारतीय नौसेना दिवस", theme: "Operational Efficiency, Readiness, and Mission Accomplishment", themeHi: "परिचालन दक्षता, तत्परता और मिशन उपलब्धि" },
        { date: "Dec 5", day: "World Soil Day", dayHi: "विश्व मृदा दिवस", theme: "Keep Soil Alive, Protect Soil Biodiversity", themeHi: "मिट्टी को जीवित रखें, मिट्टी की जैव विविधता की रक्षा करें" },
        { date: "Dec 10", day: "Human Rights Day", dayHi: "मानवाधिकार दिवस", theme: "Dignity, Freedom, and Justice for All", themeHi: "सभी के लिए गरिमा, स्वतंत्रता और न्याय" },
        { date: "Dec 16", day: "Vijay Diwas", dayHi: "विजय दिवस", theme: "India's victory over Pakistan in 1971", themeHi: "1971 में पाकिस्तान पर भारत की विजय" },
        { date: "Dec 23", day: "Kisan Diwas", dayHi: "किसान दिवस", theme: "Empowering Farmers through Agri-Tech", themeHi: "कृषि-तकनीक के माध्यम से किसानों को सशक्त बनाना" },
        { date: "Dec 25", day: "Good Governance Day", dayHi: "सुशासन दिवस", theme: "Digital Governance for Inclusive Growth", themeHi: "समावेशी विकास के लिए डिजिटल शासन" }
    ]

    const filteredNews = activeCategory === "all"
        ? newsItems
        : newsItems.filter(item => item.category === activeCategory)

    const selectedNewsItem = newsItems.find(item => item.id === selectedNews)

    const faqs = [
        {"q":"When was the 16th Finance Commission final report submitted?","qHi":"16वें वित्त आयोग की रिपोर्ट कब सौंपी गई?","a":"17 November 2025, for the 2026–27 to 2030–31 award period.","aHi":"17 नवंबर 2025, वित्त वर्ष 2026–27 से 2030–31 की अवधि के लिए।"},
        {"q":"When were the COP30 closing plenaries?","qHi":"COP30 के समापन सत्र कब हुए?","a":"The closing plenaries took place on 22 November 2025 in Belém.","aHi":"समापन पूर्ण सत्र 22 नवंबर 2025 को बेलेम में हुए।"},
        {"q":"What is T+0 settlement?","qHi":"T+0 सेटलमेंट क्या है?","a":"Settlement on the same trading day. Check SEBI's applicable circular for scope and conditions.","aHi":"व्यापार के उसी दिन निपटान। दायरा और शर्तें SEBI के लागू परिपत्र में देखें।"},
        {"q":"Which mission launched on 24 December 2025?","qHi":"24 दिसंबर 2025 को कौन सा मिशन प्रक्षेपित हुआ?","a":"LVM3-M6 / BlueBird Block-2, a commercial satellite mission.","aHi":"LVM3-M6 / BlueBird Block-2, एक व्यावसायिक उपग्रह मिशन।"},
        { q: "What is GRAP-IV?", qHi: "GRAP-IV क्या है?", a: "Graded Response Action Plan Stage IV implemented when AQI crosses 450, including truck bans, construction bans, and odd-even vehicle scheme.", aHi: "ग्रेडेड रिस्पॉन्स एक्शन प्लान चरण IV जो AQI के 450 पार करने पर लागू किया जाता है, जिसमें ट्रक प्रतिबंध, निर्माण प्रतिबंध और ऑड-ईवन वाहन योजना शामिल है।" },
        { q: "What is the current cheetah population in India?", qHi: "भारत में चीतों की वर्तमान संख्या क्या है?", a: "The population of Indian-born cheetahs has reached 15 in Kuno National Park.", aHi: "कूनो नेशनल पार्क में भारत में जन्मे चीतों की संख्या 15 तक पहुंच गई है।" }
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
                        {language === "en" ? "December" : "दिसंबर"} <span className="text-primary">2025</span>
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
                            <span>{language === "en" ? "Sahitya Akademi Awards" : "साहित्य अकादमी पुरस्कार"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "8 Important Days" : "8 महत्वपूर्ण दिवस"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Rocket className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "BlueBird Block-2" : "BlueBird Block-2"}</span>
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
                            <div className="text-2xl font-bold text-primary">41%</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Vertical Devolution" : "ऊर्ध्वाधर विकेंद्रीकरण"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">5.25%</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Repo Rate" : "रेपो रेट"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">7.3%</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "GDP projection" : "GDP अनुमान"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">15</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Cheetah Population" : "चीता जनसंख्या"}</div>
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
                                    <h3 className="font-bold">{language === "en" ? "Important Days: December 2025" : "महत्वपूर्ण दिवस: दिसंबर 2025"}</h3>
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
                                    {language === "en" ? "December 2025: Key Numbers" : "दिसंबर 2025: प्रमुख आंकड़े"}
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span>{language === "en" ? "Vertical share (accepted Feb 2026):" : "कर हिस्सेदारी (फरवरी 2026 में स्वीकृत):"}</span><span className="font-bold">41%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Repo Rate:" : "रेपो रेट:"}</span><span className="font-bold">5.25%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "GDP projection (Dec):" : "GDP अनुमान (दिसंबर):"}</span><span className="font-bold">7.3%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "CPI Inflation:" : "CPI मुद्रास्फीति:"}</span><span className="font-bold">~4.8%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "COP30 closing:" : "COP30 समापन:"}</span><span className="font-bold">22 Nov 2025</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "IPL Highest Bid:" : "IPL सर्वोच्च बोली:"}</span><span className="font-bold">₹28.5 Crore</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Cheetah Population (Kuno):" : "चीता जनसंख्या (कूनो):"}</span><span className="font-bold">15</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Farm Fire Incidents (Punjab/Haryana):" : "पराली जलाने की घटनाएँ (पंजाब/हरियाणा):"}</span><span className="font-bold">2,500+</span></div>
                                </div>
                            </div>

                            {/* Download Card */}
                            {/* <div className="rounded-xl border bg-card p-5 text-center">
                                <Download className="w-8 h-8 text-primary mx-auto mb-3" />
                                <h3 className="font-bold mb-2">{language === "en" ? "Read Digest" : "पीडीएफ डाउनलोड करें"}</h3>
                                <p className="text-xs text-muted-foreground mb-3">
                                    {language === "en" ? "Get the complete December 2025 Current Affairs PDF for offline study" : "ऑफलाइन अध्ययन के लिए संपूर्ण दिसंबर 2025 करेंट अफेयर्स पीडीएफ प्राप्त करें"}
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
                            {language === "en" ? "Based on December 2025 current affairs" : "दिसंबर 2025 करेंट अफेयर्स पर आधारित"}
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
                        {language === "en" ? "Practice MCQs based on December 2025 current affairs" : "दिसंबर 2025 करेंट अफेयर्स पर आधारित MCQ का अभ्यास करें"}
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
                        {language === "en" ? "December 2025 Current Affairs for Competitive Exams" : "प्रतियोगी परीक्षाओं के लिए दिसंबर 2025 करेंट अफेयर्स"}
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        {language === "en"
                            ? "This archive includes corrected December monetary policy and BlueBird Block-2 launch notes, with November recaps on the Finance Commission and COP30. Other legacy entries require verification."
                            : "इस संग्रह में दिसंबर मौद्रिक नीति और BlueBird Block-2 प्रक्षेपण के सुधारे गए नोट्स तथा वित्त आयोग और COP30 के नवंबर पुनरावलोकन हैं। अन्य पुरानी प्रविष्टियों का सत्यापन आवश्यक है।"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-3">
                        {language === "en" ? "Legacy source attribution: Chronos Intelligence Hub. Selected entries independently corrected; remaining entries await review." : "पुराना स्रोत: Chronos Intelligence Hub। चयनित प्रविष्टियाँ स्वतंत्र रूप से सुधारी गई हैं; शेष की समीक्षा आवश्यक है।"} <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190975&lang=2&reg=3">PIB</a> · <a className="underline" href="https://unfccc.int/cop30/belem-political-package">UNFCCC</a> · <a className="underline" href="https://www.rbi.org.in/scripts/FS_PressRelease.aspx?prid=61749">RBI</a> · <a className="underline" href="https://www.isro.gov.in/ISRO_EN/LVM3_M6_BlueBird_Block2_Mission.html">ISRO</a>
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
