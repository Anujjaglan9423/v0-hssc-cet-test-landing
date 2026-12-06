// Batch 1: unique editorial search intent. Keep keywords out of HTML meta keywords.
export type BatchOneEntry = { title: string; description: string; primaryQuery: string; question: string; questionHi: string; answer: string; answerHi: string; source: string | null; links: { href: string; label: string }[] };
export const batchOneSearch: Record<string, BatchOneEntry> = {
  "/": {
    "title": "Government Exam Preparation & Online Mock Tests",
    "description": "Prepare for government exams online: HSSC CET, UKSSSC, SSC, railway and banking practice, syllabus guides, GK notes and HSSC/UKSSSC papers.",
    "primaryQuery": "government exam preparation online",
    "question": "Where should I start preparing for a government exam?",
    "questionHi": "सरकारी परीक्षा की तैयारी कहाँ से शुरू करें?",
    "answer": "Choose the recruitment exam first, read its official syllabus, take a diagnostic mock test, and revise weak topics. Use the exam guides and practice library to build a plan.",
    "answerHi": "पहले भर्ती परीक्षा चुनें, आधिकारिक पाठ्यक्रम पढ़ें, एक अभ्यास टेस्ट दें और कमजोर विषयों को दोहराएँ। परीक्षा गाइड और उपलब्ध अभ्यास सेट से योजना बनाएँ।",
    "source": null,
    "links": [
      {
        "href": "/exams",
        "label": "Exam preparation guides"
      },
      {
        "href": "/mock-test",
        "label": "Browse mock tests"
      },
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Group C and D mock tests"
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
    "title": "UKSSSC Free Mock Test Guide: Practice by Post",
    "description": "UKSSSC mock test free practice guide: choose Kanisth Sahayak, VDO or another listed post, revise Uttarakhand GK and find official syllabus references.",
    "primaryQuery": "uksssc mock test free",
    "question": "How can I practice UKSSSC mock tests for free?",
    "questionHi": "UKSSSC का मुफ्त मॉक टेस्ट कैसे दें?",
    "answer": "Open the Uttarakhand mock-test library, choose your post and check the available tests. The first available free test can be attempted before creating an account; additional tests may require a free account. Match the post with its official syllabus.",
    "answerHi": "उत्तराखंड मॉक टेस्ट लाइब्रेरी में पद चुनें और उपलब्ध टेस्ट देखें। पहला उपलब्ध मुफ्त टेस्ट बिना खाता बनाए दिया जा सकता है; अतिरिक्त टेस्ट के लिए मुफ्त खाता आवश्यक हो सकता है। पद के आधिकारिक पाठ्यक्रम से मिलान करें।",
    "source": "https://sssc.uk.gov.in/document-category/syllabus/",
    "links": [
      {
        "href": "/mock-test/uttarakhand",
        "label": "Uttarakhand practice sets"
      },
      {
        "href": "/uksssc-exam-syllabus",
        "label": "UKSSSC syllabus guides"
      },
      {
        "href": "/uksssc-police-constable-syllabus",
        "label": "UKSSSC Constable 84/2026: Pattern & Syllabus Guide"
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
    "question": "Which Haryana GK topics should I study for CET?",
    "questionHi": "CET के लिए हरियाणा GK के कौन-से विषय पढ़ें?",
    "answer": "Start with the state's formation, districts, geography and administration. Then revise history, culture, agriculture, industry, sports and environment. Use current administrative records for district boundaries and label Census 2011 figures by year.",
    "answerHi": "राज्य गठन, जिले, भूगोल और प्रशासन से शुरू करें। फिर इतिहास, संस्कृति, कृषि, उद्योग, खेल और पर्यावरण दोहराएँ। वर्तमान जिलों के लिए प्रशासनिक रिकॉर्ड और जनगणना 2011 के आँकड़ों के साथ वर्ष देखें।",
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
    "answer": "Haryana has 23 districts following the designation of Hansi as its 23rd district on 22 December 2025. Census 2011 district statistics refer to the boundaries then in force; compare area and population only when the data year and boundaries match. In the 2011 district boundaries, Bhiwani was largest by area (4,778 sq km); do not confuse this with present boundaries after the creation of Charkhi Dadri.",
    "answerHi": "22 दिसंबर 2025 को हांसी को 23वाँ जिला बनाए जाने के बाद हरियाणा में 23 जिले हैं। जनगणना 2011 के जिला आँकड़े उस समय की सीमाओं पर आधारित हैं; क्षेत्रफल और जनसंख्या की तुलना समान वर्ष और सीमाओं के अनुसार करें। 2011 की जिला सीमाओं में भिवानी क्षेत्रफल के आधार पर सबसे बड़ा जिला (4,778 वर्ग किमी) था; चरखी दादरी के गठन के बाद की सीमाओं से इसकी तुलना न करें।",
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
    "question": "Is the police constable syllabus the same as Forest Guard?",
    "questionHi": "क्या पुलिस कांस्टेबल और वन रक्षक का पाठ्यक्रम एक जैसा है?",
    "answer": "Do not assume they share one syllabus. Check the advertisement number and the post-specific syllabus on UKSSSC; physical criteria, written subjects and selection rules may differ. Use the relevant official PDF rather than an older combined guide.",
    "answerHi": "दोनों पदों का पाठ्यक्रम एक जैसा न मानें। UKSSSC पर विज्ञापन संख्या और पद-विशिष्ट पाठ्यक्रम देखें; शारीरिक मानक, लिखित विषय और चयन नियम अलग हो सकते हैं। पुराने संयुक्त गाइड की जगह संबंधित आधिकारिक PDF देखें।",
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
    "description": "Learn Haryana national parks, wildlife sanctuaries, largest sanctuary Abubshahar, Sultanpur, Kalesar and Ramsar sites with official area references.",
    "primaryQuery": "national parks in haryana",
    "question": "How many national parks are there in Haryana?",
    "questionHi": "हरियाणा में कितने राष्ट्रीय उद्यान हैं?",
    "answer": "Haryana has two national parks: Sultanpur in Gurugram and Kalesar in Yamunanagar. Sultanpur National Park and Bhindawas Wildlife Sanctuary became Ramsar sites in 2021; Bhindawas is a wildlife sanctuary, not a national park.",
    "answerHi": "हरियाणा में दो राष्ट्रीय उद्यान हैं: गुरुग्राम में सुल्तानपुर और यमुनानगर में कलेसर। सुल्तानपुर राष्ट्रीय उद्यान और भिंडावास वन्यजीव अभयारण्य 2021 में रामसर स्थल बने; भिंडावास राष्ट्रीय उद्यान नहीं है।",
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
    "title": "Haryana Government Exams: HSSC Recruitment Preparation",
    "description": "Find Haryana government exam preparation guides for HSSC CET, Group C, Group D and Police recruitment, official syllabus references and available practice.",
    "primaryQuery": "haryana government exam preparation",
    "question": "How do I choose a Haryana recruitment exam?",
    "questionHi": "हरियाणा की भर्ती परीक्षा कैसे चुनें?",
    "answer": "Check the educational qualification and post in the HSSC advertisement, then choose the matching CET or recruitment syllabus. Group C, Group D and police recruitment should not be treated as a single exam pattern.",
    "answerHi": "HSSC विज्ञापन में शैक्षणिक योग्यता और पद देखें, फिर संबंधित CET या भर्ती का पाठ्यक्रम चुनें। ग्रुप C, ग्रुप D और पुलिस भर्ती का एक ही परीक्षा पैटर्न न मानें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana exam practice"
      },
      {
        "href": "/exams/hssc-cet",
        "label": "HSSC CET preparation"
      },
      {
        "href": "/haryana-cet-group-d-syllabus",
        "label": "Haryana CET Group D Syllabus & Subject-wise Pattern"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Haryana CET Group C Syllabus & Official PDF Guide"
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
    "question": "How do I prepare for the UKSSSC VDO written exam?",
    "questionHi": "UKSSSC VDO लिखित परीक्षा की तैयारी कैसे करें?",
    "answer": "Locate the Village Development Officer post in the relevant recruitment notice, copy its official subjects into a checklist, then practice the matching question sets. Confirm whether a combined advertisement covers multiple posts and which syllabus applies to VDO.",
    "answerHi": "संबंधित भर्ती विज्ञापन में ग्राम विकास अधिकारी का पद देखें, आधिकारिक विषयों की सूची बनाएँ और उसी के अभ्यास प्रश्न हल करें। संयुक्त विज्ञापन होने पर जाँचें कि VDO पर कौन-सा पाठ्यक्रम लागू है।",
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
    "question": "When was Haryana formed as a separate state?",
    "questionHi": "हरियाणा अलग राज्य कब बना?",
    "answer": "Haryana became a separate state on 1 November 1966 following the reorganisation of Punjab. The date is observed as Haryana Day. Study the events leading to reorganisation separately from later district formation dates.",
    "answerHi": "पंजाब के पुनर्गठन के बाद हरियाणा 1 नवंबर 1966 को अलग राज्य बना। इसी दिन हरियाणा दिवस मनाया जाता है। पुनर्गठन की घटनाओं और बाद में बने जिलों की तिथियों को अलग-अलग पढ़ें।",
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
    "title": "HSSC CET Preparation: Group C vs Group D Exam Guide",
    "description": "Compare Haryana CET Group C and Group D preparation, syllabus level, marking rules and official HSSC notices; find available practice sets.",
    "primaryQuery": "haryana cet preparation",
    "question": "What is the Haryana Common Eligibility Test?",
    "questionHi": "हरियाणा कॉमन एलिजिबिलिटी टेस्ट क्या है?",
    "answer": "Haryana CET is the Common Eligibility Test used for recruitment to specified Group C and Group D posts. The official rules provide separate CETs for the two groups. Check the advertisement and its amendments before choosing a test or syllabus.",
    "answerHi": "हरियाणा CET निर्धारित ग्रुप C और ग्रुप D पदों की भर्ती से संबंधित कॉमन एलिजिबिलिटी टेस्ट है। दोनों समूहों के लिए अलग CET का प्रावधान है। टेस्ट या पाठ्यक्रम चुनने से पहले विज्ञापन और संशोधन देखें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Mock Tests: Group C & Group D Practice"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Group C syllabus"
      },
      {
        "href": "/haryana-cet-group-d-syllabus",
        "label": "Group D syllabus"
      }
    ]
  },
  "/haryana-gk/forest-resources": {
    "title": "Haryana Forest Cover, Forest Types & Van Vikas Nigam",
    "description": "Study Haryana forest cover (ISFR 2023), forest types, state forest policy and Haryana Forest Development Corporation establishment.",
    "primaryQuery": "forest resources of haryana",
    "question": "Are forest cover and recorded forest area the same?",
    "questionHi": "क्या वन आवरण और अभिलिखित वन क्षेत्र एक ही हैं?",
    "answer": "No. Recorded forest area is a legal or administrative classification; forest cover describes land with qualifying tree canopy. The figures can differ. In an exam answer, quote the report year and the definition used, especially when comparing districts.",
    "answerHi": "नहीं। अभिलिखित वन क्षेत्र कानूनी या प्रशासनिक वर्गीकरण है, जबकि वन आवरण निर्धारित वृक्ष छत्र वाले क्षेत्र को बताता है। दोनों आँकड़े अलग हो सकते हैं। तुलना करते समय रिपोर्ट वर्ष और परिभाषा लिखें।",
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
    "question": "Which soil is common in Haryana?",
    "questionHi": "हरियाणा में कौन-सी मिट्टी सामान्य रूप से पाई जाती है?",
    "answer": "Alluvial soils are characteristic of the Ghaggar–Yamuna plains, while the south-west includes sandy Bagar landscapes. Distinguish soil texture from soil salinity; they describe different properties and should not be treated as mutually exclusive categories.",
    "answerHi": "घग्घर–यमुना मैदानों में जलोढ़ मिट्टी प्रमुख है, जबकि दक्षिण-पश्चिम में रेतीले बागर क्षेत्र मिलते हैं। मिट्टी की बनावट और लवणता अलग गुण हैं; इन्हें परस्पर विरोधी श्रेणियाँ न मानें।",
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
    "question": "How should I remember Haryana's industrial centres?",
    "questionHi": "हरियाणा के औद्योगिक केंद्र कैसे याद करें?",
    "answer": "Make a table linking each district to major industries and products; separate industrial locations from production rankings. For numerical questions about factories, MSMEs or employment, use the year and definition in the State Statistical Abstract.",
    "answerHi": "हर जिले को प्रमुख उद्योगों और उत्पादों से जोड़कर तालिका बनाएँ; औद्योगिक स्थान और उत्पादन रैंकिंग अलग रखें। कारखानों, MSME या रोजगार के आँकड़ों के लिए राज्य सांख्यिकीय सार के वर्ष और परिभाषा का उपयोग करें।",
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
    "description": "Browse available online mock tests for HSSC CET, UKSSSC, SSC, RRB and banking. Choose an exam and check free access and test details.",
    "primaryQuery": "free online government exam mock test",
    "question": "Are all mock tests available without registration?",
    "questionHi": "क्या सभी मॉक टेस्ट बिना रजिस्ट्रेशन उपलब्ध हैं?",
    "answer": "The first available free test can be started without registration; additional tests require a free account. Select the examination, check question count and timing, then review incorrect answers before repeating the test.",
    "answerHi": "पहला उपलब्ध मुफ्त टेस्ट बिना रजिस्ट्रेशन शुरू किया जा सकता है; अतिरिक्त टेस्ट के लिए मुफ्त खाता चाहिए। परीक्षा, प्रश्न संख्या और समय देखकर टेस्ट दें और गलत उत्तरों की समीक्षा करें।",
    "source": null,
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana mock tests"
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
    "title": "Haryana CET Group C & Group D Mock Tests | HSSC Practice",
    "description": "Find available HSSC CET Group C, Group D and Haryana Police mock tests. Check free practice access, question counts and timing.",
    "primaryQuery": "hssc group d mock test free",
    "question": "How can I practice for Haryana Group D online?",
    "questionHi": "हरियाणा ग्रुप D का ऑनलाइन अभ्यास कैसे करें?",
    "answer": "Select the Haryana category and the listed Group D exam, then check the available mock tests against the current HSSC Group D syllabus. Use incorrect answers to plan your next Haryana GK and general-subject revision.",
    "answerHi": "हरियाणा श्रेणी में उपलब्ध ग्रुप D परीक्षा चुनें और मॉक टेस्ट का वर्तमान HSSC ग्रुप D पाठ्यक्रम से मिलान करें। गलत उत्तरों से हरियाणा GK और सामान्य विषयों की अगली पुनरावृत्ति तय करें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/haryana-cet-group-d-syllabus",
        "label": "Haryana Group D syllabus"
      },
      {
        "href": "/haryana-gk",
        "label": "Haryana GK revision"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Haryana CET Group C Syllabus & Official PDF Guide"
      },
      {
        "href": "/haryana-police-constable-syllabus",
        "label": "Haryana Police Constable Syllabus, PST & Selection"
      }
    ]
  },
  "/mock-test/uttarakhand": {
    "title": "Uttarakhand Mock Tests: UKSSSC Post-wise Practice",
    "description": "Find available Uttarakhand mock tests and UKSSSC post-wise practice sets. Check free access, subject coverage and test timing.",
    "primaryQuery": "uttarakhand mock test",
    "question": "Which Uttarakhand mock test should I take?",
    "questionHi": "उत्तराखंड का कौन-सा मॉक टेस्ट दें?",
    "answer": "Choose the exact recruitment post, such as VDO or Junior Assistant if a set is listed, rather than using an unrelated test. Compare the set's subjects and timing with that post's UKSSSC notification.",
    "answerHi": "जिस पद की तैयारी कर रहे हैं, जैसे VDO या कनिष्ठ सहायक, उसी का उपलब्ध टेस्ट चुनें। टेस्ट के विषय और समय का संबंधित UKSSSC विज्ञापन से मिलान करें।",
    "source": "https://sssc.uk.gov.in/document-category/syllabus/",
    "links": [
      {
        "href": "/exams/uksssc",
        "label": "UKSSSC preparation guide"
      },
      {
        "href": "/uksssc-vdo-syllabus",
        "label": "VDO syllabus"
      },
      {
        "href": "/uksssc-police-constable-syllabus",
        "label": "UKSSSC Constable 84/2026: Pattern & Syllabus Guide"
      }
    ]
  },
  "/haryana-cet-group-d-syllabus": {
    "title": "Haryana CET Group D Syllabus PDF & Exam Pattern",
    "description": "Read HSSC Group D CET 05/2026 subject-wise syllabus, 100-mark pattern, 105-minute duration and fifth OMR option rules with official PDF reference.",
    "primaryQuery": "haryana cet group d syllabus",
    "question": "What level is the Haryana CET Group D syllabus?",
    "questionHi": "हरियाणा CET ग्रुप D का पाठ्यक्रम किस स्तर का है?",
    "answer": "The CET policy specifies a secondary or matriculation-level question paper for Group D. The current advertisement and amendments govern the actual subject distribution, marks and applicable selection rules.",
    "answerHi": "CET नीति ग्रुप D के लिए माध्यमिक या मैट्रिक स्तर का प्रश्नपत्र निर्धारित करती है। वर्तमान विज्ञापन और संशोधन ही विषयवार वितरण, अंक और लागू चयन नियम तय करते हैं।",
    "source": "https://hssc.gov.in/file/ac1f23cd-9d9c-1328-819e-da8c1fe70055/advertisements#page=3",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana Group D practice"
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
    "question": "What level is the Haryana CET Group C syllabus?",
    "questionHi": "हरियाणा CET ग्रुप C का पाठ्यक्रम किस स्तर का है?",
    "answer": "The CET policy specifies senior secondary (10+2 or equivalent) level for Group C. Verify the current common-test syllabus separately from any post-specific skill or written examination.",
    "answerHi": "CET नीति ग्रुप C के लिए वरिष्ठ माध्यमिक (10+2 या समकक्ष) स्तर निर्धारित करती है। सामान्य CET का पाठ्यक्रम और पद-विशिष्ट कौशल या लिखित परीक्षा अलग-अलग जाँचें।",
    "source": "https://www.hssc.gov.in/Syllabus/CET-012025.pdf",
    "links": [
      {
        "href": "/exams/hssc-cet",
        "label": "HSSC CET preparation"
      },
      {
        "href": "/mock-test/haryana",
        "label": "Group C practice sets"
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
    "question": "Does passing CET complete the Haryana Police selection process?",
    "questionHi": "क्या CET पास करने से हरियाणा पुलिस की चयन प्रक्रिया पूरी हो जाती है?",
    "answer": "No. Check the specific Haryana Police recruitment notice for applicable CET eligibility, physical tests, written or knowledge tests and other stages. Requirements can vary by advertisement and category.",
    "answerHi": "नहीं। संबंधित हरियाणा पुलिस विज्ञापन में CET पात्रता, शारीरिक परीक्षण, लिखित या ज्ञान परीक्षा और अन्य चरण देखें। विज्ञापन और श्रेणी के अनुसार नियम बदल सकते हैं।",
    "source": "https://hssc.gov.in/file/ac1f23cd-99c4-13a6-819b-75db7d59001d/advertisements#page=4",
    "links": [
      {
        "href": "/mock-test/haryana",
        "label": "Haryana Police practice sets"
      },
      {
        "href": "/haryana-cet-group-c-syllabus",
        "label": "Group C syllabus"
      }
    ]
  },
  "/uksssc-exam-syllabus": {
    "title": "UKSSSC Syllabus PDF: Group C & Post-wise Guides",
    "description": "Find UKSSSC Group C, graduate-level, VDO and Police Constable syllabus references. Match the official PDF to the recruitment notice.",
    "primaryQuery": "uksssc syllabus",
    "question": "Where can I find the official UKSSSC syllabus PDF?",
    "questionHi": "UKSSSC का आधिकारिक पाठ्यक्रम PDF कहाँ मिलेगा?",
    "answer": "Use the Syllabus section of the Uttarakhand Subordinate Service Selection Commission website and match the document to your post and advertisement number. A common guide cannot replace a post-specific notification.",
    "answerHi": "उत्तराखंड अधीनस्थ सेवा चयन आयोग की पाठ्यक्रम सूची में पद और विज्ञापन संख्या से दस्तावेज़ मिलाएँ। सामान्य गाइड पद-विशिष्ट अधिसूचना की जगह नहीं ले सकता।",
    "source": "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/08/202608311926073039.pdf",
    "links": [
      {
        "href": "/uksssc-police-constable-syllabus",
        "label": "Police Constable syllabus"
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
    "question": "Can I download topic-wise previous-year papers?",
    "questionHi": "क्या विषयवार पिछले वर्षों के प्रश्नपत्र डाउनलोड कर सकते हैं?",
    "answer": "Use the paper library filters to find listed HSSC or UKSSSC PDFs by subject, topic or year. Check whether a file is a complete paper, a subject set or a topic compilation before downloading; availability depends on the current library.",
    "answerHi": "प्रश्नपत्र लाइब्रेरी में HSSC या UKSSSC PDF को विषय, टॉपिक या वर्ष के आधार पर खोजें। डाउनलोड से पहले देखें कि फाइल पूर्ण प्रश्नपत्र, विषय सेट या टॉपिक संकलन है; उपलब्धता वर्तमान लाइब्रेरी पर निर्भर है।",
    "source": null,
    "links": [
      {
        "href": "/exams/hssc-cet",
        "label": "HSSC CET guide"
      },
      {
        "href": "/exams/uksssc",
        "label": "UKSSSC preparation"
      },
      {
        "href": "/mock-test/haryana",
        "label": "Haryana CET Mock Tests: Group C & Group D Practice"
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
    "question": "Which SSC examination should I prepare for?",
    "questionHi": "किस SSC परीक्षा की तैयारी करनी चाहिए?",
    "answer": "Choose by qualification and target post rather than by a common SSC label. CGL, CHSL, MTS and GD have distinct eligibility and selection processes; read the relevant notification and then choose matching practice tests.",
    "answerHi": "सिर्फ SSC नाम देखकर परीक्षा न चुनें। योग्यता और लक्षित पद के अनुसार CGL, CHSL, MTS या GD का विज्ञापन पढ़ें, फिर उसी के अभ्यास टेस्ट चुनें।",
    "source": "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf#page=25",
    "links": [
      {
        "href": "/mock-test/ssc",
        "label": "SSC mock tests"
      },
      {
        "href": "/exams/ssc-cgl",
        "label": "SSC CGL and exam guide"
      }
    ]
  },
  "/exams/railway": {
    "title": "Railway Exam Preparation: RRB NTPC, Group D & ALP",
    "description": "Explore railway exam preparation guides for RRB NTPC, Group D, ALP CBT stages and Technician, with available practice tests.",
    "primaryQuery": "railway rrb exam preparation",
    "question": "Are RRB NTPC and Group D the same examination?",
    "questionHi": "क्या RRB NTPC और ग्रुप D एक ही परीक्षा हैं?",
    "answer": "No. They are separate recruitment categories with different employment notices, eligibility and selection processes. Locate the relevant Centralised Employment Notice (CEN) before choosing a railway practice set.",
    "answerHi": "नहीं। दोनों अलग भर्ती श्रेणियाँ हैं जिनकी रोजगार सूचनाएँ, पात्रता और चयन प्रक्रियाएँ अलग हैं। रेलवे अभ्यास सेट चुनने से पहले संबंधित केंद्रीकृत रोजगार सूचना (CEN) देखें।",
    "source": "https://www.rrbcdg.gov.in/uploads/2025/07-NTPCUG/072025NTPCUG-CEN.pdf#page=19",
    "links": [
      {
        "href": "/mock-test/railway",
        "label": "Railway mock tests"
      },
      {
        "href": "/exams/railway-rrb-ntpc",
        "label": "RRB NTPC and railway guide"
      }
    ]
  },
  "/exams/ssc-cgl": {
    "title": "SSC CGL Tier 1 & Tier 2 Exam Pattern, Timing & Negative Marking",
    "description": "Read SSC CGL 2026 Tier I sectional timing, 0.50 negative marking and Tier II paper rules with official notice reference.",
    "primaryQuery": "ssc cgl exam pattern",
    "question": "How should I prepare differently for SSC CGL Tier I and Tier II?",
    "questionHi": "SSC CGL टियर I और टियर II की तैयारी कैसे अलग करें?",
    "answer": "Use Tier I practice for speed and accuracy across its subjects, then use the notified Tier II paper and section structure for targeted practice. Do not assume the same negative marking or time limits for both stages.",
    "answerHi": "टियर I में विषयों की गति और शुद्धता का अभ्यास करें। फिर अधिसूचित टियर II के पेपर और सेक्शन के अनुसार तैयारी करें। दोनों चरणों की नेगेटिव मार्किंग और समय सीमा समान न मानें।",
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
    "question": "What is the difference between NTPC graduate and undergraduate recruitment?",
    "questionHi": "NTPC स्नातक और पूर्व-स्नातक भर्ती में क्या अंतर है?",
    "answer": "RRB publishes separate CENs for graduate and undergraduate NTPC posts, with distinct educational eligibility and post lists. Compare the notice for the chosen post and prepare for the specified CBT and any applicable skill or aptitude test.",
    "answerHi": "RRB स्नातक और पूर्व-स्नातक NTPC पदों के लिए अलग CEN जारी करता है, जिनकी शैक्षणिक पात्रता और पद सूची अलग हैं। संबंधित पद की सूचना देखकर निर्धारित CBT और लागू कौशल या अभिरुचि परीक्षा की तैयारी करें।",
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
