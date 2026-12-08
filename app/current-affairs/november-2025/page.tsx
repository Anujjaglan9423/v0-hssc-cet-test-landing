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
    BookMarked,
    Film,
    Medal,
    Mountain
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

export default function NovemberCurrentAffairsPage() {
    const [activeCategory, setActiveCategory] = useState("all")
    const [selectedNews, setSelectedNews] = useState<string | null>(null)
    const [showAllFaqs, setShowAllFaqs] = useState(false)
    const [language, setLanguage] = useState<"en" | "hi">("en")

    const newsItems: NewsItem[] = [
        {
            "id": "finance-commission-nov",
            "title": "16th Finance Commission submits report",
            "titleHi": "16वें वित्त आयोग ने रिपोर्ट सौंपी",
            "category": "national",
            "summary": "The Commission chaired by Arvind Panagariya submitted its report to the President on 17 November 2025.",
            "summaryHi": "अरविंद पनगढ़िया की अध्यक्षता वाले आयोग ने 17 नवंबर 2025 को राष्ट्रपति को रिपोर्ट सौंपी।",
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
            id: "asean-summit",
            title: "22nd India-ASEAN Summit in Kuala Lumpur",
            titleHi: "22वां भारत-आसियान शिखर सम्मेलन कुआलालंपुर में",
            category: "international",
            summary: "PM Modi emphasized Digital Public Infrastructure partnership and review of ASEAN-India Trade in Goods Agreement. India proposed unified QR-code-based payment system (UPI-linkage) across all ten ASEAN nations.",
            summaryHi: "प्रधानमंत्री मोदी ने डिजिटल सार्वजनिक बुनियादी ढांचे साझेदारी और भारत-आसियान वस्तु व्यापार समझौते की समीक्षा पर जोर दिया। भारत ने सभी दस आसियान देशों में एकीकृत क्यूआर-कोड-आधारित भुगतान प्रणाली (यूपीआई-लिंकेज) का प्रस्ताव रखा।",
            detailedAnalysis: "The November 2025 summit marked a significant shift from traditional security cooperation to 'Economic Resilience and Digital Integration.' India proposed a unified QR-code-based payment system (UPI-linkage) across all ten ASEAN nations. Currently, Singapore and UAE have integrated, but expanding this to Vietnam and Indonesia is a strategic priority. On the geopolitical front, the 'South China Sea Code of Conduct' was discussed, with India reiterating its stance on UNCLOS 1982 and freedom of navigation. Trade data presented showed India-ASEAN trade crossing $140 billion in FY 2024-25, though the trade deficit remains a concern for New Delhi. The Ministry of External Affairs (MEA) highlighted that the 'India-Myanmar-Thailand Trilateral Highway' is 92% complete, with the final bridges in Myanmar expected to be functional by mid-2026.",
            detailedAnalysisHi: "2025 का शिखर सम्मेलन पारंपरिक सुरक्षा सहयोग से 'आर्थिक लचीलेपन और डिजिटल एकीकरण' की ओर एक महत्वपूर्ण बदलाव का प्रतीक है। भारत ने सभी दस आसियान देशों में एकीकृत क्यूआर-कोड-आधारित भुगतान प्रणाली (यूपीआई-लिंकेज) का प्रस्ताव रखा। वर्तमान में, सिंगापुर और यूएई एकीकृत हो चुके हैं, लेकिन वियतनाम और इंडोनेशिया तक इसका विस्तार करना एक रणनीतिक प्राथमिकता है। भू-राजनीतिक मोर्चे पर, 'दक्षिण चीन सागर आचार संहिता' पर चर्चा की गई, जिसमें भारत ने यूएनसीएलओएस 1982 और नेविगेशन की स्वतंत्रता पर अपने रुख को दोहराया। प्रस्तुत व्यापार आंकड़ों से पता चला कि वित्त वर्ष 2024-25 में भारत-आसियान व्यापार $140 बिलियन को पार कर गया। विदेश मंत्रालय (MEA) ने प्रकाश डाला कि 'भारत-म्यांमार-थाईलैंड त्रिपक्षीय राजमार्ग' 92% पूरा हो चुका है।",
            impact: [
                "UPI integration will facilitate seamless remittances and tourism, benefiting millions of Indian diaspora in SE Asia",
                "AITIGA review aims to provide better market access for Indian MSMEs in ASEAN region",
                "Strengthening ties with ASEAN is crucial for India's Indo-Pacific strategy to counter regional hegemony"
            ],
            impactHi: [
                "यूपीआई एकीकरण सहज प्रेषण और पर्यटन की सुविधा प्रदान करेगा, जिससे दक्षिण पूर्व एशिया में लाखों भारतीय प्रवासियों को लाभ होगा",
                "AITIGA समीक्षा का उद्देश्य आसियान क्षेत्र में भारतीय एमएसएमई के लिए बेहतर बाजार पहुंच प्रदान करना है",
                "आसियान के साथ संबंधों को मजबूत करना क्षेत्रीय आधिपत्य का मुकाबला करने के लिए भारत की इंडो-पैसिफिक रणनीति के लिए महत्वपूर्ण है"
            ],
            staticGk: [
                { fact: "ASEAN Establishment", description: "August 8, 1967, with Bangkok Declaration", factHi: "आसियान स्थापना", descriptionHi: "8 अगस्त, 1967, बैंकॉक घोषणा के साथ" },
                { fact: "India-ASEAN Partnership", description: "Sectoral dialogue partner in 1992, full dialogue partner in 1995", factHi: "भारत-आसियान साझेदारी", descriptionHi: "1992 में क्षेत्रीय वार्ता भागीदार, 1995 में पूर्ण वार्ता भागीदार" },
                { fact: "Act East Policy", description: "Upgraded from 'Look East Policy' in 2014", factHi: "एक्ट ईस्ट नीति", descriptionHi: "2014 में 'लुक ईस्ट नीति' से उन्नत" },
                { fact: "ASEAN Secretariat", description: "Located in Jakarta, Indonesia", factHi: "आसियान सचिवालय", descriptionHi: "जकार्ता, इंडोनेशिया में स्थित" }
            ],
            examSignificance: {
                prelims: "ASEAN member countries, AITIGA, location-based questions on Trilateral Highway",
                mains: "GS Paper II - India's Act East Policy, maritime security in Indo-Pacific, digital diplomacy",
                prelimsHi: "आसियान सदस्य देश, AITIGA, त्रिपक्षीय राजमार्ग पर स्थान-आधारित प्रश्न",
                mainsHi: "जीएस पेपर II - भारत की एक्ट ईस्ट नीति, इंडो-पैसिफिक में समुद्री सुरक्षा, डिजिटल कूटनीति"
            }
        },
        {
            "id": "gdp-green-deposits",
            "title": "Q2 FY2025–26 GDP estimate: 8.2%",
            "titleHi": "वित्त वर्ष 2025–26 दूसरी तिमाही GDP अनुमान: 8.2%",
            "category": "economy",
            "summary": "The NSO release of 28 November 2025 estimated year-on-year real GDP growth at 8.2% for July–September 2025.",
            "summaryHi": "28 नवंबर 2025 की NSO विज्ञप्ति में जुलाई–सितंबर 2025 की वास्तविक GDP की सालाना वृद्धि 8.2% आंकी गई।",
            "detailedAnalysis": "The estimate used constant 2011–12 prices. The comparable second quarter of FY2024–25 had growth of 5.6%. Real GDP adjusts for price changes; nominal GDP uses current prices. This is the historical release estimate, which can be revised in later national accounts.",
            "detailedAnalysisHi": "इस अनुमान में 2011–12 के स्थिर मूल्य उपयोग हुए। वित्त वर्ष 2024–25 की समान तिमाही में वृद्धि 5.6% थी। वास्तविक GDP कीमतों के बदलाव का समायोजन करती है, जबकि नाममात्र GDP वर्तमान कीमतों पर होती है। यह उस समय जारी अनुमान है, जिसमें बाद में संशोधन हो सकता है।",
            "impact": [
                "8.2% in Q2, as released 28 November 2025",
                "5.6% in Q2 FY2024–25"
            ],
            "impactHi": [
                "28 नवंबर 2025 के अनुसार 8.2%",
                "वित्त वर्ष 2024–25 की दूसरी तिमाही में 5.6%"
            ],
            "staticGk": [
                {
                    "fact": "Real GDP growth",
                    "description": "8.2% in Q2, as released 28 November 2025",
                    "factHi": "वास्तविक GDP वृद्धि",
                    "descriptionHi": "28 नवंबर 2025 के अनुसार 8.2%"
                },
                {
                    "fact": "Comparison",
                    "description": "5.6% in Q2 FY2024–25",
                    "factHi": "तुलना",
                    "descriptionHi": "वित्त वर्ष 2024–25 की दूसरी तिमाही में 5.6%"
                },
                {
                    "fact": "Publisher",
                    "description": "NSO, MoSPI",
                    "factHi": "प्रकाशक",
                    "descriptionHi": "NSO, MoSPI"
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
            "id": "shukrayaan-agni",
            "title": "ISRO launches CMS-03",
            "titleHi": "ISRO ने CMS-03 का प्रक्षेपण किया",
            "category": "science",
            "summary": "On 2 November 2025, LVM3-M5 launched the CMS-03 communication satellite.",
            "summaryHi": "2 नवंबर 2025 को LVM3-M5 ने CMS-03 संचार उपग्रह प्रक्षेपित किया।",
            "detailedAnalysis": "The launch was the fifth operational flight of LVM3. CMS-03 is also identified as GSAT-7R in ISRO's spacecraft list. Distinguish the launch vehicle from its satellite payload. This mission is documented in ISRO's launch record; it is not evidence of an Agni-VI trial or Venus mission test.",
            "detailedAnalysisHi": "यह LVM3 की पाँचवीं परिचालन उड़ान थी। ISRO की अंतरिक्षयान सूची में CMS-03 को GSAT-7R भी कहा गया है। प्रक्षेपण यान और उसके उपग्रह पेलोड में अंतर समझें। यह मिशन ISRO के अभिलेख में है; इससे अग्नि-VI या शुक्र मिशन परीक्षण की पुष्टि नहीं होती।",
            "impact": [
                "2 November 2025",
                "LVM3-M5"
            ],
            "impactHi": [
                "2 नवंबर 2025",
                "LVM3-M5"
            ],
            "staticGk": [
                {
                    "fact": "Launch date",
                    "description": "2 November 2025",
                    "factHi": "प्रक्षेपण तिथि",
                    "descriptionHi": "2 नवंबर 2025"
                },
                {
                    "fact": "Vehicle",
                    "description": "LVM3-M5",
                    "factHi": "यान",
                    "descriptionHi": "LVM3-M5"
                },
                {
                    "fact": "Payload",
                    "description": "CMS-03 communication satellite",
                    "factHi": "पेलोड",
                    "descriptionHi": "CMS-03 संचार उपग्रह"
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
            id: "air-quality-cop30",
            title: "Air Quality Crisis in North India & COP30 Preparations",
            titleHi: "उत्तर भारत में वायु गुणवत्ता संकट और COP30 की तैयारियाँ",
            category: "environment",
            summary: "Delhi-NCR AQI crossed 'Severe+' category (500+) in November. CAQM invoked GRAP Stage IV. Stubble burning incidents decreased by 15% but meteorological factors trapped pollutants. India presented National Adaptation Plan ahead of COP30.",
            summaryHi: "दिल्ली-एनसीआर में AQI नवंबर में 'गंभीर+' श्रेणी (500+) को पार कर गया। CAQM ने GRAP चरण IV लागू किया। पराली जलाने की घटनाओं में 15% की कमी आई लेकिन मौसम संबंधी कारकों ने प्रदूषकों को रोक लिया। भारत ने COP30 से पहले राष्ट्रीय अनुकूलन योजना प्रस्तुत की।",
            detailedAnalysis: "The annual air pollution crisis in North India reached its peak in the second week of November. The Commission for Air Quality Management (CAQM) invoked Stage IV of the Graded Response Action Plan (GRAP). Analysis showed that while stubble burning incidents in Punjab and Haryana decreased by 15% compared to 2024 due to the 'Pusa Bio-decomposer' and crop diversification, meteorological factors like low wind speed and 'temperature inversion' trapped pollutants. Globally, India prepared for COP30 (Belem, Brazil) by focusing on the 'Global Green Credit Initiative.' India is advocating for a definition of 'Climate Finance' that includes easy technology transfer to the Global South. The Ministry of Environment, Forest and Climate Change (MoEFCC) reported that India's installed non-fossil fuel capacity reached 48% of the total mix in November 2025, nearing the 50% goal set for 2030.",
            detailedAnalysisHi: "उत्तर भारत में वार्षिक वायु प्रदूषण संकट नवंबर के दूसरे सप्ताह में अपने चरम पर पहुंच गया। वायु गुणवत्ता प्रबंधन आयोग (CAQM) ने ग्रेडेड रिस्पांस एक्शन प्लान (GRAP) के चरण IV को लागू किया। विश्लेषण से पता चला कि 'पूसा बायो-डीकंपोजर' और फसल विविधीकरण के कारण पंजाब और हरियाणा में पराली जलाने की घटनाओं में 2024 की तुलना में 15% की कमी आई, लेकिन कम हवा की गति और 'तापमान व्युत्क्रमण' जैसे मौसम संबंधी कारकों ने प्रदूषकों को रोक लिया। वैश्विक स्तर पर, भारत ने 'ग्लोबल ग्रीन क्रेडिट इनिशिएटिव' पर ध्यान केंद्रित करके COP30 (बेलेम, ब्राजील) के लिए तैयारी की। भारत 'जलवायु वित्त' की ऐसी परिभाषा की वकालत कर रहा है जिसमें ग्लोबल साउथ को आसान तकनीक हस्तांतरण शामिल हो। पर्यावरण, वन और जलवायु परिवर्तन मंत्रालय (MoEFCC) ने रिपोर्ट दी कि भारत की स्थापित गैर-जीवाश्म ईंधन क्षमता नवंबर 2025 में कुल मिश्रण का 48% तक पहुंच गई, जो 2030 के लिए निर्धारित 50% लक्ष्य के करीब है।",
            impact: [
                "Public health crisis leads to increased respiratory diseases and loss of productivity in NCR region",
                "Stricter enforcement of Environment Protection Act (1986) and transition to Electric Vehicles (EVs)",
                "Shift toward 'Circular Economy' and 'Green Hydrogen' essential to mitigate long-term pollution"
            ],
            impactHi: [
                "सार्वजनिक स्वास्थ्य संकट से श्वसन रोगों में वृद्धि और एनसीआर क्षेत्र में उत्पादकता की हानि होती है",
                "पर्यावरण संरक्षण अधिनियम (1986) का सख्त प्रवर्तन और इलेक्ट्रिक वाहनों (ईवी) में संक्रमण",
                "दीर्घकालिक प्रदूषण को कम करने के लिए 'चक्रीय अर्थव्यवस्था' और 'ग्रीन हाइड्रोजन' की ओर बदलाव आवश्यक"
            ],
            staticGk: [
                { fact: "AQI Categories", description: "Good (0-50), Satisfactory (51-100), Moderate (101-200), Poor (201-300), Very Poor (301-400), Severe (401-500)", factHi: "AQI श्रेणियाँ", descriptionHi: "अच्छा (0-50), संतोषजनक (51-100), मध्यम (101-200), खराब (201-300), बहुत खराब (301-400), गंभीर (401-500)" },
                { fact: "CAQM", description: "Statutory body under CAQM Act, 2021", factHi: "CAQM", descriptionHi: "CAQM अधिनियम, 2021 के तहत वैधानिक निकाय" },
                { fact: "COP", description: "Conference of Parties - supreme decision-making body of UNFCCC", factHi: "COP", descriptionHi: "पार्टियों का सम्मेलन - UNFCCC का सर्वोच्च निर्णय लेने वाला निकाय" },
                { fact: "Paris Agreement", description: "2015 agreement to limit global warming to well below 2°C", factHi: "पेरिस समझौता", descriptionHi: "2015 समझौता वैश्विक तापमान वृद्धि को 2°C से काफी नीचे सीमित करने के लिए" }
            ],
            examSignificance: {
                prelims: "GRAP stages, AQI pollutants, CAQM powers",
                mains: "GS Paper III - Air pollution challenges, climate change mitigation, India's COP30 preparations",
                prelimsHi: "GRAP चरण, AQI प्रदूषक, CAQM की शक्तियाँ",
                mainsHi: "जीएस पेपर III - वायु प्रदूषण चुनौतियाँ, जलवायु परिवर्तन शमन, भारत की COP30 तैयारियाँ"
            }
        }
    ]

    const awardsAndPersons = [
        { title: "56th International Film Festival of India (IFFI) 2025", titleHi: "56वां भारतीय अंतर्राष्ट्रीय फिल्म महोत्सव (IFFI) 2025", winner: "Goa, November 20-28, 2025", winnerHi: "गोवा, 20-28 एवंबर, 2025", detail: "Theme: 'Cinema in the Age of AI'. Golden Peacock Award for Best Film won by an international feature. Dadasaheb Phalke Award conferred on veteran actor. Satyajit Ray Lifetime Achievement Award to world-renowned director. Film Facilitation Office announced new incentives for foreign filmmakers to 'Shoot in India'.", detailHi: "थीम: 'एआई के युग में सिनेमा'। सर्वश्रेष्ठ फिल्म के लिए गोल्डन पीकॉक अवार्ड एक अंतरराष्ट्रीय फिल्म ने जीता। दादा साहब फाल्के पुरस्कार वरिष्ठ अभिनेता को प्रदान किया गया। सत्यजीत रे लाइफटाइम अचीवमेंट अवार्ड विश्व प्रसिद्ध निर्देशक को। फिल्म सुविधा कार्यालय ने 'शूट इन इंडिया' के लिए विदेशी फिल्म निर्माताओं के लिए नए प्रोत्साहनों की घोषणा की।" },
        { title: "39th National Games 2025", titleHi: "39वें राष्ट्रीय खेल 2025", winner: "Services topped medal tally", winnerHi: "सर्विसेज ने पदक तालिका में शीर्ष स्थान प्राप्त किया", detail: "Held in Uttarakhand. Services topped once again, followed by Maharashtra and Haryana. Games served as selection trial for 2026 Asian Games.", detailHi: "उत्तराखंड में आयोजित। सर्विसेज एक बार फिर शीर्ष पर रहा, उसके बाद महाराष्ट्र और हरियाणा का स्थान रहा। ये खेल 2026 के एशियाई खेलों के लिए चयन परीक्षण के रूप में काम करते थे।" },
        { title: "ICC Champions Trophy 2025 Preparations", titleHi: "ICC चैंपियंस ट्रॉफी 2025 की तैयारियाँ", winner: "Venues finalized for early 2026", winnerHi: "2026 की शुरुआत के लिए स्थान अंतिम रूप दिए गए", detail: "BCCI and ICC held high-level meetings regarding participation and neutral venues. PV Sindhu/Lakshya Sen reached finals of China Masters, maintaining top-10 BWF rankings.", detailHi: "BCCI और ICC ने भागीदारी और तटस्थ स्थानों के संबंध में उच्च स्तरीय बैठकें कीं। पीवी सिंधु/लक्ष्य सेन चीन मास्टर्स के फाइनल में पहुंचे, जिससे उनकी शीर्ष-10 BWF रैंकिंग बनी रही।" }
    ]

    const importantDays = [
        { date: "Nov 5", day: "World Tsunami Awareness Day", dayHi: "विश्व सुनामी जागरूकता दिवस", theme: "Fighting Inequality for a Resilient Future", themeHi: "लचीले भविष्य के लिए असमानता से लड़ना" },
        { date: "Nov 9", day: "Uttarakhand Foundation Day", dayHi: "उत्तराखंड स्थापना दिवस", theme: "Progressive Uttarakhand", themeHi: "प्रगतिशील उत्तराखंड" },
        { date: "Nov 11", day: "National Education Day", dayHi: "राष्ट्रीय शिक्षा दिवस", theme: "Innovation for Future Learning", themeHi: "भविष्य की शिक्षा के लिए नवाचार" },
        { date: "Nov 15", day: "Janjatiya Gaurav Divas", dayHi: "जनजातीय गौरव दिवस", theme: "Tribal Pride & Sustainable Living", themeHi: "जनजातीय गौरव और सतत जीवन" },
        { date: "Nov 19", day: "World Toilet Day", dayHi: "विश्व शौचालय दिवस", theme: "Accelerating Change", themeHi: "परिवर्तन में तेजी लाना" },
        { date: "Nov 26", day: "Constitution Day", dayHi: "संविधान दिवस", theme: "The Spirit of the Republic", themeHi: "गणतंत्र की भावना" }
    ]

    const filteredNews = activeCategory === "all"
        ? newsItems
        : newsItems.filter(item => item.category === activeCategory)

    const selectedNewsItem = newsItems.find(item => item.id === selectedNews)

    const faqs = [
        {"q":"What is the divisible pool in Finance Commission context?","qHi":"वित्त आयोग के संदर्भ में विभाज्य पूल क्या है?","a":"The shareable proceeds of Union taxes under Article 270, subject to constitutional exclusions.","aHi":"अनुच्छेद 270 के अंतर्गत संवैधानिक अपवादों को छोड़कर साझा किए जाने योग्य केंद्रीय कर प्राप्तियाँ।"},
        { q: "What is the India-Myanmar-Thailand Trilateral Highway?", qHi: "भारत-म्यांमार-थाईलैंड त्रिपक्षीय राजमार्ग क्या है?", a: "A highway project connecting India to Southeast Asia, currently 92% complete, expected to be fully functional by mid-2026.", aHi: "एक राजमार्ग परियोजना जो भारत को दक्षिण पूर्व एशिया से जोड़ती है, वर्तमान में 92% पूर्ण, मध्य-2026 तक पूरी तरह से कार्यात्मक होने की उम्मीद है।" },
        {"q":"What was India's GDP growth in Q2 of FY 2025-26?","qHi":"वित्त वर्ष 2025-26 की दूसरी तिमाही में GDP वृद्धि क्या थी?","a":"8.2% in the NSO estimate published on 28 November 2025.","aHi":"28 नवंबर 2025 को प्रकाशित NSO अनुमान में 8.2%।"},
        {"q":"Which satellite launched on 2 November 2025?","qHi":"2 नवंबर 2025 को कौन सा उपग्रह प्रक्षेपित हुआ?","a":"CMS-03 was launched aboard LVM3-M5 on 2 November 2025.","aHi":"2 नवंबर 2025 को LVM3-M5 से CMS-03 प्रक्षेपित हुआ।"},
        {"q":"What kind of satellite is CMS-03?","qHi":"CMS-03 किस प्रकार का उपग्रह है?","a":"A communication satellite.","aHi":"संचार उपग्रह।"},
        { q: "What was the theme of IFFI 2025?", qHi: "IFFI 2025 की थीम क्या थी?", a: "The 56th IFFI focused on 'Cinema in the Age of AI' and was held in Goa from November 20-28, 2025.", aHi: "56वें IFFI का ध्यान 'एआई के युग में सिनेमा' पर था और यह 20-28 नवंबर, 2025 तक गोवा में आयोजित किया गया था।" }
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
                        {language === "en" ? "November" : "नवंबर"} <span className="text-primary">2025</span>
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
                            <Film className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "IFFI 2025" : "IFFI 2025"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "6 Important Days" : "6 महत्वपूर्ण दिवस"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-1.5 rounded-full border">
                            <Rocket className="w-4 h-4 text-primary" />
                            <span>{language === "en" ? "CMS-03" : "CMS-03"}</span>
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
                            <div className="text-2xl font-bold text-primary">17 Nov</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "FC report date" : "वित्त आयोग रिपोर्ट तिथि"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">8.2%</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "GDP Growth (Q2)" : "जीडीपी वृद्धि (Q2)"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">48%</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Non-Fossil Capacity" : "गैर-जीवाश्म क्षमता"}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">CMS-03</div>
                            <div className="text-xs text-muted-foreground">{language === "en" ? "Satellite" : "उपग्रह"}</div>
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
                                    <h3 className="font-bold">{language === "en" ? "Important Days: November 2025" : "महत्वपूर्ण दिवस: नवंबर 2025"}</h3>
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
                                    {language === "en" ? "November 2025: Key Numbers" : "नवंबर 2025: प्रमुख आंकड़े"}
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span>{language === "en" ? "FC report date:" : "वित्त आयोग रिपोर्ट तिथि:"}</span><span className="font-bold">17 Nov 2025</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "GDP Growth (Q2):" : "जीडीपी वृद्धि (Q2):"}</span><span className="font-bold">8.2%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Manufacturing Growth:" : "विनिर्माण वृद्धि:"}</span><span className="font-bold">8.4%</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "GNPA Ratio:" : "GNPA अनुपात:"}</span><span className="font-bold">2.2% (12-yr low)</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Non-Fossil Capacity:" : "गैर-जीवाश्म क्षमता:"}</span><span className="font-bold">48% of total</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Satellite:" : "उपग्रह:"}</span><span className="font-bold">CMS-03</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Stubble Burning Reduction:" : "पराली जलाने में कमी:"}</span><span className="font-bold">15% (YoY)</span></div>
                                    <div className="flex justify-between"><span>{language === "en" ? "Trilateral Highway Completion:" : "त्रिपक्षीय राजमार्ग पूर्णता:"}</span><span className="font-bold">92%</span></div>
                                </div>
                            </div>

                            {/* Download Card */}
                            {/* <div className="rounded-xl border bg-card p-5 text-center">
                                <Download className="w-8 h-8 text-primary mx-auto mb-3" />
                                <h3 className="font-bold mb-2">{language === "en" ? "Read Digest" : "पीडीएफ डाउनलोड करें"}</h3>
                                <p className="text-xs text-muted-foreground mb-3">
                                    {language === "en" ? "Get the complete November 2025 Current Affairs PDF for offline study" : "ऑफलाइन अध्ययन के लिए संपूर्ण नवंबर 2025 करेंट अफेयर्स पीडीएफ प्राप्त करें"}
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
                            {language === "en" ? "Based on November 2025 current affairs" : "नवंबर 2025 करेंट अफेयर्स पर आधारित"}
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
                        {language === "en" ? "Practice MCQs based on November 2025 current affairs" : "नवंबर 2025 करेंट अफेयर्स पर आधारित MCQ का अभ्यास करें"}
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
                        {language === "en" ? "November 2025 Current Affairs for Competitive Exams" : "प्रतियोगी परीक्षाओं के लिए नवंबर 2025 करेंट अफेयर्स"}
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        {language === "en"
                            ? "This archive includes corrected notes on the Finance Commission report submission, November GDP release and CMS-03 mission. Other legacy entries require verification before examination use."
                            : "इस संग्रह में वित्त आयोग की रिपोर्ट, नवंबर GDP विज्ञप्ति और CMS-03 मिशन पर सुधारे गए नोट्स हैं। परीक्षा के लिए अन्य पुरानी प्रविष्टियों का सत्यापन आवश्यक है।"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-3">
                        {language === "en" ? "Legacy source attribution: Chronos Intelligence Hub. Selected entries independently corrected; remaining entries await review." : "पुराना स्रोत: Chronos Intelligence Hub। चयनित प्रविष्टियाँ स्वतंत्र रूप से सुधारी गई हैं; शेष की समीक्षा आवश्यक है।"} <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190975&lang=2&reg=3">PIB finance</a> · <a className="underline" href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2195851&lang=2&reg=3">NSO GDP</a> · <a className="underline" href="https://www.isro.gov.in/LVM3_M5_CMS_03_MISSION.html">ISRO</a>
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
