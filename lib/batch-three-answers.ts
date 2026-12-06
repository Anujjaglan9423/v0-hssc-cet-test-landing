import type { BatchThreeStudyKey } from "./batch-three-study"

type BilingualText = readonly [english: string, hindi: string]
type Reference = { href: string; label: BilingualText }

export type StudyAnswer = {
  question: BilingualText
  answer: BilingualText
  sources: readonly Reference[]
}

export type AnswerGuide = { path: string; items: readonly [StudyAnswer, StudyAnswer] }

export const ANSWERS_UPDATED = "2026-12-06"

const references = {
  pension: { href: "https://sewa.haryana.gov.in/old-age-samman-allowance-scheme/", label: ["Haryana Social Justice Department", "हरियाणा सामाजिक न्याय विभाग"] },
  beti: { href: "https://wcdhry.gov.in/schemes-for-children/abhb/", label: ["Haryana Women and Child Development Department", "हरियाणा महिला एवं बाल विकास विभाग"] },
  topicIndex: { href: "/current-affairs#by-topic", label: ["CET TEST topic index", "CET TEST विषय सूची"] },
  ukBook: { href: "/current-affairs/uttarakhand-current-affairs-2026", label: ["Uttarakhand study book", "उत्तराखंड अध्ययन पुस्तक"] },
  chapters: { href: "/current-affairs/uttarakhand-current-affairs-2026#chapter-index", label: ["Uttarakhand chapter list", "उत्तराखंड अध्याय सूची"] },
  mixed: { href: "/current-affairs/uttarakhand-current-affairs-2026/revision", label: ["Bilingual revision chapter", "द्विभाषी पुनरावृत्ति अध्याय"] },
  mixedIndex: { href: "/current-affairs/uttarakhand-current-affairs-2026/revision#question-index", label: ["Mixed revision question index", "मिश्रित पुनरावृत्ति के प्रश्नों की सूची"] },
  padma: { href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2218547&lang=2&reg=3", label: ["Home Ministry’s 2026 Padma Awards list", "गृह मंत्रालय की 2026 पद्म पुरस्कार सूची"] },
  uccStart: { href: "https://www.ucc.uk.gov.in/server/file/uploads/shared-files/ucc-rules-2025-en.pdf#page=2", label: ["Uttarakhand UCC commencement notice", "उत्तराखंड समान नागरिक संहिता लागू होने की अधिसूचना"] },
  uccOrders: { href: "https://www.ucc.uk.gov.in/government-orders", label: ["Uttarakhand UCC Government Orders", "उत्तराखंड समान नागरिक संहिता के शासनादेश"] },
  budget: { href: "https://cdnbbsr.s3waas.gov.in/s3c65d7bd70fe3e5e3a2f3de681edc193d/uploads/2026/03/20260310576110463.pdf#page=2", label: ["Uttarakhand Budget at a Glance 2026–27", "उत्तराखंड बजट सार 2026–27"] },
  corridor: { href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2251855&lang=2&reg=48", label: ["PIB inauguration release", "उद्घाटन पर पीआईबी की विज्ञप्ति"] },
  corridorAbout: { href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2251528&lang=1&reg=3", label: ["PIB project summary", "पीआईबी का परियोजना विवरण"] },
  niti: { href: "https://www.incredibleindia.gov.in/en/festivals-and-events/uttarakhand/niti-valley-ultra-extreme-run", label: ["Ministry of Tourism event record", "पर्यटन मंत्रालय का आयोजन विवरण"] },
  litchi: { href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2275271&lang=2&reg=48", label: ["PIB and APEDA litchi export release", "पीआईबी और एपीडा की लीची निर्यात विज्ञप्ति"] },
  lipulekh: { href: "https://sansad.in/getFile/annex/271/AU2170_kWrlPl.pdf?source=pqars#page=1", label: ["Ministry of External Affairs reply to Parliament", "विदेश मंत्रालय का संसद में उत्तर"] },
  harela: { href: "https://governoruk.gov.in/15-07-2026governor-extends-greetings-to-the-people-of-the-state-on-the-occasion-of-harela-festival/", label: ["Lok Bhavan’s July 2026 Harela message", "लोक भवन का जुलाई 2026 का हरेला संदेश"] },
  ukActs: { href: "https://highcourtofuttarakhand.gov.in/uttarakhand-act/", label: ["Uttarakhand High Court’s state Acts index", "उत्तराखंड उच्च न्यायालय की राज्य अधिनियम सूची"] },
  ukWage: { href: "https://labour.uk.gov.in/document-category/acts-rules/", label: ["Uttarakhand Labour Department Acts & Rules", "उत्तराखंड श्रम विभाग के अधिनियम और नियम"] },
  wageAct: { href: "https://www.indiacode.nic.in/indiacode/handle/123456789/15793?view_type=browse", label: ["India Code, Code on Wages 2019", "इंडिया कोड, मजदूरी संहिता 2019"] },
  yudh: { href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310476&lang=1&reg=3", label: ["Ministry of Defence opening announcement", "रक्षा मंत्रालय की उद्घाटन सूचना"] },
  nationalSep: { href: "/current-affairs/september-2026", label: ["National September 2026 digest", "सितंबर 2026 का राष्ट्रीय संकलन"] },
  oath: { href: "https://governoruk.gov.in/19-10-2026dr-dhal-singh-bisen-governor-designate-of-uttarakhand-took-oath-as-the-governor-of-uttarakhand-at-lok-bhavan-on-monday/", label: ["Lok Bhavan oath report", "लोक भवन की शपथ समारोह रिपोर्ट"] },
  pmay: { href: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2319398&lang=2&reg=48", label: ["Ministry of Housing and Urban Affairs award table", "आवासन और शहरी कार्य मंत्रालय की पुरस्कार तालिका"] },
  accordDeclaration: { href: "https://www.govinfo.gov/app/details/DCPD-202000685", label: ["U.S. Government Publishing Office declaration", "अमेरिकी सरकारी प्रकाशन कार्यालय की घोषणा"] },
  accordTreaty: { href: "https://treaties.un.org/Pages/showDetails.aspx?clang=_en&objid=08000002805a7d1f", label: ["UN Treaty Collection, UAE–Israel treaty", "संयुक्त राष्ट्र संधि संग्रह, अमीरात–इज़राइल संधि"] },
  accordBahrain: { href: "https://trumpwhitehouse.archives.gov/briefings-statements/abraham-accords-declaration-peace-cooperation-constructive-diplomatic-friendly-relations/", label: ["White House archive, Bahrain–Israel declaration", "व्हाइट हाउस अभिलेख, बहरीन–इज़राइल घोषणा"] },
  mathas: { href: "https://www.srisharadapeetham.com/history/amnaya-peethams", label: ["Sri Sringeri Sharada Peetham, the four peethams", "श्री शृंगेरी शारदा पीठ, चार पीठों का विवरण"] },
  oneness: { href: "https://oneness.mp.gov.in/ekatma", label: ["Madhya Pradesh Statue of Oneness project", "मध्य प्रदेश की एकात्मता की प्रतिमा परियोजना"] },
  nasa: { href: "https://www.nasa.gov/mission/artemis-ii/", label: ["NASA Artemis II mission record", "नासा का आर्टेमिस II मिशन रिकॉर्ड"] },
  nasaReturn: { href: "https://www.nasa.gov/news-release/NASA-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/", label: ["NASA mission recovery report", "नासा की मिशन वापसी रिपोर्ट"] },
  phalke: { href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313663&lang=2&reg=48", label: ["PIB National Film Awards ceremony report", "पीआईबी की राष्ट्रीय फिल्म पुरस्कार समारोह रिपोर्ट"] },
  booker: { href: "https://thebookerprizes.com/the-booker-library/prize-years/international/2026", label: ["The Booker Prizes’ 2026 results", "बुकर पुरस्कारों के 2026 के परिणाम"] },
  conserve: { href: "https://minamataconvention.org/en/projects/conservation-biodiversity-its-sustainable-use-fair-and-equitable-sharing-benefits-india", label: ["Minamata Convention project record", "मिनामाता अभिसमय का परियोजना रिकॉर्ड"] },
  gef: { href: "https://www.unep.org/en/news-and-stories/speech/gef-and-unep-enabling-environmental-action", label: ["UNEP’s GEF history", "UNEP का GEF इतिहास विवरण"] },
  bricsEmbassy: { href: "https://www.eoiriyadh.gov.in/section/press-releases/18th-brics-summit-2026-new-delhi/", label: ["Indian Embassy summit announcement", "भारतीय दूतावास की सम्मेलन सूचना"] },
  bricsPmo: { href: "https://www.pmindia.gov.in/en/news_updates/brics-new-delhi-declaration-building-for-resilience-innovation-cooperation-and-sustainability-september-12-2026/", label: ["Prime Minister’s Office declaration text", "प्रधानमंत्री कार्यालय की घोषणा का पाठ"] },
  capf: { href: "https://indiacode.gov.in/server/api/core/bitstreams/d724393c-3251-45f7-91b9-0ca4be6311f0/content", label: ["India Code, Act text and commencement notice", "इंडिया कोड, अधिनियम और लागू होने की अधिसूचना"] },
  coal: { href: "https://coal.gov.in/sites/default/files/2026-05/Press13may26.pdf", label: ["Ministry of Coal Cabinet approval release", "कोयला मंत्रालय की कैबिनेट मंजूरी विज्ञप्ति"] },
  syngas: { href: "https://www.coal.gov.in/sites/default/files/2025-01/Pib27dec.pdf#page=17", label: ["Ministry of Coal explanation of syngas", "कोयला मंत्रालय का संश्लेषण गैस विवरण"] },
  ioa: { href: "https://olympic.ind.in/cwg-2026/", label: ["Indian Olympic Association results", "भारतीय ओलंपिक संघ के परिणाम"] },
  cwg2030: { href: "https://www.commonwealthsport.com/news/4408937/amdavad-india-confirmed-as-host-of-the-2030-centenary-games", label: ["Commonwealth Sport host confirmation", "कॉमनवेल्थ स्पोर्ट की मेजबानी की पुष्टि"] },
  prs131: { href: "https://prsindia.org/billtrack/the-constitution-131st-amendment-bill-2026", label: ["PRS Bill status and introduced text", "PRS का विधेयक रिकॉर्ड और पेश किया गया पाठ"] },
  lamitiye: { href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2236791&lang=1&reg=3", label: ["Ministry of Defence LAMITIYE release", "रक्षा मंत्रालय की लामितिये विज्ञप्ति"] },
  tiger: { href: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2333530&lang=1&reg=1", label: ["Ministry of Defence Tiger Triumph completion release", "रक्षा मंत्रालय की टाइगर ट्रायम्फ समापन विज्ञप्ति"] },
} satisfies Record<string, Reference>

export const batchThreeAnswers = {
  "welfare-schemes": {
    path: "/haryana-gk/welfare-schemes",
    items: [
      {
        question: ["What is Haryana’s Old Age Samman Allowance rate?", "हरियाणा का वृद्धावस्था सम्मान भत्ता कितना है?"],
        answer: ["Haryana’s Old Age Samman Allowance is ₹3,200 per month from 1 November 2025. The scheme is for eligible Haryana residents aged 60 or above and applies a combined annual income limit of ₹3 lakh for the applicant and spouse.", "हरियाणा का वृद्धावस्था सम्मान भत्ता 1 नवंबर 2025 से ₹3,200 प्रति माह है। यह योजना 60 वर्ष या उससे अधिक आयु के पात्र हरियाणा निवासियों के लिए है। आवेदक और जीवनसाथी की संयुक्त वार्षिक आय की सीमा ₹3 लाख है।"],
        sources: [references.pension],
      },
      {
        question: ["What is Aapki Beti Hamari Beti Yojana?", "आपकी बेटी हमारी बेटी योजना क्या है?"],
        answer: ["It is a Haryana Government scheme under which ₹21,000 is invested with the Life Insurance Corporation in the name of an eligible girl. The Women and Child Development Department lists which births and family categories qualify.", "यह हरियाणा सरकार की योजना है। इसमें पात्र बालिका के नाम पर भारतीय जीवन बीमा निगम में ₹21,000 का निवेश किया जाता है। महिला एवं बाल विकास विभाग की सूची में पात्र जन्म और परिवार श्रेणियाँ दी गई हैं।"],
        sources: [references.beti],
      },
    ],
  },
  "current-affairs": {
    path: "/current-affairs",
    items: [
      {
        question: ["Where can I study Current Affairs 2026 for competitive exams in Hindi and English?", "प्रतियोगी परीक्षाओं के लिए 2026 के करेंट अफेयर्स हिंदी और अंग्रेज़ी में कहाँ पढ़ें?"],
        answer: ["Use the CET TEST topic index for bilingual notes on national and international affairs. The hub also links to the September 2026 national digest and the January–October 2026 Uttarakhand study book.", "राष्ट्रीय और अंतरराष्ट्रीय विषयों के द्विभाषी नोट्स CET TEST की विषय सूची में हैं। यहाँ सितंबर 2026 का राष्ट्रीय संकलन और जनवरी से अक्टूबर 2026 की उत्तराखंड अध्ययन पुस्तक भी मिलती है।"],
        sources: [references.topicIndex],
      },
      {
        question: ["Which current affairs collection should UKSSSC candidates open for state news?", "UKSSSC के लिए उत्तराखंड की घटनाएँ किस संकलन में पढ़ें?"],
        answer: ["Use the Uttarakhand Current Affairs 2026 study book for state news. It organises Hindi–English practice by month and includes a mixed revision chapter.", "राज्य की घटनाओं के लिए उत्तराखंड करेंट अफेयर्स 2026 अध्ययन पुस्तक खोलें। इसमें हिंदी–अंग्रेज़ी अभ्यास महीनेवार दिया गया है और एक मिश्रित पुनरावृत्ति अध्याय भी है।"],
        sources: [references.ukBook],
      },
    ],
  },
  "uttarakhand-current-affairs-2026": {
    path: "/current-affairs/uttarakhand-current-affairs-2026",
    items: [
      {
        question: ["What months does the Uttarakhand Current Affairs 2026 study book cover?", "उत्तराखंड करेंट अफेयर्स 2026 अध्ययन पुस्तक में कौन-से महीने हैं?"],
        answer: ["It covers January through October 2026 in ten monthly chapters plus mixed revision. The study book contains 300 multiple-choice questions across those sections.", "इसमें जनवरी से अक्टूबर 2026 तक के दस मासिक अध्याय और एक मिश्रित अभ्यास अध्याय हैं। इन खंडों में कुल 300 बहुविकल्पीय प्रश्न हैं।"],
        sources: [references.chapters],
      },
      {
        question: ["Can I practise the Uttarakhand current affairs questions in Hindi and English?", "क्या उत्तराखंड करेंट अफेयर्स के प्रश्न हिंदी और अंग्रेज़ी दोनों में हल कर सकते हैं?"],
        answer: ["Yes. The chapter pages show questions, four choices, answers and explanations in both languages. Use the study book’s practice mode to attempt questions and save items for revision.", "हाँ। हर मासिक अध्याय में प्रश्न, चार विकल्प, उत्तर और व्याख्या दोनों भाषाओं में हैं। अभ्यास मोड में प्रश्न हल करें और पुनरावृत्ति के लिए प्रश्न सहेजें।"],
        sources: [references.mixed],
      },
    ],
  },
  "january": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/january",
    items: [
      {
        question: ["Which Padma honour was announced for Bhagat Singh Koshyari in January 2026?", "जनवरी 2026 में भगत सिंह कोश्यारी के लिए किस पद्म सम्मान की घोषणा हुई?"],
        answer: ["Bhagat Singh Koshyari was named for the Padma Bhushan in the 25 January 2026 Padma Awards announcement, in the field of public affairs.", "25 जनवरी 2026 की पद्म पुरस्कार घोषणा में भगत सिंह कोश्यारी को लोक कार्य क्षेत्र में पद्म भूषण के लिए नामित किया गया।"],
        sources: [references.padma],
      },
      {
        question: ["What is the order of the three Padma Awards?", "तीनों पद्म पुरस्कारों का क्रम क्या है?"],
        answer: ["From highest to lowest, the three Padma categories are Padma Vibhushan, Padma Bhushan and Padma Shri. Match the recipient to their category in the relevant year’s official list.", "ऊँचे से नीचे का क्रम पद्म विभूषण, पद्म भूषण और पद्म श्री है। प्राप्तकर्ता का सही पुरस्कार जानने के लिए उसी वर्ष की आधिकारिक सूची देखें।"],
        sources: [references.padma],
      },
    ],
  },
  "february": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/february",
    items: [
      {
        question: ["When did Uttarakhand’s Uniform Civil Code first come into force?", "उत्तराखंड की समान नागरिक संहिता पहली बार कब लागू हुई?"],
        answer: ["Uttarakhand’s Uniform Civil Code first came into force on 27 January 2025. This is the commencement date specified in the state notification.", "उत्तराखंड की समान नागरिक संहिता पहली बार 27 जनवरी 2025 को लागू हुई। राज्य की अधिसूचना इसी तारीख को प्रभावी तिथि बताती है।"],
        sources: [references.uccStart],
      },
      {
        question: ["Where can I check the 2026 Uttarakhand UCC amendment ordinance?", "उत्तराखंड समान नागरिक संहिता का 2026 का संशोधन अध्यादेश कहाँ देखें?"],
        answer: ["The Uttarakhand Uniform Civil Code portal lists the 2026 amendment ordinance in its Government Orders register. The register provides the document numbers and dates for checking which instrument a question refers to.", "उत्तराखंड समान नागरिक संहिता पोर्टल के शासनादेश अनुभाग में 2026 का संशोधन अध्यादेश सूचीबद्ध है। सूची की दस्तावेज़ संख्या और तारीख से प्रश्न में दिए दस्तावेज़ की पहचान करें।"],
        sources: [references.uccOrders],
      },
    ],
  },
  "march": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/march",
    items: [
      {
        question: ["What was the size of the Uttarakhand Budget 2026–27?", "उत्तराखंड बजट 2026–27 का आकार कितना था?"],
        answer: ["Uttarakhand’s Budget at a Glance lists ₹1,11,703.21 crore as the budget size for 2026–27. It is the total expenditure figure in the budget estimates.", "उत्तराखंड के बजट सार में 2026–27 का बजट आकार ₹1,11,703.21 करोड़ है। यह बजट अनुमान में कुल व्यय का आँकड़ा है।"],
        sources: [references.budget],
      },
      {
        question: ["What was the estimated revenue surplus in Uttarakhand’s 2026–27 budget?", "उत्तराखंड के 2026–27 बजट में अनुमानित राजस्व अधिशेष कितना था?"],
        answer: ["The 2026–27 estimated revenue surplus was ₹2,536.33 crore. The budget table calculates it as revenue receipts minus revenue expenditure.", "2026–27 का अनुमानित राजस्व अधिशेष ₹2,536.33 करोड़ था। बजट तालिका में यह राजस्व प्राप्तियों में से राजस्व व्यय घटाकर निकाला गया है।"],
        sources: [references.budget],
      },
    ],
  },
  "april": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/april",
    items: [
      {
        question: ["How long is the Delhi–Dehradun Economic Corridor inaugurated in April 2026?", "अप्रैल 2026 में उद्घाटित दिल्ली–देहरादून आर्थिक गलियारा कितना लंबा है?"],
        answer: ["The Delhi–Dehradun Economic Corridor is 213 km long. The official release records its inauguration on 14 April 2026.", "दिल्ली–देहरादून आर्थिक गलियारा 213 किमी लंबा है। आधिकारिक विज्ञप्ति के अनुसार इसका उद्घाटन 14 अप्रैल 2026 को हुआ।"],
        sources: [references.corridor, references.corridorAbout],
      },
      {
        question: ["Which states or territories does the Delhi–Dehradun corridor cross?", "दिल्ली–देहरादून आर्थिक गलियारा किन राज्यों या क्षेत्रों से गुजरता है?"],
        answer: ["The corridor passes through Delhi, Uttar Pradesh and Uttarakhand. The official project summary identifies it as a six-lane, access-controlled corridor.", "यह गलियारा दिल्ली, उत्तर प्रदेश और उत्तराखंड से गुजरता है। आधिकारिक परियोजना विवरण में इसे छह लेन वाला नियंत्रित प्रवेश मार्ग बताया गया है।"],
        sources: [references.corridorAbout],
      },
    ],
  },
  "may": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/may",
    items: [
      {
        question: ["In which district was the 2026 Niti Valley Ultra Extreme Run held?", "2026 की नीति वैली अल्ट्रा एक्सट्रीम रन किस जिले में हुई?"],
        answer: ["The event was held in Niti Valley in Chamoli district, Uttarakhand. The Ministry of Tourism lists Chamoli as the event location.", "यह दौड़ उत्तराखंड के चमोली जिले की नीति घाटी में हुई। पर्यटन मंत्रालय ने आयोजन स्थल चमोली बताया है।"],
        sources: [references.niti],
      },
      {
        question: ["What dates does Incredible India list for the first Niti Valley Ultra Extreme Run?", "पहली नीति वैली अल्ट्रा एक्सट्रीम रन की तारीखें इनक्रेडिबल इंडिया ने क्या दी हैं?"],
        answer: ["Incredible India lists the inaugural event from 31 May to 2 June 2026. It started in May and continued into June.", "इनक्रेडिबल इंडिया ने पहले आयोजन की तारीखें 31 मई से 2 जून 2026 दी हैं। दौड़ मई में शुरू हुई और जून तक चली।"],
        sources: [references.niti],
      },
    ],
  },
  "june": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/june",
    items: [
      {
        question: ["Where was the first June 2026 Dehradun litchi shipment to Europe sent?", "जून 2026 में यूरोप के लिए देहरादून की लीची की पहली खेप कहाँ भेजी गई?"],
        answer: ["The first consignment for the European market was sent to Italy. The 19 June PIB release records a one-metric-tonne shipment and support from APEDA.", "यूरोपीय बाज़ार के लिए पहली खेप इटली भेजी गई। 19 जून की पीआईबी विज्ञप्ति में एक मीट्रिक टन की खेप और एपीडा का सहयोग दर्ज है।"],
        sources: [references.litchi],
      },
      {
        question: ["Which Uttarakhand pass is an official Kailash Mansarovar Yatra route?", "उत्तराखंड का कौन-सा दर्रा कैलाश मानसरोवर यात्रा के आधिकारिक मार्ग पर है?"],
        answer: ["Lipulekh Pass is the official route through Uttarakhand. The Ministry of External Affairs also identifies a second route via Nathu La in Sikkim.", "लिपुलेख दर्रा उत्तराखंड का आधिकारिक मार्ग है। विदेश मंत्रालय ने दूसरा मार्ग सिक्किम के नाथू ला से बताया है।"],
        sources: [references.lipulekh],
      },
    ],
  },
  "july": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/july",
    items: [
      {
        question: ["What does Uttarakhand’s Harela festival celebrate?", "उत्तराखंड के हरेला पर्व में किसका उत्सव मनाया जाता है?"],
        answer: ["Harela celebrates greenery and the link between people and nature. In its July 2026 Harela message, Lok Bhavan encouraged residents to plant and care for saplings.", "हरेला हरियाली और प्रकृति से लोगों के संबंध का पर्व है। जुलाई 2026 के हरेला संदेश में लोक भवन ने लोगों से पौधे लगाने और उनकी देखभाल करने की अपील की।"],
        sources: [references.harela],
      },
      {
        question: ["Where can I check the Uttarakhand minority education legislation?", "उत्तराखंड का अल्पसंख्यक शिक्षा कानून कहाँ देखें?"],
        answer: ["Use the Uttarakhand High Court’s list of state Acts to check the law’s official title and text. A separate appointment or constitution order is the source for details of the authority’s membership.", "कानून का आधिकारिक नाम और पाठ उत्तराखंड उच्च न्यायालय की राज्य अधिनियम सूची में देखें। प्राधिकरण के सदस्यों की जानकारी के लिए उसका अलग गठन या नियुक्ति आदेश देखें।"],
        sources: [references.ukActs],
      },
    ],
  },
  "august": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/august",
    items: [
      {
        question: ["When did the Uttarakhand Labour Department list the 2026 Code on Wages Rules?", "उत्तराखंड श्रम विभाग ने मजदूरी संहिता नियम 2026 किस तारीख पर सूचीबद्ध किए?"],
        answer: ["The Uttarakhand Labour Department lists the state Code on Wages Rules, 2026 with the date 25 August 2026. Use the actual rule text for the commencement provision.", "उत्तराखंड श्रम विभाग ने राज्य की मजदूरी संहिता नियमावली, 2026 को 25 अगस्त 2026 की तारीख पर सूचीबद्ध किया है। लागू होने का प्रावधान नियमावली के मूल पाठ में देखें।"],
        sources: [references.ukWage],
      },
      {
        question: ["Which central law is the basis for the Uttarakhand wage rules?", "उत्तराखंड के मजदूरी नियम किस केंद्रीय कानून पर आधारित हैं?"],
        answer: ["The underlying central law is the Code on Wages, 2019. India Code describes it as legislation consolidating the laws on wages and bonus.", "इन नियमों का आधार केंद्रीय मजदूरी संहिता, 2019 है। इंडिया कोड के अनुसार यह मजदूरी और बोनस संबंधी कानूनों को समेकित करने वाला अधिनियम है।"],
        sources: [references.wageAct],
      },
    ],
  },
  "september": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/september",
    items: [
      {
        question: ["Where in Uttarakhand did Yudh Abhyas 2026 open in September?", "सितंबर में युद्ध अभ्यास 2026 का उद्घाटन उत्तराखंड में कहाँ हुआ?"],
        answer: ["The 22nd Yudh Abhyas opening ceremony took place at Auli, Uttarakhand, on 15 September 2026. The Defence Ministry also names Mahajan in Rajasthan as the other exercise location.", "22वें युद्ध अभ्यास का उद्घाटन 15 सितंबर 2026 को उत्तराखंड के औली में हुआ। रक्षा मंत्रालय ने राजस्थान के महाजन को अभ्यास का दूसरा स्थल बताया।"],
        sources: [references.yudh],
      },
      {
        question: ["What is the difference between the Uttarakhand and national September 2026 chapters?", "उत्तराखंड और राष्ट्रीय सितंबर 2026 अध्याय में क्या अंतर है?"],
        answer: ["The Uttarakhand chapter is the state-focused MCQ collection. The national September digest groups wider national and international developments for the same month.", "उत्तराखंड अध्याय राज्य की घटनाओं पर आधारित प्रश्नों का संकलन है। राष्ट्रीय सितंबर संकलन उसी महीने की व्यापक राष्ट्रीय और अंतरराष्ट्रीय घटनाओं को विषयवार रखता है।"],
        sources: [references.nationalSep],
      },
    ],
  },
  "october": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/october",
    items: [
      {
        question: ["When did Dr. Dhal Singh Bisen take oath as Governor of Uttarakhand?", "डॉ. ढाल सिंह बिसेन ने उत्तराखंड के राज्यपाल पद की शपथ कब ली?"],
        answer: ["Dr. Dhal Singh Bisen took oath on 19 October 2026 at Lok Bhavan, Dehradun. Uttarakhand High Court Chief Justice Manoj Kumar Tiwari administered the oath.", "डॉ. ढाल सिंह बिसेन ने 19 अक्टूबर 2026 को देहरादून के लोक भवन में शपथ ली। उत्तराखंड उच्च न्यायालय के मुख्य न्यायाधीश मनोज कुमार तिवारी ने उन्हें शपथ दिलाई।"],
        sources: [references.oath],
      },
      {
        question: ["What was Uttarakhand’s position in the October 2026 PMAY-U 2.0 award category?", "अक्टूबर 2026 के PMAY-U 2.0 पुरस्कार में उत्तराखंड का स्थान क्या था?"],
        answer: ["Uttarakhand placed second among North-Eastern, Hilly States and Union Territories for housing construction starts against sanctioned homes under PMAY-U 2.0.", "PMAY-U 2.0 में स्वीकृत आवासों के मुकाबले शुरू हुए निर्माण के लिए उत्तराखंड पूर्वोत्तर, पर्वतीय राज्यों और केंद्रशासित प्रदेशों की श्रेणी में दूसरे स्थान पर रहा।"],
        sources: [references.pmay],
      },
    ],
  },
  "revision": {
    path: "/current-affairs/uttarakhand-current-affairs-2026/revision",
    items: [
      {
        question: ["How many questions are in Uttarakhand’s 2026 mixed revision chapter?", "उत्तराखंड 2026 के मिश्रित पुनरावृत्ति अध्याय में कितने प्रश्न हैं?"],
        answer: ["The mixed revision chapter contains 30 Hindi–English MCQs. It brings together topics such as state education, welfare and agriculture for practice across topics.", "मिश्रित पुनरावृत्ति अध्याय में 30 हिंदी–अंग्रेज़ी बहुविकल्पीय प्रश्न हैं। इसमें राज्य की शिक्षा, कल्याण और कृषि जैसे विषयों का मिला-जुला अभ्यास है।"],
        sources: [references.mixedIndex],
      },
      {
        question: ["What did the PMAY-U 2.0 ‘groundings against sanctions’ award measure?", "PMAY-U 2.0 पुरस्कार में ‘स्वीकृति के मुकाबले निर्माण शुरू’ का क्या अर्थ है?"],
        answer: ["The award considered homes where construction had started against the total number sanctioned under PMAY-U 2.0. This describes construction starts, a separate milestone from completed homes.", "पुरस्कार में PMAY-U 2.0 के तहत कुल स्वीकृत मकानों के मुकाबले उन मकानों को देखा गया जिनका निर्माण शुरू हो चुका था। निर्माण शुरू होना और मकान पूरा होना अलग-अलग चरण हैं।"],
        sources: [references.pmay],
      },
    ],
  },
  "abraham-accords": {
    path: "/current-affairs/by-topic/abraham-accords",
    items: [
      {
        question: ["Which countries signed the initial Abraham Accords on 15 September 2020?", "15 सितंबर 2020 के शुरुआती अब्राहम समझौतों में कौन-से देश शामिल थे?"],
        answer: ["Israel, the United Arab Emirates and Bahrain were the countries normalising relations at the Washington ceremony. The United States hosted the ceremony and also signed the joint declaration.", "वॉशिंगटन समारोह में इज़राइल, संयुक्त अरब अमीरात और बहरीन ने संबंध सामान्य करने की पहल की। संयुक्त राज्य अमेरिका समारोह का मेजबान था और उसने संयुक्त घोषणा पर भी हस्ताक्षर किए।"],
        sources: [references.accordDeclaration],
      },
      {
        question: ["What is the difference between the UAE and Bahrain instruments?", "संयुक्त अरब अमीरात और बहरीन के दस्तावेज़ों में क्या अंतर है?"],
        answer: ["The United Arab Emirates and Israel signed a bilateral treaty on peace and full normalisation. Bahrain and Israel signed a declaration on peace, cooperation and diplomatic relations.", "संयुक्त अरब अमीरात और इज़राइल ने शांति और संबंध पूरी तरह सामान्य करने की द्विपक्षीय संधि पर हस्ताक्षर किए। बहरीन और इज़राइल ने शांति, सहयोग और राजनयिक संबंधों की घोषणा पर हस्ताक्षर किए।"],
        sources: [references.accordTreaty, references.accordBahrain],
      },
    ],
  },
  "adi-shankaracharya": {
    path: "/current-affairs/by-topic/adi-shankaracharya",
    items: [
      {
        question: ["What are the four mathas traditionally associated with Adi Shankaracharya?", "आदि शंकराचार्य से परंपरागत रूप से जुड़े चार मठ कौन-से हैं?"],
        answer: ["They are Sringeri in the south, Dwarka in the west, Puri in the east and Jyotirmath in the north. This is the traditional directional pairing used for the four mathas.", "दक्षिण में शृंगेरी, पश्चिम में द्वारका, पूर्व में पुरी और उत्तर में ज्योतिर्मठ हैं। चार मठों का दिशाओं से यह पारंपरिक मिलान है।"],
        sources: [references.mathas],
      },
      {
        question: ["Where is the Statue of Oneness and how tall is it?", "एकात्मता की प्रतिमा कहाँ है और उसकी ऊँचाई कितनी है?"],
        answer: ["The Statue of Oneness is at Omkareshwar in Madhya Pradesh. The project’s official record gives its height as 108 feet.", "एकात्मता की प्रतिमा मध्य प्रदेश के ओंकारेश्वर में है। परियोजना की आधिकारिक जानकारी के अनुसार इसकी ऊँचाई 108 फुट है।"],
        sources: [references.oneness],
      },
    ],
  },
  "artemis-ii": {
    path: "/current-affairs/by-topic/artemis-ii",
    items: [
      {
        question: ["Who were the four astronauts on Artemis II?", "आर्टेमिस II के चार अंतरिक्ष यात्री कौन थे?"],
        answer: ["Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen were the four Artemis II astronauts. Hansen represented the Canadian Space Agency and the other three represented NASA.", "रीड वाइज़मैन, विक्टर ग्लोवर, क्रिस्टीना कोच और जेरेमी हैनसेन आर्टेमिस II के चार अंतरिक्ष यात्री थे। हैनसेन कनाडाई अंतरिक्ष एजेंसी से थे और अन्य तीन नासा से थे।"],
        sources: [references.nasa],
      },
      {
        question: ["Did Artemis II land on the Moon?", "क्या आर्टेमिस II चंद्रमा पर उतरा था?"],
        answer: ["Artemis II was a crewed lunar flyby. Its Orion spacecraft flew around the Moon and then returned to Earth, splashing down in the Pacific on 10 April 2026 on NASA’s US calendar.", "आर्टेमिस II चंद्रमा के पास से गुजरने वाला मानवयुक्त मिशन था। ओरायन यान चंद्रमा के पास से होकर पृथ्वी लौटा और नासा की अमेरिकी तारीख के अनुसार 10 अप्रैल 2026 को प्रशांत महासागर में उतरा।"],
        sources: [references.nasaReturn],
      },
    ],
  },
  "awards-honours-2026": {
    path: "/current-affairs/by-topic/awards-honours-2026",
    items: [
      {
        question: ["Who received the Dadasaheb Phalke Award at the 72nd National Film Awards?", "72वें राष्ट्रीय फिल्म पुरस्कारों में दादासाहेब फाल्के पुरस्कार किसे मिला?"],
        answer: ["Veteran actor Anant Nag received the Dadasaheb Phalke Award for 2024 at the 72nd National Film Awards ceremony in 2026. The award year was 2024 and the ceremony year was 2026.", "वरिष्ठ अभिनेता अनंत नाग को 2026 में हुए 72वें राष्ट्रीय फिल्म पुरस्कार समारोह में 2024 का दादासाहेब फाल्के पुरस्कार मिला। पुरस्कार का वर्ष 2024 और समारोह का वर्ष 2026 था।"],
        sources: [references.phalke],
      },
      {
        question: ["Which book won the International Booker Prize 2026?", "2026 का अंतरराष्ट्रीय बुकर पुरस्कार किस पुस्तक ने जीता?"],
        answer: ["Taiwan Travelogue won the International Booker Prize 2026. Yáng Shuāng-zǐ wrote the book and Lin King translated it from Mandarin Chinese.", "ताइवान ट्रैवलॉग ने 2026 का अंतरराष्ट्रीय बुकर पुरस्कार जीता। पुस्तक यांग शुआंग-ज़ी ने लिखी और लिन किंग ने मंदारिन चीनी से इसका अनुवाद किया।"],
        sources: [references.booker],
      },
    ],
  },
  "biodiversity-project": {
    path: "/current-affairs/by-topic/biodiversity-project",
    items: [
      {
        question: ["What does India’s CONSERVE biodiversity project cover?", "भारत की कंज़र्व जैव विविधता परियोजना किन उद्देश्यों पर केंद्रित है?"],
        answer: ["CONSERVE covers conserving biodiversity, using it sustainably, and sharing the benefits of its use fairly and equitably. These are the three elements in the Global Environment Facility’s project record.", "कंज़र्व परियोजना जैव विविधता का संरक्षण, उसका सतत उपयोग और उपयोग से होने वाले लाभों का उचित व न्यायसंगत बँटवारा शामिल करती है। वैश्विक पर्यावरण सुविधा के परियोजना रिकॉर्ड में ये तीन उद्देश्य हैं।"],
        sources: [references.conserve],
      },
      {
        question: ["When did the Global Environment Facility pilot start?", "वैश्विक पर्यावरण सुविधा का पायलट चरण कब शुरू हुआ?"],
        answer: ["The Global Environment Facility pilot began in 1991. UNEP places the pilot phase before the 1992 Rio Earth Summit.", "वैश्विक पर्यावरण सुविधा का पायलट चरण 1991 में शुरू हुआ। UNEP के अनुसार यह चरण 1992 के रियो पृथ्वी सम्मेलन से पहले शुरू हुआ था।"],
        sources: [references.gef],
      },
    ],
  },
  "brics-summit-2026": {
    path: "/current-affairs/by-topic/brics-summit-2026",
    items: [
      {
        question: ["Which country hosted the 18th BRICS Summit in 2026?", "2026 में 18वें ब्रिक्स शिखर सम्मेलन की मेजबानी किस देश ने की?"],
        answer: ["India hosted the 18th BRICS Summit in New Delhi on 12–13 September 2026. New Delhi was the host city and India was the host country.", "भारत ने 12–13 सितंबर 2026 को नई दिल्ली में 18वें ब्रिक्स शिखर सम्मेलन की मेजबानी की। मेजबान शहर नई दिल्ली और मेजबान देश भारत था।"],
        sources: [references.bricsEmbassy],
      },
      {
        question: ["What is the date of the 2026 BRICS New Delhi Declaration?", "2026 की ब्रिक्स नई दिल्ली घोषणा किस तारीख की है?"],
        answer: ["The Prime Minister’s Office dates the BRICS New Delhi Declaration to 12 September 2026. The declaration date is the first day of the two-day summit.", "प्रधानमंत्री कार्यालय के अनुसार ब्रिक्स नई दिल्ली घोषणा 12 सितंबर 2026 की है। यह दो दिवसीय सम्मेलन का पहला दिन था।"],
        sources: [references.bricsPmo],
      },
    ],
  },
  "capf-act-2026": {
    path: "/current-affairs/by-topic/capf-act-2026",
    items: [
      {
        question: ["When did the CAPF General Administration Act 2026 come into force?", "CAPF सामान्य प्रशासन अधिनियम 2026 कब लागू हुआ?"],
        answer: ["The Central Armed Police Forces (General Administration) Act, 2026 came into force on 8 October 2026 under notification G.S.R. 870(E). It is Act No. 9 of 2026, dated 9 April 2026.", "केंद्रीय सशस्त्र पुलिस बल (सामान्य प्रशासन) अधिनियम, 2026 अधिसूचना G.S.R. 870(E) के तहत 8 अक्टूबर 2026 को लागू हुआ। यह 9 अप्रैल 2026 की तारीख वाला अधिनियम संख्या 9 है।"],
        sources: [references.capf],
      },
      {
        question: ["Which five forces does the CAPF General Administration Act cover?", "CAPF सामान्य प्रशासन अधिनियम किन पाँच बलों पर लागू है?"],
        answer: ["It covers the Border Security Force, Central Industrial Security Force, Central Reserve Police Force, Indo-Tibetan Border Police and Sashastra Seema Bal. Section 2 defines the term by reference to the First Schedule.", "यह सीमा सुरक्षा बल, केंद्रीय औद्योगिक सुरक्षा बल, केंद्रीय रिज़र्व पुलिस बल, भारत-तिब्बत सीमा पुलिस और सशस्त्र सीमा बल पर लागू है। धारा 2 में इन बलों की पहचान पहली अनुसूची के आधार पर की गई है।"],
        sources: [references.capf],
      },
    ],
  },
  "coal-gasification": {
    path: "/current-affairs/by-topic/coal-gasification",
    items: [
      {
        question: ["What outlay did the Cabinet approve for India’s 2026 coal gasification scheme?", "भारत की 2026 कोयला गैसीकरण योजना के लिए कैबिनेट ने कितना परिव्यय मंजूर किया?"],
        answer: ["The Union Cabinet approved a ₹37,500 crore outlay on 13 May 2026 for the scheme to promote surface coal and lignite gasification projects. This figure is the approved scheme outlay.", "केंद्रीय कैबिनेट ने 13 मई 2026 को सतही कोयला और लिग्नाइट गैसीकरण परियोजनाओं को बढ़ावा देने वाली योजना के लिए ₹37,500 करोड़ का परिव्यय मंजूर किया। यह योजना का स्वीकृत परिव्यय है।"],
        sources: [references.coal],
      },
      {
        question: ["What is syngas in coal gasification?", "कोयला गैसीकरण में संश्लेषण गैस क्या है?"],
        answer: ["Syngas is a gas mixture containing mainly carbon monoxide and hydrogen. Coal gasification produces it from a solid feedstock, and it can be used as a feedstock for chemicals or fuels.", "संश्लेषण गैस एक गैसीय मिश्रण है, जिसमें मुख्य रूप से कार्बन मोनोऑक्साइड और हाइड्रोजन होती हैं। कोयला गैसीकरण ठोस कच्चे माल से इसे बनाता है। इसका उपयोग रसायनों या ईंधनों के कच्चे माल के रूप में हो सकता है।"],
        sources: [references.syngas],
      },
    ],
  },
  "commonwealth-games-2026": {
    path: "/current-affairs/by-topic/commonwealth-games-2026",
    items: [
      {
        question: ["How many medals did India win at the 2026 Commonwealth Games?", "2026 के राष्ट्रमंडल खेलों में भारत ने कितने पदक जीते?"],
        answer: ["India won 39 medals at Glasgow 2026: 13 gold, 17 silver and 9 bronze. The Indian Olympic Association’s medal table places India fourth.", "ग्लासगो 2026 में भारत ने 39 पदक जीते: 13 स्वर्ण, 17 रजत और 9 कांस्य। भारतीय ओलंपिक संघ की पदक तालिका में भारत चौथे स्थान पर है।"],
        sources: [references.ioa],
      },
      {
        question: ["Which city will host the scheduled 2030 Commonwealth Games?", "निर्धारित 2030 राष्ट्रमंडल खेलों की मेजबानी कौन-सा शहर करेगा?"],
        answer: ["Commonwealth Sport confirmed Amdavad, also known as Ahmedabad, in Gujarat, India, as the host of the scheduled 2030 Centenary Games.", "कॉमनवेल्थ स्पोर्ट ने गुजरात के अहमदाबाद को निर्धारित 2030 शताब्दी राष्ट्रमंडल खेलों का मेजबान घोषित किया है।"],
        sources: [references.cwg2030],
      },
    ],
  },
  "constitution-131st-amendment": {
    path: "/current-affairs/by-topic/constitution-131st-amendment",
    items: [
      {
        question: ["Did the Constitution (131st Amendment) Bill, 2026 pass the Lok Sabha?", "क्या संविधान (131वाँ संशोधन) विधेयक, 2026 लोकसभा में पारित हुआ?"],
        answer: ["The Lok Sabha defeated the Constitution (131st Amendment) Bill on 17 April 2026, a day after its introduction on 16 April. The April Bill therefore did not become an Act.", "लोकसभा ने संविधान (131वाँ संशोधन) विधेयक 17 अप्रैल 2026 को अस्वीकार किया। इसे एक दिन पहले 16 अप्रैल को पेश किया गया था। इसलिए अप्रैल का यह विधेयक अधिनियम नहीं बना।"],
        sources: [references.prs131],
      },
      {
        question: ["What Lok Sabha seat limit did the April 2026 Bill propose?", "अप्रैल 2026 के विधेयक में लोकसभा की कितनी सीटों की सीमा प्रस्तावित थी?"],
        answer: ["The Bill proposed raising the constitutional maximum from 550 to 850 Lok Sabha seats. The figure refers to an upper limit proposed in the Bill, distinct from the number of elected members at the time.", "विधेयक में लोकसभा की संवैधानिक अधिकतम सीमा 550 से बढ़ाकर 850 सीटें करने का प्रस्ताव था। यह विधेयक की प्रस्तावित ऊपरी सीमा थी, उस समय निर्वाचित सदस्यों की संख्या अलग थी।"],
        sources: [references.prs131],
      },
    ],
  },
  "defence": {
    path: "/current-affairs/by-topic/defence",
    items: [
      {
        question: ["Which country partnered with India in the LAMITIYE-2026 exercise?", "लामितिये–2026 अभ्यास में भारत का साझेदार देश कौन था?"],
        answer: ["Seychelles partnered with India in LAMITIYE-2026. The Indian Ministry of Defence identifies it as the 11th edition of the joint exercise with the Seychelles Defence Forces.", "लामितिये–2026 में भारत का साझेदार सेशेल्स था। भारत के रक्षा मंत्रालय ने इसे सेशेल्स रक्षा बलों के साथ संयुक्त अभ्यास का 11वाँ संस्करण बताया।"],
        sources: [references.lamitiye],
      },
      {
        question: ["What was the focus of Tiger Triumph 2026?", "टाइगर ट्रायम्फ 2026 का मुख्य विषय क्या था?"],
        answer: ["Tiger Triumph 2026 was an India–US tri-service exercise focused on humanitarian assistance and disaster relief. The Defence Ministry records its closing ceremony on 5 November 2026 in Visakhapatnam.", "टाइगर ट्रायम्फ 2026 भारत और अमेरिका की तीनों सेनाओं का मानवीय सहायता और आपदा राहत पर केंद्रित अभ्यास था। रक्षा मंत्रालय के अनुसार इसका समापन 5 नवंबर 2026 को विशाखापत्तनम में हुआ।"],
        sources: [references.tiger],
      },
    ],
  },
} satisfies Record<BatchThreeStudyKey, AnswerGuide>
