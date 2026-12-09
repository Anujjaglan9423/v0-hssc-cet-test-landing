// Batch 1: unique editorial search intent. Keep keywords out of HTML meta keywords.
export type BatchOneEntry = { title: string; description: string; primaryQuery: string; question: string; questionHi: string; answer: string; answerHi: string; source: string | null; links: { href: string; label: string }[] };
export const batchOneSearch: Record<string, BatchOneEntry> = {
  "/": {
    "title": "Government Exam Preparation & Online Mock Tests",
    "description": "Prepare for government exams online: HSSC CET, UKSSSC, SSC, railway and banking practice, syllabus guides, GK notes and HSSC/UKSSSC papers.",
    "primaryQuery": "government exam preparation online",
    "question": "How should I start preparing for a government exam online?",
    "questionHi": "ऑनलाइन सरकारी परीक्षा की तैयारी कैसे शुरू करें?",
    "answer": "Choose the exact exam, read its official syllabus, attempt a diagnostic mock test and revise the topics where you made mistakes. CET TEST provides exam guides, available practice tests and study notes; HSSC and UKSSSC have a dedicated previous-year PDF library.",
    "answerHi": "संबंधित परीक्षा चुनें, आधिकारिक पाठ्यक्रम पढ़ें, अपनी तैयारी जाँचने के लिए एक मॉक टेस्ट दें और गलतियों वाले विषय दोहराएँ। CET TEST पर परीक्षा गाइड, उपलब्ध अभ्यास टेस्ट और नोट्स हैं; HSSC और UKSSSC के लिए अलग पिछले वर्ष की PDF लाइब्रेरी है।",
    "source": null,
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/exams",
        "label": "Exam preparation guides"
      },
      {
        "href": "/mock-test",
        "label": "Browse mock tests"
      },
      {
        "href": "/mock-test/uttarakhand",
        "label": "Uttarakhand mock tests by post"
      },
      {
        "href": "/previous-year-papers",
        "label": "HSSC and UKSSSC previous-year PDFs"
      },
      {
        "href": "/syllabus",
        "label": "Exam-wise syllabus guides"
      }
    ]
  },
  "/exams/uksssc": {
    "title": "UKSSSC Free Mock Tests: Post-wise Practice",
    "description": "Find free UKSSSC mock tests by post, including Kanisth Sahayak (Junior Assistant), VDO and Group C where listed. Revise Uttarakhand GK and check the syllabus.",
    "primaryQuery": "uksssc mock test free",
    "question": "How can I take a UKSSSC mock test for free?",
    "questionHi": "UKSSSC का मुफ्त मॉक टेस्ट कैसे दें?",
    "answer": "Open the Uttarakhand mock-test catalog and select your listed post, such as Kanisth Sahayak or VDO where available. Start a test marked Free test; additional tests may require a free account. Review your answers and match your preparation to the official syllabus.",
    "answerHi": "उत्तराखंड मॉक टेस्ट सूची खोलें और उपलब्ध होने पर कनिष्ठ सहायक या VDO जैसे अपने पद को चुनें। Free test चिह्नित टेस्ट शुरू करें; अन्य टेस्ट के लिए मुफ्त खाता आवश्यक हो सकता है। उत्तरों की समीक्षा करें और आधिकारिक पाठ्यक्रम के अनुसार तैयारी करें।",
    "source": "https://sssc.uk.gov.in/document-category/syllabus/",
    "links": [
      {
        "href": "/mock-test/uttarakhand",
        "label": "Open Uttarakhand post-wise mock-test catalog"
      },
      {
        "href": "/uksssc-exam-syllabus",
        "label": "UKSSSC syllabus guides"
      },
      {
        "href": "/uksssc-police-constable-syllabus",
        "label": "UKSSSC Police Constable 2026 syllabus and physical test guide"
      },
      {
        "href": "/uksssc-vdo-syllabus",
        "label": "UKSSSC VDO Syllabus: Village Development Officer Guide"
      },
      {
        "href": "/previous-year-papers",
        "label": "HSSC & UKSSSC Previous Year Papers PDF by Topic"
      }
    ]
  },
  "/haryana-gk": {
    "title": "Haryana GK 2026: Syllabus & Notes in Hindi and English",
    "description": "Study Haryana GK syllabus topics for HSSC CET with Hindi and English chapter notes on history, districts, geography, culture and economy.",
    "primaryQuery": "haryana gk 2026",
    "question": "What is the Haryana GK syllabus for HSSC CET?",
    "questionHi": "HSSC CET के लिए हरियाणा GK का पाठ्यक्रम क्या है?",
    "answer": "The Haryana knowledge block in the cited CET policy carries 25% weight and includes history, current affairs, literature, geography, environment and culture. Use the bilingual chapter notes to revise these areas; the recruitment notice determines the applicable syllabus.",
    "answerHi": "उद्धृत CET नीति में हरियाणा ज्ञान का भार 25% है, जिसमें इतिहास, समसामयिकी, साहित्य, भूगोल, पर्यावरण और संस्कृति शामिल हैं। इन विषयों के लिए द्विभाषी अध्याय नोट्स पढ़ें; लागू पाठ्यक्रम भर्ती विज्ञापन से तय होगा।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/haryana-gk/district-profile",
        "label": "Haryana district notes"
      },
      {
        "href": "/haryana-gk/formation-of-haryana",
        "label": "Formation of Haryana"
      },
      {
        "href": "/haryana-gk/national-parks",
        "label": "Haryana national parks and wildlife"
      },
      {
        "href": "/haryana-gk/forest-resources",
        "label": "Haryana forest cover"
      },
      {
        "href": "/haryana-gk/soil-resources",
        "label": "Haryana soil types"
      },
      {
        "href": "/haryana-gk/industries",
        "label": "Haryana industries"
      }
    ]
  },
  "/haryana-gk/district-profile": {
    "title": "Haryana 23 Districts List: Largest & Smallest District",
    "description": "Find Haryana’s 23 districts, Hansi, largest and smallest district questions, and area and population data with Census 2011 boundaries distinguished.",
    "primaryQuery": "haryana ke jile 2026",
    "question": "How many districts are in Haryana in 2026?",
    "questionHi": "2026 में हरियाणा में कितने जिले हैं?",
    "answer": "Haryana has 23 districts. Hansi became the 23rd district on 22 December 2025. The Census 2011 table covers 21 historical districts, so it cannot establish the current area or population of every district after Charkhi Dadri and Hansi were created.",
    "answerHi": "हरियाणा में 23 जिले हैं। हांसी 22 दिसंबर 2025 को 23वाँ जिला बना। जनगणना 2011 की तालिका उस समय के 21 जिलों की है; चरखी दादरी और हांसी के गठन के बाद यह हर जिले का वर्तमान क्षेत्रफल या जनसंख्या निर्धारित नहीं करती।",
    "source": "https://cdnbbsr.s3waas.gov.in/s32b0f658cbffd284984fb11d90254081f/uploads/2021/02/2021021893-1.pdf#page=56",
    "links": [
      {
        "href": "/haryana-gk/demographics",
        "label": "Haryana population and census"
      },
      {
        "href": "/haryana-gk/administration",
        "label": "Divisions and administration"
      }
    ]
  },
  "/uksssc-police-constable-syllabus": {
    "title": "UKSSSC Police Constable Syllabus 2026: Pattern & PDF Notice",
    "description": "Review UKSSSC Police Constable 84/2026 written pattern, physical height and running standards, marking rules and the official notice PDF. Check separate syllabus updates.",
    "primaryQuery": "uksssc constable syllabus 2026",
    "question": "What is the UKSSSC Police Constable 2026 written exam pattern?",
    "questionHi": "UKSSSC पुलिस कांस्टेबल 2026 की लिखित परीक्षा का पैटर्न क्या है?",
    "answer": "Advertisement 84/2026 describes a 100-mark objective written test of 120 minutes, with one-quarter mark deducted per wrong response. The detailed subject-wise syllabus is separately notified; a 2026 subject-weight table has not been independently confirmed in this guide. Check the applicable post and official amendments.",
    "answerHi": "विज्ञापन 84/2026 में 120 मिनट की 100 अंकों की वस्तुनिष्ठ लिखित परीक्षा और गलत उत्तर पर चौथाई अंक की कटौती है। विस्तृत विषयवार पाठ्यक्रम अलग जारी होता है; इस गाइड में 2026 की विषयवार अंक तालिका की स्वतंत्र पुष्टि नहीं हुई है। संबंधित पद और आधिकारिक संशोधन देखें।",
    "source": "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261117947374675.pdf",
    "links": [
      {
        "href": "/mock-test/uttarakhand",
        "label": "Uttarakhand mock tests"
      },
      {
        "href": "/uksssc-exam-syllabus",
        "label": "Other UKSSSC syllabuses"
      }
    ]
  },
  "/haryana-gk/national-parks": {
    "title": "National Parks & Largest Wildlife Sanctuary in Haryana",
    "description": "Study Haryana national parks, largest wildlife sanctuary Kalesar, Sultanpur, Ramsar sites and Abubshehar community reserve with dated official sources.",
    "primaryQuery": "national parks in haryana",
    "question": "How many national parks are in Haryana and which is larger?",
    "questionHi": "हरियाणा में कितने राष्ट्रीय उद्यान हैं और बड़ा कौन-सा है?",
    "answer": "Haryana has two national parks: Sultanpur in Gurugram and Kalesar in Yamunanagar. Kalesar is larger, about 46.82 km². The notified-area annexure records 11,570 acres for the park; its adjoining wildlife sanctuary is a separate protected area.",
    "answerHi": "हरियाणा में दो राष्ट्रीय उद्यान हैं: गुरुग्राम में सुल्तानपुर और यमुनानगर में कलेसर। कलेसर लगभग 46.82 वर्ग किमी के साथ बड़ा है। अधिसूचित क्षेत्र परिशिष्ट में उद्यान 11,570 एकड़ है; उसका समीपवर्ती वन्यजीव अभयारण्य अलग संरक्षित क्षेत्र है।",
    "source": "https://haryanaforest.gov.in/protected-area/",
    "links": [
      {
        "href": "/haryana-gk/forest-resources",
        "label": "Haryana forests"
      },
      {
        "href": "/haryana-gk/district-profile",
        "label": "District-wise GK"
      }
    ]
  },
  "/exams/haryana": {
    "title": "Haryana Police Mock Tests & HSSC Exam Guides",
    "description": "Find available free Haryana Police mock tests, Constable syllabus guidance and HSSC exam guides for CET Group C and D. Check test access and selection rules.",
    "primaryQuery": "haryana police mock test free",
    "question": "Where can I find free Haryana Police mock tests and HSSC exam guides?",
    "questionHi": "हरियाणा पुलिस के मुफ्त मॉक टेस्ट और HSSC परीक्षा गाइड कहाँ मिलेंगे?",
    "answer": "Open the Haryana mock-test catalog and select Police where listed. Start a test marked free; additional practice may require a free account. Use the relevant HSSC notice for Police, Group C or Group D syllabus, selection stages and physical or skill requirements.",
    "answerHi": "हरियाणा मॉक टेस्ट सूची में उपलब्ध होने पर पुलिस परीक्षा चुनें। मुफ्त चिह्नित टेस्ट शुरू करें; अन्य अभ्यास के लिए मुफ्त खाता आवश्यक हो सकता है। पुलिस, ग्रुप C या ग्रुप D के पाठ्यक्रम, चयन चरण और शारीरिक या कौशल शर्तों के लिए संबंधित HSSC विज्ञापन देखें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/exams/hssc-cet",
        "label": "HSSC CET preparation"
      },
      {
        "href": "/haryana-cet-group-d-syllabus",
        "label": "Haryana CET Group D syllabus and exam pattern"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Haryana CET Group C syllabus and exam pattern"
      },
      {
        "href": "/haryana-police-constable-syllabus",
        "label": "Haryana Police Constable Syllabus, PST & Selection"
      }
    ]
  },
  "/uksssc-vdo-syllabus": {
    "title": "UKSSSC VDO Syllabus: Gram Vikas Adhikari PDF & Marks",
    "description": "Uttarakhand VDO syllabus from notice 70/2025: Hindi 20, GK/GS 40 and Uttarakhand GK 40 marks, bilingual topics and official PDF.",
    "primaryQuery": "uksssc vdo syllabus",
    "question": "What are the subject-wise marks in the Uttarakhand VDO syllabus?",
    "questionHi": "उत्तराखंड ग्राम विकास अधिकारी के विषयवार अंक कितने हैं?",
    "answer": "Appendix I of UKSSSC advertisement 70/2025 allocates 20 marks to General Hindi, 40 to general knowledge and studies, and 40 to Uttarakhand knowledge. The split applies to that recruitment; later VDO notices must be checked separately. VDO and VPDO are distinct posts.",
    "answerHi": "UKSSSC विज्ञापन 70/2025 के परिशिष्ट I में सामान्य हिंदी के 20, सामान्य ज्ञान एवं अध्ययन के 40 और उत्तराखंड ज्ञान के 40 अंक हैं। यह विभाजन उसी भर्ती के लिए है; बाद के VDO विज्ञापन अलग जाँचें। VDO और VPDO अलग पद हैं।",
    "source": "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2025/07/202507151954397527.pdf",
    "links": [
      {
        "href": "/exams/uksssc",
        "label": "UKSSSC exam guide"
      },
      {
        "href": "/mock-test/uttarakhand",
        "label": "UKSSSC practice sets"
      }
    ]
  },
  "/haryana-gk/formation-of-haryana": {
    "title": "Haryana Formation: 1966, Sachar & Regional Formula",
    "description": "Learn Haryana formation date, Sachar Formula, Regional Formula and the Punjab Reorganisation Act with Hindi-English revision notes.",
    "primaryQuery": "haryana formation date",
    "question": "When was Haryana formed and under which Act?",
    "questionHi": "हरियाणा का गठन कब और किस अधिनियम से हुआ?",
    "answer": "Haryana became a separate state on 1 November 1966 under section 3 of the Punjab Reorganisation Act, 1966. The Act received assent on 18 September 1966; the state formation date is the appointed day, not the assent date.",
    "answerHi": "हरियाणा 1 नवंबर 1966 को पंजाब पुनर्गठन अधिनियम, 1966 की धारा 3 के तहत अलग राज्य बना। अधिनियम को 18 सितंबर 1966 को स्वीकृति मिली थी; राज्य गठन की तिथि नियत दिन है, स्वीकृति की तिथि नहीं।",
    "source": "https://www.indiacode.nic.in/bitstream/123456789/1645/1/196631.pdf#page=1",
    "links": [
      {
        "href": "/haryana-gk/modern-history",
        "label": "Modern history of Haryana"
      },
      {
        "href": "/haryana-gk/district-profile",
        "label": "District formation and profile"
      }
    ]
  },
  "/exams/hssc-cet": {
    "title": "HSSC CET Mock Tests & Group C/D Exam Guide",
    "description": "Prepare for HSSC CET Group C and D with Haryana GK, syllabus comparisons and available free online mock tests. Choose the matching exam for timed practice.",
    "primaryQuery": "hssc cet mock test",
    "question": "What is the difference between Group C and Group D Haryana CET?",
    "questionHi": "हरियाणा CET ग्रुप C और ग्रुप D में क्या अंतर है?",
    "answer": "The cited HSSC policy provides separate CETs: Group C at senior-secondary level and Group D at matriculation level. Hindi and English are matriculation level in both; computer knowledge is included in Group C. Later post-specific recruitment tests may have different rules. For practice, open the Haryana mock-test catalog and choose the matching exam.",
    "answerHi": "उद्धृत HSSC नीति में अलग CET हैं: ग्रुप C वरिष्ठ माध्यमिक स्तर और ग्रुप D मैट्रिक स्तर का है। दोनों में हिंदी और अंग्रेज़ी मैट्रिक स्तर की हैं; ग्रुप C में कंप्यूटर ज्ञान शामिल है। बाद की पद-विशिष्ट परीक्षाओं के नियम अलग हो सकते हैं। अभ्यास के लिए हरियाणा मॉक टेस्ट सूची में संबंधित परीक्षा चुनें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Haryana CET Group C syllabus and exam pattern"
      },
      {
        "href": "/haryana-cet-group-d-syllabus",
        "label": "Haryana CET Group D syllabus and exam pattern"
      }
    ]
  },
  "/haryana-gk/forest-resources": {
    "title": "Haryana Forest Cover, Forest Types & Van Vikas Nigam",
    "description": "Study Haryana forest cover (ISFR 2023), forest types, state forest policy and Haryana Forest Development Corporation establishment.",
    "primaryQuery": "forest resources of haryana",
    "question": "What is Haryana's forest cover according to ISFR 2023?",
    "questionHi": "ISFR 2023 के अनुसार हरियाणा का वनावरण कितना है?",
    "answer": "ISFR 2023 records 1,614.26 square kilometres of forest cover in Haryana, or 3.65% of its geographical area. This is a dated canopy-cover measurement, not the legally recorded forest area. Quote the report year when using the figure.",
    "answerHi": "ISFR 2023 में हरियाणा का वनावरण 1,614.26 वर्ग किमी यानी भौगोलिक क्षेत्र का 3.65% है। यह निर्धारित वर्ष का वृक्ष छत्र आकलन है, कानूनी रूप से अभिलिखित वन क्षेत्र नहीं। आँकड़ा बताते समय रिपोर्ट वर्ष लिखें।",
    "source": "https://haryanaforest.gov.in/forests/",
    "links": [
      {
        "href": "/haryana-gk/national-parks",
        "label": "National parks and sanctuaries"
      },
      {
        "href": "/haryana-gk/geographical-structure",
        "label": "Haryana geography"
      }
    ]
  },
  "/haryana-gk/soil-resources": {
    "title": "Haryana Soil Types: Khadar, Bangar, Sandy & Kallar",
    "description": "Learn types of soil in Haryana, Khadar and Bangar alluvium, sandy soils, Kallar/Reh and salinity with bilingual geography notes.",
    "primaryQuery": "haryana soil types",
    "question": "What is the difference between Khadar and Bangar soil?",
    "questionHi": "खादर और बांगर मिट्टी में क्या अंतर है?",
    "answer": "Khadar is newer alluvium deposited on floodplains; Bangar is older alluvium. These terms describe the age and setting of deposits, not a fixed soil texture or salt content. A soil can be alluvial and saline at the same time.",
    "answerHi": "खादर बाढ़ के मैदानों में जमा नवीन जलोढ़ मिट्टी है; बांगर पुरानी जलोढ़ मिट्टी है। ये शब्द जमावट की आयु और स्थान बताते हैं, कोई निश्चित बनावट या लवण मात्रा नहीं। एक मिट्टी जलोढ़ और लवणीय दोनों हो सकती है।",
    "source": "https://www.haryana.gov.in/geography/",
    "links": [
      {
        "href": "/haryana-gk/agriculture",
        "label": "Haryana agriculture"
      },
      {
        "href": "/haryana-gk/geographical-structure",
        "label": "Physiographic divisions"
      }
    ]
  },
  "/haryana-gk/industries": {
    "title": "Haryana Industries: District-wise Centres & Industrial Hubs",
    "description": "Revise district-wise industries in Haryana, Panipat textiles, Ambala engineering and the Gurugram–Manesar–Bawal automobile belt.",
    "primaryQuery": "haryana industries and industrial centres",
    "question": "Which industries are associated with Panipat and Gurugram–Manesar?",
    "questionHi": "पानीपत और गुरुग्राम–मानेसर किन उद्योगों से जुड़े हैं?",
    "answer": "Panipat is associated with textiles. The Haryana Enterprises and Employment Policy identifies the Gurugram–Manesar–Bawal automobile belt. These are industrial specialisations and locations, not a ranking of districts by total production.",
    "answerHi": "पानीपत वस्त्र उद्योग से जुड़ा है। हरियाणा उद्यम एवं रोजगार नीति गुरुग्राम–मानेसर–बावल को ऑटोमोबाइल पट्टी के रूप में पहचानती है। ये औद्योगिक विशेषज्ञताएँ और स्थान हैं, कुल उत्पादन के आधार पर जिलों की रैंकिंग नहीं।",
    "source": "https://msme.haryana.gov.in/textile-hub-panipat/",
    "links": [
      {
        "href": "/haryana-gk/district-profile",
        "label": "District-wise GK"
      },
      {
        "href": "/haryana-gk/minerals-energy",
        "label": "Minerals and energy"
      }
    ]
  },
  "/mock-test": {
    "title": "Free Online Government Exam Mock Tests & Practice Sets",
    "description": "Choose a government exam mock-test category: Haryana CET, Uttarakhand, SSC, Railway or Banking. Open the dedicated catalog for available exam-wise practice.",
    "primaryQuery": "free online government exam mock test",
    "question": "Are all government exam mock tests free without registration?",
    "questionHi": "क्या सभी सरकारी परीक्षा मॉक टेस्ट बिना पंजीकरण मुफ्त हैं?",
    "answer": "Check the individual test's access rules in the catalog. Some practice may be free, and some tests may require an account. Choose the exam category, review its question count and timer, and use the result to identify weak topics.",
    "answerHi": "टेस्ट सूची में प्रत्येक टेस्ट की प्रवेश शर्तें देखें। कुछ अभ्यास मुफ्त हो सकते हैं और कुछ के लिए खाता आवश्यक हो सकता है। परीक्षा श्रेणी चुनें, प्रश्न संख्या और समय देखें तथा परिणाम से कमजोर विषय पहचानें।",
    "source": null,
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/mock-test/uttarakhand",
        "label": "Uttarakhand mock tests"
      },
      {
        "href": "/mock-test/ssc",
        "label": "SSC mock tests"
      },
      {
        "href": "/mock-test/railway",
        "label": "Railway mock tests"
      },
      {
        "href": "/mock-test/bank",
        "label": "Banking mock tests"
      }
    ]
  },
  "/mock-test/haryana": {
    "title": "Free Haryana CET Group C & D Mock Tests",
    "description": "Choose free Haryana CET Group C, HSSC Group D or Police practice tests. Find available Haryana GK topic sets, check timing and sign-in requirements.",
    "primaryQuery": "hssc group d mock test free",
    "question": "Where can I practise Haryana CET Group D and Group C mock tests?",
    "questionHi": "हरियाणा CET ग्रुप D और ग्रुप C मॉक टेस्ट कहाँ दें?",
    "answer": "Choose the listed HSSC Group D or Haryana CET Group C exam in the Haryana catalog. For Haryana GK mock test practice, search available topic-wise sets. Check question count, language and duration, then start a test marked free; additional tests may require a free account. Use the Police filter for police recruitment.",
    "answerHi": "हरियाणा सूची में उपलब्ध HSSC ग्रुप D या हरियाणा CET ग्रुप C परीक्षा चुनें। हरियाणा GK मॉक टेस्ट के लिए उपलब्ध विषयवार सेट खोजें। प्रश्न संख्या, भाषा और समय देखकर मुफ्त चिह्नित टेस्ट शुरू करें; अन्य टेस्ट के लिए मुफ्त खाता आवश्यक हो सकता है। पुलिस भर्ती के लिए Police फ़िल्टर चुनें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/haryana-cet-group-d-syllabus",
        "label": "Haryana CET Group D syllabus and exam pattern"
      },
      {
        "href": "/haryana-gk",
        "label": "Haryana GK revision"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Haryana CET Group C syllabus and exam pattern"
      },
      {
        "href": "/haryana-police-constable-syllabus",
        "label": "Haryana Police Constable Syllabus, PST & Selection"
      },
      {
        "href": "/exams/hssc-cet",
        "label": "Compare Haryana CET Group C and Group D preparation"
      },
      {
        "href": "/exams/haryana",
        "label": "HSSC recruitment guides by exam"
      }
    ]
  },
  "/mock-test/uttarakhand": {
    "title": "Uttarakhand Mock Tests: UKSSSC Post-wise Practice Catalog",
    "description": "Choose a listed Uttarakhand recruitment post and open its available practice tests. Check question count, timer and access before starting.",
    "primaryQuery": "uttarakhand mock test",
    "question": "How do I select a UKSSSC post-wise mock test?",
    "questionHi": "UKSSSC पदवार मॉक टेस्ट कैसे चुनें?",
    "answer": "Select the exact recruitment post in the Uttarakhand catalog, where listed. Check its official syllabus and whether the set is a full mock or subject practice. A VDO, Junior Assistant or constable test should not be assumed to cover another post.",
    "answerHi": "उत्तराखंड सूची में उपलब्ध संबंधित भर्ती पद चुनें। आधिकारिक पाठ्यक्रम और यह जाँचें कि सेट पूर्ण मॉक है या विषय अभ्यास। VDO, कनिष्ठ सहायक या कांस्टेबल के टेस्ट को दूसरे पद का पूर्ण अभ्यास न मानें।",
    "source": "https://sssc.uk.gov.in/document-category/syllabus/",
    "links": [
      {
        "href": "/exams/uksssc",
        "label": "UKSSSC free mock test preparation guide"
      },
      {
        "href": "/uksssc-vdo-syllabus",
        "label": "VDO syllabus"
      },
      {
        "href": "/uksssc-police-constable-syllabus",
        "label": "UKSSSC Police Constable 2026 syllabus and physical test guide"
      }
    ]
  },
  "/haryana-cet-group-d-syllabus": {
    "title": "Haryana CET Group D Syllabus PDF & Exam Pattern",
    "description": "Read HSSC Group D CET 05/2026 subject-wise syllabus, 100-mark pattern, 105-minute duration and fifth OMR option rules with official PDF reference.",
    "primaryQuery": "haryana cet group d syllabus",
    "question": "How many marks and how much time are given in Haryana CET Group D?",
    "questionHi": "हरियाणा CET ग्रुप D में कितने अंक और कितना समय है?",
    "answer": "HSSC advertisement 05/2026 specifies 100 marks and 105 minutes. A wrong selected option has no deduction; leaving all five OMR circles blank costs one mark. The fifth circle is used when skipping, as instructed in the notice.",
    "answerHi": "HSSC विज्ञापन 05/2026 में 100 अंक और 105 मिनट हैं। गलत चुने विकल्प पर कटौती नहीं है; OMR के सभी पाँच गोले खाली छोड़ने पर एक अंक कटता है। प्रश्न छोड़ने पर विज्ञापन के निर्देशानुसार पाँचवाँ गोला भरें।",
    "source": "https://hssc.gov.in/file/ac1f23cd-9d9c-1328-819e-da8c1fe70055/advertisements#page=3",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/haryana-gk",
        "label": "Haryana GK notes"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Haryana CET Group C Syllabus & Official PDF Guide"
      }
    ]
  },
  "/haryana-cet-group-c-syllabus": {
    "title": "Haryana CET Group C Syllabus PDF: Computer & Exam Pattern",
    "description": "Review Group C CET 01/2025 subject-wise syllabus, computer knowledge, Haryana GK and OMR marking rules with official PDF references.",
    "primaryQuery": "haryana cet group c syllabus",
    "question": "What is the Haryana CET Group C marks distribution?",
    "questionHi": "हरियाणा CET ग्रुप C का अंक वितरण क्या है?",
    "answer": "Under the cited CET 01/2025 policy, Haryana knowledge accounts for 25% and the other subject block accounts for 75%, including computer knowledge. The common test is 100 marks in 105 minutes. Check later post-specific notices for their own exam schemes.",
    "answerHi": "उद्धृत CET 01/2025 नीति में हरियाणा ज्ञान 25% और कंप्यूटर ज्ञान सहित अन्य विषयों का भाग 75% है। सामान्य परीक्षा 100 अंक और 105 मिनट की है। बाद के पद-विशिष्ट विज्ञापनों की अलग परीक्षा योजना देखें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/exams/hssc-cet",
        "label": "HSSC CET preparation"
      },
      {
        "href": "/haryana-cet-group-d-syllabus",
        "label": "Haryana CET Group D Syllabus & Subject-wise Pattern"
      }
    ]
  },
  "/haryana-police-constable-syllabus": {
    "title": "Haryana Police Constable Syllabus PDF, PMT & PST",
    "description": "Review HSSC Constable 01/2026 syllabus, physical measurement, running standards, 97-mark knowledge test and NCC marks with official notice reference.",
    "primaryQuery": "haryana police constable syllabus",
    "question": "What is the Haryana Police Constable 2026 selection pattern?",
    "questionHi": "हरियाणा पुलिस कांस्टेबल 2026 की चयन प्रक्रिया क्या है?",
    "answer": "Advertisement 01/2026 describes applicable CET eligibility, physical measurement and screening tests, a 97-mark knowledge test and up to three NCC marks under the specified conditions. Verify the category-specific standards and subsequent corrigenda rather than treating CET alone as final selection.",
    "answerHi": "विज्ञापन 01/2026 में लागू CET पात्रता, शारीरिक माप और स्क्रीनिंग परीक्षण, 97 अंक की ज्ञान परीक्षा और निर्धारित शर्तों पर अधिकतम तीन NCC अंक हैं। केवल CET को अंतिम चयन न मानें; श्रेणीवार मानक और बाद के संशोधन देखें।",
    "source": "https://hssc.gov.in/file/ac1f23cd-99c4-13a6-819b-75db7d59001d/advertisements#page=4",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Group C syllabus"
      }
    ]
  },
  "/uksssc-exam-syllabus": {
    "title": "UKSSSC Syllabus PDF: Group C & Post-wise Guides",
    "description": "Browse the UKSSSC syllabus index by education level and advertised post. Open separate VDO and Police Constable guides for recruitment-specific details.",
    "primaryQuery": "uksssc syllabus",
    "question": "Where can I download the official UKSSSC syllabus PDF?",
    "questionHi": "आधिकारिक UKSSSC पाठ्यक्रम PDF कहाँ से डाउनलोड करें?",
    "answer": "Use the commission's syllabus index. Match the advertisement number, post and qualification before opening its PDF. A graduate-level syllabus does not automatically apply to a separate uniformed-post recruitment.",
    "answerHi": "आयोग की पाठ्यक्रम सूची देखें। PDF खोलने से पहले विज्ञापन संख्या, पद और योग्यता मिलाएँ। स्नातक स्तर का पाठ्यक्रम अलग वर्दीधारी पद की भर्ती पर स्वतः लागू नहीं होता।",
    "source": "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/08/202608311926073039.pdf",
    "links": [
      {
        "href": "/uksssc-police-constable-syllabus",
        "label": "UKSSSC Police Constable 2026 syllabus and physical test guide"
      },
      {
        "href": "/uksssc-vdo-syllabus",
        "label": "VDO syllabus"
      },
      {
        "href": "/mock-test/uttarakhand",
        "label": "Uttarakhand Mock Tests: UKSSSC Group C Practice"
      },
      {
        "href": "/previous-year-papers",
        "label": "HSSC & UKSSSC Previous Year Papers PDF by Topic"
      }
    ]
  },
  "/previous-year-papers": {
    "title": "HSSC & UKSSSC Previous Year Question Papers PDF by Topic",
    "description": "Find available HSSC and UKSSSC previous year question paper PDFs by exam, subject and topic; preview or download listed resources.",
    "primaryQuery": "hssc uksssc previous year question papers pdf",
    "question": "Which exams have topic-wise previous-year PDFs on CET TEST?",
    "questionHi": "CET TEST पर किन परीक्षाओं के विषयवार पिछले वर्ष के PDF हैं?",
    "answer": "The dedicated library is for HSSC and UKSSSC. Select an exam and subject or topic to find an available PDF. A topic compilation may contain questions from several years, not an entire official exam shift; check the file's description and source.",
    "answerHi": "समर्पित लाइब्रेरी HSSC और UKSSSC के लिए है। उपलब्ध PDF खोजने के लिए परीक्षा और विषय या टॉपिक चुनें। विषयवार संग्रह में कई वर्षों के प्रश्न हो सकते हैं, पूरी आधिकारिक परीक्षा पाली नहीं; फ़ाइल का विवरण और स्रोत जाँचें।",
    "source": null,
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C, Group D and Police mock tests"
      },
      {
        "href": "/exams/hssc-cet",
        "label": "HSSC CET guide"
      },
      {
        "href": "/exams/uksssc",
        "label": "UKSSSC preparation"
      },
      {
        "href": "/mock-test/uttarakhand",
        "label": "Uttarakhand Mock Tests: UKSSSC Group C Practice"
      }
    ]
  },
  "/exams/ssc": {
    "title": "SSC Exam Preparation: CGL, CHSL, MTS & GD",
    "description": "Prepare for SSC CGL, CHSL, MTS and GD with exam-specific guides, official notice references and available practice tests.",
    "primaryQuery": "ssc exam preparation",
    "question": "Is the SSC CGL syllabus the same as CHSL and MTS?",
    "questionHi": "क्या SSC CGL का पाठ्यक्रम CHSL और MTS जैसा है?",
    "answer": "No. Some arithmetic, reasoning, awareness and language topics overlap, but qualification, stages, timing and marking vary across the examinations. Choose the specific SSC notification and test catalog entry rather than treating all SSC exams as one paper.",
    "answerHi": "नहीं। गणित, तर्कशक्ति, जागरूकता और भाषा के कुछ विषय समान हैं, लेकिन योग्यता, चरण, समय और अंक नियम अलग होते हैं। सभी SSC परीक्षाओं को एक पेपर न मानें; संबंधित विज्ञापन और टेस्ट चुनें।",
    "source": "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf#page=25",
    "links": [
      {
        "href": "/mock-test/ssc",
        "label": "Open SSC exam-wise mock tests"
      },
      {
        "href": "/exams/ssc-cgl",
        "label": "SSC CGL Tier 1 and Tier 2 exam pattern"
      }
    ]
  },
  "/exams/railway": {
    "title": "Railway Exam Preparation: RRB NTPC, Group D & ALP",
    "description": "Explore railway exam preparation guides for RRB NTPC, Group D, ALP CBT stages and Technician, with available practice tests.",
    "primaryQuery": "railway rrb exam preparation",
    "question": "Are RRB NTPC, ALP and Railway Group D the same exam?",
    "questionHi": "क्या RRB NTPC, ALP और रेलवे ग्रुप D एक ही परीक्षा हैं?",
    "answer": "No. NTPC, Assistant Loco Pilot and Level 1 are different recruitment categories with distinct Centralised Employment Notices. Eligibility and later skill, aptitude or physical tests vary by post; use the applicable CEN when planning practice.",
    "answerHi": "नहीं। NTPC, असिस्टेंट लोको पायलट और लेवल 1 अलग भर्ती श्रेणियाँ हैं, जिनके अलग केंद्रीकृत रोजगार विज्ञापन हैं। योग्यता तथा आगे के कौशल, अभिक्षमता या शारीरिक परीक्षण पद के अनुसार बदलते हैं; अभ्यास की योजना संबंधित CEN से बनाएँ।",
    "source": "https://www.rrbcdg.gov.in/uploads/2025/07-NTPCUG/072025NTPCUG-CEN.pdf#page=19",
    "links": [
      {
        "href": "/mock-test/railway",
        "label": "Open RRB exam-wise mock tests"
      },
      {
        "href": "/exams/railway-rrb-ntpc",
        "label": "RRB NTPC CBT 1 and CBT 2 syllabus and pattern"
      }
    ]
  },
  "/exams/ssc-cgl": {
    "title": "SSC CGL Tier 1 & Tier 2 Exam Pattern, Timing & Negative Marking",
    "description": "Read SSC CGL 2026 Tier I sectional timing, 0.50 negative marking and Tier II paper rules with official notice reference.",
    "primaryQuery": "ssc cgl exam pattern",
    "question": "What is the SSC CGL Tier 1 negative marking and sectional time?",
    "questionHi": "SSC CGL टियर 1 में नकारात्मक अंक और विषयवार समय कितना है?",
    "answer": "SSC CGL 2026 section 13.8 specifies 100 questions for 200 marks, with four standard 15-minute sections and a deduction of 0.50 mark for each wrong answer. Eligible scribe cases have different timing; Tier II rules are separate.",
    "answerHi": "SSC CGL 2026 की धारा 13.8 में 200 अंकों के 100 प्रश्न, सामान्यतः चार 15 मिनट के भाग और प्रत्येक गलत उत्तर पर 0.50 अंक की कटौती है। पात्र लेखक सुविधा वाले मामलों का समय अलग है; टियर II के नियम अलग हैं।",
    "source": "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf#page=25",
    "links": [
      {
        "href": "/mock-test/ssc",
        "label": "SSC practice tests"
      },
      {
        "href": "/exams/ssc",
        "label": "All SSC exam guides"
      }
    ]
  },
  "/exams/railway-rrb-ntpc": {
    "title": "RRB NTPC Syllabus & CBT 1, CBT 2 Exam Pattern",
    "description": "Compare NTPC graduate and undergraduate notices, CBT 1 and CBT 2 questions, subject distribution and one-third negative marking.",
    "primaryQuery": "rrb ntpc cbt 1 cbt 2 preparation",
    "question": "What is the difference between RRB NTPC CBT 1 and CBT 2?",
    "questionHi": "RRB NTPC CBT 1 और CBT 2 में क्या अंतर है?",
    "answer": "For undergraduate CEN 07/2025, CBT 1 has 100 questions and CBT 2 has 120; each normally lasts 90 minutes. Both deduct one-third of a mark per wrong answer. This is the cited 2025 scheme; use the separate notice for your recruitment and any later changes.",
    "answerHi": "स्नातक-पूर्व CEN 07/2025 में CBT 1 के 100 और CBT 2 के 120 प्रश्न हैं; दोनों का सामान्य समय 90 मिनट है। दोनों में गलत उत्तर पर एक-तिहाई अंक कटता है। यह उद्धृत 2025 योजना है; अपनी भर्ती का अलग विज्ञापन और बाद के संशोधन देखें।",
    "source": "https://www.rrbcdg.gov.in/uploads/2025/07-NTPCUG/072025NTPCUG-CEN.pdf#page=19",
    "links": [
      {
        "href": "/mock-test/railway",
        "label": "RRB practice tests"
      },
      {
        "href": "/exams/railway",
        "label": "Railway examination guide"
      }
    ]
  }
};
