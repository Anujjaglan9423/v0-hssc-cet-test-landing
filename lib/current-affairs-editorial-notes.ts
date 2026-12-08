/**
 * Topic-specific editorial exam notes and official reference links.
 * Direct links point to relevant primary-source documents or event pages.
 * Portal links lead to an authority's website but do NOT verify every article claim.
 * Review independently before promoting numerical or time-sensitive claims to "verified".
 */
export type EditorialNote = {
  source: { url: string; label: string; kind: "direct" | "portal" }
  explanationEn: string
  explanationHi: string
  examTip: string
}

export const currentAffairsEditorialNotes: Record<string, EditorialNote> = {
  "abraham-accords": {
    "source": {
      "url": "https://www.state.gov/",
      "label": "U.S. Department of State",
      "kind": "portal"
    },
    "explanationEn": "The Abraham Accords concern the normalization of relations between Israel and participating Arab states. Do not confuse the original 2020 agreements with later diplomatic developments.",
    "explanationHi": "अब्राहम समझौते इज़राइल और कुछ अरब देशों के बीच संबंध सामान्य बनाने से जुड़े हैं। 2020 के मूल समझौतों और बाद की घटनाओं को अलग रखें।",
    "examTip": "Distinguish the original signatories, year and follow-up events."
  },
  "adi-shankaracharya": {
    "source": {
      "url": "https://asi.nic.in/",
      "label": "Archaeological Survey of India",
      "kind": "portal"
    },
    "explanationEn": "Adi Shankaracharya is studied for Advaita Vedanta, the four traditional mathas and philosophical literature. Dates and attributed texts can vary among traditions and should be described carefully.",
    "explanationHi": "आदि शंकराचार्य से जुड़े प्रश्न अद्वैत वेदांत, मठ परंपरा और दार्शनिक ग्रंथों पर केंद्रित होते हैं। तिथियों के बारे में विभिन्न परंपराओं को ध्यान में रखें।",
    "examTip": "Separate established philosophical concepts from disputed chronology."
  },
  "artemis-ii": {
    "source": {
      "url": "https://www.nasa.gov/mission/artemis-ii/",
      "label": "NASA — Artemis II mission",
      "kind": "direct"
    },
    "explanationEn": "Artemis II is a crewed test flight in NASA's Artemis programme. Distinguish a lunar flyby from a lunar landing and check mission dates on NASA's current mission page.",
    "explanationHi": "आर्टेमिस-II मानव-सहित परीक्षण उड़ान है। चंद्रमा के पास से उड़ान और चंद्रमा पर उतरने में अंतर याद रखें; मिशन की तारीख NASA से देखें।",
    "examTip": "Practise spacecraft, crew, mission type and programme sequence."
  },
  "awards-honours-2026": {
    "source": {
      "url": "https://www.padmaawards.gov.in/Document/pdf/notifications/PadmaAwards/PadmaAwards2026.pdf",
      "label": "Government of India — 2026 Padma Awards list",
      "kind": "direct"
    },
    "explanationEn": "The 2026 list counts 131 awards: 5 Padma Vibhushan, 13 Padma Bhushan and 113 Padma Shri. Each of its two duo cases counts as one award, so the number of people and the number of awards differ.",
    "explanationHi": "2026 की सूची में 131 पुरस्कार हैं: 5 पद्म विभूषण, 13 पद्म भूषण और 113 पद्म श्री। दोनों संयुक्त मामलों में प्रत्येक को एक पुरस्कार गिना गया है, इसलिए व्यक्तियों और पुरस्कारों की संख्या अलग है।",
    "examTip": "Use a name–award–field–state table for revision."
  },
  "biodiversity-project": {
    "source": {
      "url": "https://nbaindia.org/",
      "label": "National Biodiversity Authority",
      "kind": "portal"
    },
    "explanationEn": "For biodiversity initiatives, identify the implementing ministry, authority, project period and intended conservation outcomes. A project announcement is not evidence that its targets have been achieved.",
    "explanationHi": "जैव-विविधता परियोजना के लिए मंत्रालय, राष्ट्रीय जैव विविधता प्राधिकरण, अवधि और संरक्षण उद्देश्य अलग-अलग याद करें। घोषणा और उपलब्धि समान नहीं हैं।",
    "examTip": "Check funding, duration and responsible institutions in the primary notice."
  },
  "brics-summit-2026": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2309505&lang=1&reg=3",
      "label": "Press Information Bureau — BRICS New Delhi Declaration, September 2026",
      "kind": "direct"
    },
    "explanationEn": "The declaration records the New Delhi summit dates, its three areas of cooperation and support for China’s 2027 chairship. India’s separate summit briefing provides the dated membership list.",
    "explanationHi": "घोषणा में नई दिल्ली शिखर सम्मेलन की तारीखें, सहयोग के तीन क्षेत्र और चीन की 2027 की अध्यक्षता का समर्थन दर्ज है। भारत के अलग शिखर सम्मेलन विवरण में उस समय की सदस्यता सूची है।",
    "examTip": "Distinguish full members from partner countries; cross-check summit outcomes separately."
  },
  "capf-act-2026": {
    "source": {
      "url": "https://www.rashtrapatibhavan.gov.in/index.php/central-bills?page=1",
      "label": "President of India — Bills assented to",
      "kind": "portal"
    },
    "explanationEn": "The Central Armed Police Forces (General Administration) Act addresses recruitment and service rules. Distinguish the introduction of a Bill, passage by Parliament and presidential assent.",
    "explanationHi": "CAPF संबंधी कानून में भर्ती और सेवा शर्तें महत्वपूर्ण हैं। विधेयक पेश होना, संसद से पारित होना और राष्ट्रपति की स्वीकृति अलग अवस्थाएँ हैं।",
    "examTip": "Check the legal status and commencement provisions before answering MCQs."
  },
  "coal-gasification": {
    "source": {
      "url": "https://coal.nic.in/",
      "label": "Ministry of Coal",
      "kind": "portal"
    },
    "explanationEn": "Coal gasification converts coal into synthesis gas that can be used as feedstock for fuels and chemicals. Learn the process and policy objective separately from the announced financial incentive.",
    "explanationHi": "कोयला गैसीकरण में कोयले से सिंथेसिस गैस बनाई जाती है। तकनीक, उपयोग और सरकारी प्रोत्साहन को अलग समझें।",
    "examTip": "Separate technology definition, policy allocation and commercial output."
  },
  "commonwealth-games-2026": {
    "source": {
      "url": "https://thecommonwealth.org/news/glasgow-games-and-sports-ministers-celebrate-inclusion-partnership-and-commonwealth-unity",
      "label": "Commonwealth Secretariat — Glasgow 2026 report",
      "kind": "direct"
    },
    "explanationEn": "The 2026 Commonwealth Games were held in Glasgow. When revising medal tables, separate official overall standings from Indian sport-wise summaries and do not confuse the Games with CHOGM.",
    "explanationHi": "2026 राष्ट्रमंडल खेल ग्लासगो में हुए। पदक तालिका, भारत के खेलवार पदक और राष्ट्रमंडल शासनाध्यक्षों की बैठक (CHOGM) अलग हैं।",
    "examTip": "Verify medal totals and athlete names against official results before using them in questions."
  },
  "constitution-131st-amendment": {
    "source": {
      "url": "https://sansad.in/getFile/BillsTexts/LSBillTexts/Asintroduced/AS%20INTRO416202612944PM.pdf?source=legislation",
      "label": "Lok Sabha — Constitution (131st Amendment) Bill text",
      "kind": "direct"
    },
    "explanationEn": "The 131st Amendment document is an introduced Bill. An amendment Bill is not automatically enacted law; compare the proposed text with the Constitution and its parliamentary status.",
    "explanationHi": "131वाँ संविधान संशोधन दस्तावेज़ एक विधेयक के रूप में पेश हुआ था। प्रस्ताव और लागू संविधान संशोधन को समान न मानें।",
    "examTip": "Track Bill number, affected Article, passage and assent separately."
  },
  "defence": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2307452&lang=1&reg=2",
      "label": "Ministry of Defence — Defence Acquisition Council, 7 September 2026",
      "kind": "direct"
    },
    "explanationEn": "In defence procurement, Acceptance of Necessity records in-principle approval of a proposal. The September 2026 DAC release describes approvals at that stage. A signed procurement contract and delivered equipment are later milestones.",
    "explanationHi": "रक्षा खरीद में आवश्यकता की स्वीकृति प्रस्ताव की सैद्धांतिक प्रशासनिक मंजूरी है। सितंबर 2026 की DAC विज्ञप्ति इसी चरण की मंजूरियाँ बताती है। अनुबंध पर हस्ताक्षर और उपकरण मिलना बाद के चरण हैं।",
    "examTip": "Build a table of exercise–countries, weapon–developer and deal–date."
  },
  "ebola-outbreak-2026": {
    "source": {
      "url": "https://www.who.int/news/item/17-05-2026-epidemic-of-ebola-disease-in-the-democratic-republic-of-the-congo-and-uganda-determined-a-public-health-emergency-of-international-concern",
      "label": "WHO — Ebola PHEIC statement (17 May 2026)",
      "kind": "direct"
    },
    "explanationEn": "WHO declared the Bundibugyo Ebola outbreak a Public Health Emergency of International Concern on 17 May 2026. A PHEIC is not the same as a pandemic emergency; case totals vary with the reporting date.",
    "explanationHi": "WHO ने 17 मई 2026 को बुंडीबुग्यो इबोला प्रकोप को अंतरराष्ट्रीय चिंता वाला सार्वजनिक स्वास्थ्य आपातकाल घोषित किया। PHEIC और महामारी आपातकाल अलग हैं।",
    "examTip": "Always attach the reporting date to case and death figures."
  },
  "fcra-amendment-2026": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287897&lang=1&reg=3",
      "label": "PIB — FCRA Bill and Rules 2026 explanation",
      "kind": "direct"
    },
    "explanationEn": "The 2026 FCRA Amendment Bill and the notified FCRA Amendment Rules are not the same legal instrument. PIB explains that the Bill remained under parliamentary consideration while notified rules were in force.",
    "explanationHi": "FCRA संशोधन विधेयक और अधिसूचित नियम अलग हैं। PIB के अनुसार विधेयक विचाराधीन था, जबकि 2026 के अधिसूचित नियम लागू थे।",
    "examTip": "Look for the exact legal instrument and its status in each MCQ."
  },
  "g7-summit-2026": {
    "source": {
      "url": "https://www.elysee.fr/en/G7evian/2026/06/14/g7-program",
      "label": "French G7 Presidency — Évian summit programme",
      "kind": "direct"
    },
    "explanationEn": "France’s presidency scheduled the Évian summit for 15–17 June 2026. The visiting delegations listed in a summit programme can include guests. The seven member countries are a separate list.",
    "explanationHi": "फ्रांस की अध्यक्षता में एवियाँ शिखर सम्मेलन 15–17 जून 2026 के लिए निर्धारित था। कार्यक्रम में अतिथि प्रतिनिधिमंडल भी हो सकते हैं। सात सदस्य देशों की सूची अलग होती है।",
    "examTip": "Check communiqué date and host instead of relying on preliminary agendas."
  },
  "ganga-expressway": {
    "source": {
      "url": "https://upeida.up.gov.in/",
      "label": "Uttar Pradesh Expressways Industrial Development Authority",
      "kind": "portal"
    },
    "explanationEn": "The Ganga Expressway is a transport infrastructure project. Separate its route, length, development phases and operating status; construction milestones are not opening dates.",
    "explanationHi": "गंगा एक्सप्रेसवे परिवहन परियोजना है। मार्ग, लंबाई, निर्माण चरण और संचालन की स्थिति अलग रखें; निर्माण पूरा होना उद्घाटन के बराबर नहीं है।",
    "examTip": "Confirm termini and length on the executing authority's project page."
  },
  "important-days-themes-2026": {
    "source": {
      "url": "https://www.un.org/en/observances/international-days-and-weeks",
      "label": "United Nations — International Days and Weeks",
      "kind": "direct"
    },
    "explanationEn": "The UN observances calendar lists dates and, where applicable, the resolution that established each observance. An annual campaign theme can come from the lead agency and may change while the date stays fixed.",
    "explanationHi": "संयुक्त राष्ट्र की सूची में दिवसों की तारीखें और जहाँ लागू हो, उन्हें स्थापित करने वाला प्रस्ताव दिया है। वार्षिक विषय संबंधित एजेंसी जारी कर सकती है और तारीख वही रहने पर भी विषय बदल सकता है।",
    "examTip": "Revise date–theme–organizer together; do not reuse last year's theme."
  },
  "indexes-rankings-reports-2026": {
    "source": {
      "url": "https://dashboards.sdgindex.org/profiles/india/fact-sheet/",
      "label": "Sustainable Development Solutions Network — India 2026 fact sheet",
      "kind": "direct"
    },
    "explanationEn": "Rank, score and trend answer different exam questions. A rank compares India with other countries in the same edition. The score is measured on the publisher’s scale, and a trend describes change over time.",
    "explanationHi": "रैंक, स्कोर और रुझान अलग-अलग प्रश्नों के उत्तर देते हैं। रैंक उसी संस्करण में अन्य देशों से तुलना करती है। स्कोर प्रकाशक के पैमाने पर मापा जाता है और रुझान समय के साथ बदलाव दिखाता है।",
    "examTip": "Avoid mixing different editions or index methodologies."
  },
  "india-japan-summit": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280587&lang=1&reg=3",
      "label": "Government of India — Sixteenth India–Japan Annual Summit",
      "kind": "direct"
    },
    "explanationEn": "The official statement covers the 1–3 July 2026 visit and the bilateral summit. JIMEX is bilateral between India and Japan. Malabar is multilateral and includes both countries, so the two exercises belong in different categories.",
    "explanationHi": "आधिकारिक वक्तव्य 1–3 जुलाई 2026 की यात्रा और द्विपक्षीय शिखर सम्मेलन के बारे में है। JIMEX भारत-जापान का द्विपक्षीय अभ्यास है। मालाबार बहुपक्षीय है, जिसमें दोनों देश भाग लेते हैं।",
    "examTip": "Distinguish MoUs, joint statements and implemented projects."
  },
  "india-ndc-2035": {
    "source": {
      "url": "https://www.unfccc.int/sites/default/files/2026-04/INDIA%20NDC%202031-35.pdf",
      "label": "UNFCCC — India's NDC (2031–2035), April 2026",
      "kind": "direct"
    },
    "explanationEn": "An NDC contains nationally stated climate commitments under the Paris Agreement. Distinguish absolute emissions, emissions intensity and non-fossil electricity capacity; they are not interchangeable targets.",
    "explanationHi": "NDC पेरिस समझौते के अंतर्गत जलवायु प्रतिबद्धताएँ हैं। कुल उत्सर्जन, उत्सर्जन तीव्रता और गैर-जीवाश्म विद्युत क्षमता अलग संकेतक हैं।",
    "examTip": "Record the target year, baseline and unit for every numerical target."
  },
  "india-nz-fta": {
    "source": {
      "url": "https://commerce.gov.in/",
      "label": "Ministry of Commerce and Industry — Trade agreements",
      "kind": "portal"
    },
    "explanationEn": "An FTA can cover tariff schedules, services, rules of origin and investment. Check whether a deal is under negotiation, signed or in force before describing its benefits as operational.",
    "explanationHi": "FTA में शुल्क, सेवाएँ, मूल-नियम और निवेश शामिल हो सकते हैं। बातचीत, हस्ताक्षर और लागू होने की अवस्थाओं में अंतर करें।",
    "examTip": "Ask: What is the status, entry-into-force date and covered sectors?"
  },
  "india-uae-agreements": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2261385&lang=1&reg=3",
      "label": "Press Information Bureau — India–UAE visit outcomes, 15 May 2026",
      "kind": "direct"
    },
    "explanationEn": "Match the document to the parties and the project: ISPRL–ADNOC for potential crude storage, C-DAC–G42 for the computing term sheet, and Cochin Shipyard–Drydocks World for the proposed Vadinar cluster.",
    "explanationHi": "दस्तावेज़, पक्ष और परियोजना का मिलान करें। संभावित कच्चा तेल भंडारण ISPRL–ADNOC से, कंप्यूटिंग की शर्त-पत्रिका C-DAC–G42 से और प्रस्तावित वाडिनार केंद्र कोचीन शिपयार्ड–ड्राइडॉक्स वर्ल्ड से जुड़ा है।",
    "examTip": "Revise signatories, topic and agreement type."
  },
  "india-unsc-2028": {
    "source": {
      "url": "https://www.un.org/securitycouncil/",
      "label": "United Nations Security Council — Official portal",
      "kind": "portal"
    },
    "explanationEn": "The Security Council has five permanent and ten elected members. Campaigning for a 2028–29 seat is not the same as election or actual membership.",
    "explanationHi": "सुरक्षा परिषद में पाँच स्थायी और दस निर्वाचित सदस्य होते हैं। 2028–29 की सदस्यता के लिए अभियान और निर्वाचित होना अलग बातें हैं।",
    "examTip": "Check election dates, term and India's stated diplomatic priorities."
  },
  "ircc-india": {
    "source": {
      "url": "https://absch.cbd.int/",
      "label": "Convention on Biological Diversity — ABS Clearing-House",
      "kind": "portal"
    },
    "explanationEn": "IRCC stands for Internationally Recognized Certificate of Compliance under the Nagoya Protocol. It relates to access to genetic resources and benefit-sharing, not general trade compliance.",
    "explanationHi": "IRCC का संबंध नागोया प्रोटोकॉल के तहत आनुवंशिक संसाधनों की पहुँच और लाभ-साझेदारी से है; यह सामान्य व्यापार अनुपालन प्रमाणपत्र नहीं है।",
    "examTip": "Keep Nagoya Protocol, ABS, issuing authority and IRCC purpose together."
  },
  "isp-index": {
    "source": {
      "url": "https://www.mospi.gov.in/uploads/latestReleases/latest_release_1796030407183_47ecf5aa-b09a-4e2b-ae00-dbfbd558355f_PR_-_ISP_-_Sept-2026_30.11.26.pdf",
      "label": "MoSPI — September 2026 trial Index of Services Production",
      "kind": "direct"
    },
    "explanationEn": "MoSPI began the trial index in July 2026 with a 2024–25 base year and 19 formal services sub-sectors. The September 2026 release, published on 30 November, added health and care, education, and public administration and defence. Keep the initial and expanded coverage separate.",
    "explanationHi": "MoSPI ने जुलाई 2026 में 2024–25 के आधार वर्ष और औपचारिक सेवाओं के 19 उपक्षेत्रों के साथ परीक्षण सूचकांक शुरू किया। 30 नवंबर को जारी सितंबर 2026 की विज्ञप्ति में स्वास्थ्य व देखभाल, शिक्षा और लोक प्रशासन व रक्षा जुड़े। शुरुआती और विस्तारित कवरेज अलग रखें।",
    "examTip": "Remember full form, releasing agency, sector coverage and base year."
  },
  "kishau-dam": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2273738&lang=1&reg=3",
      "label": "Ministry of Jal Shakti — Kishau project funding and participating states",
      "kind": "direct"
    },
    "explanationEn": "The government’s 90:10 cost-sharing statement applies to the project’s water component. The Centre bears 90% of that component and the six participating states share the remaining 10%.",
    "explanationHi": "सरकार का 90:10 लागत-वितरण परियोजना के जल घटक पर लागू होता है। केंद्र उसका 90% वहन करता है और छह भागीदार राज्य शेष 10% साझा करते हैं।",
    "examTip": "Avoid treating proposed capacity as already commissioned generation."
  },
  "national-honour-amendment-2026": {
    "source": {
      "url": "https://www.rashtrapatibhavan.gov.in/index.php/central-bills?page=1",
      "label": "President of India — Bills receiving assent",
      "kind": "portal"
    },
    "explanationEn": "Questions on changes to the Prevention of Insults to National Honour law require the original Act, exact new provision and date of assent. A Bill title alone does not establish the law's commencement.",
    "explanationHi": "राष्ट्रीय सम्मान अपमान निवारण कानून में मूल अधिनियम, नए प्रावधान और राष्ट्रपति की स्वीकृति की तारीख अलग तथ्य हैं।",
    "examTip": "Confirm enacted text and commencement before citing penalties."
  },
  "national-international-current-affairs-2026": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2279256&lang=1&reg=48",
      "label": "Ministry of Power — REC/PFC merger announcement",
      "kind": "direct"
    },
    "explanationEn": "An approval or announcement about a merger concerns a step in the process. For a current-status question, distinguish the authority that approved that step, the surviving company and the effective date.",
    "explanationHi": "विलय की मंजूरी या घोषणा प्रक्रिया का एक चरण है। वर्तमान स्थिति के प्रश्न में मंजूरी देने वाला प्राधिकरण, बनी रहने वाली कंपनी और प्रभावी तारीख अलग रखें।",
    "examTip": "Use spaced revision and independently verify high-impact facts."
  },
  "nato-withdrawal": {
    "source": {
      "url": "https://www.nato.int/",
      "label": "NATO — Official portal and member updates",
      "kind": "portal"
    },
    "explanationEn": "Statements about a possible NATO withdrawal must not be confused with formal withdrawal. Verify membership status and the treaty process separately from political commentary.",
    "explanationHi": "NATO छोड़ने की राजनीतिक चर्चा और औपचारिक सदस्यता समाप्त होना अलग हैं। संधि की प्रक्रिया तथा वास्तविक सदस्यता स्थिति जाँचें।",
    "examTip": "Treat proposals, threats and completed actions as different answers."
  },
  "ncrb-2024": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287039&lang=1&reg=48",
      "label": "Ministry of Home Affairs — NCRB registered cybercrime data for 2020–2024",
      "kind": "direct"
    },
    "explanationEn": "Annexure II gives the registered cases by crime head. For a year-on-year comparison, divide the change in case count by the earlier year’s count. The accidental-death figures come from a separate NCRB series.",
    "explanationHi": "अनुलग्नक II में अपराध की श्रेणी के अनुसार दर्ज मामले दिए हैं। सालाना प्रतिशत बदलाव के लिए मामलों की संख्या में बदलाव को पिछले वर्ष की संख्या से भाग दें। दुर्घटनाजनित मृत्यु के आँकड़े NCRB की अलग रिपोर्ट शृंखला से आते हैं।",
    "examTip": "Differentiate total incidents, rates per population and trend percentages."
  },
  "nepal-flash-flood-2026": {
    "source": {
      "url": "https://icimod.org/press-releases/second-major-himalayan-flood-in-seven-weeks-raises-new-questions-about-mountain-risk",
      "label": "ICIMOD — Scientific reconstruction of the 26 August 2026 disaster",
      "kind": "direct"
    },
    "explanationEn": "Treat the slope collapse, the debris flood and the impact as separate steps. ICIMOD’s October synthesis traces how falling rock and ice generated a fast-moving debris flood in the border corridor.",
    "explanationHi": "ढलान ढहने, मलबे वाली बाढ़ और उसके प्रभाव को अलग-अलग समझें। ICIMOD का अक्टूबर का अध्ययन बताता है कि गिरती चट्टान और बर्फ से सीमा क्षेत्र में तेजी से मलबे वाली बाढ़ कैसे आई।",
    "examTip": "Check event date, location and official situation report date."
  },
  "nfhs-6": {
    "source": {
      "url": "https://nhm.gov.in/New-Update-2025-26/NFHS-6-factsheet.pdf#page=26",
      "label": "MoHFW and IIPS — NFHS-6 India fact sheet",
      "kind": "direct"
    },
    "explanationEn": "The 60.2% figure measures households where at least one usual member had health insurance or financing coverage. Comparing it with 41.0% in NFHS-5 gives a rise of 19.2 percentage points.",
    "explanationHi": "60.2% उन परिवारों का हिस्सा है जिनका कम से कम एक सामान्य सदस्य स्वास्थ्य बीमा या वित्तपोषण योजना में शामिल था। NFHS-5 के 41.0% से तुलना करने पर 19.2 प्रतिशत अंक की वृद्धि मिलती है।",
    "examTip": "Identify survey round, fieldwork period, sample and indicator definition."
  },
  "one-liner-current-affairs-2026": {
    "source": {
      "url": "https://www.pib.gov.in/",
      "label": "Press Information Bureau — Dated government releases",
      "kind": "portal"
    },
    "explanationEn": "For a one-line answer, record the date and authority behind the claim. A ministry can announce a target in one release and publish its achieved value later. Reports can also use a data year before their publication year.",
    "explanationHi": "एक-पंक्ति उत्तर के साथ तथ्य की तारीख और प्राधिकरण लिखें। मंत्रालय एक विज्ञप्ति में लक्ष्य और बाद में उपलब्धि बता सकता है। रिपोर्ट का आँकड़ा-वर्ष उसके प्रकाशन वर्ष से पहले भी हो सकता है।",
    "examTip": "Recheck names, appointments and rankings as they can change."
  },
  "padma-awards-2026": {
    "source": {
      "url": "https://www.padmaawards.gov.in/Document/pdf/notifications/PadmaAwards/PadmaAwards2026.pdf",
      "label": "Government of India Gazette — Padma Awards 2026 conferral notification",
      "kind": "direct"
    },
    "explanationEn": "The official 2026 list reports 131 awards: five Padma Vibhushan, thirteen Padma Bhushan and 113 Padma Shri. Remember categories and state/field details directly from the PDF.",
    "explanationHi": "आधिकारिक 2026 सूची में 131 पुरस्कार हैं: पाँच पद्म विभूषण, 13 पद्म भूषण और 113 पद्म श्री। श्रेणी और राज्यों की जानकारी PDF से जाँचें।",
    "examTip": "Check an awardee's state and field rather than guessing from birthplace."
  },
  "persons-in-news-2026": {
    "source": {
      "url": "https://www.presidentofindia.gov.in/press_releases/press-communique-38",
      "label": "President of India — Appointments communiqué, 12 October 2026",
      "kind": "direct"
    },
    "explanationEn": "A gubernatorial appointment communiqué gives the appointee and the office. A separate Raj Bhavan or Lok Bhavan release may give the oath date and who administered it. Use the document that answers the specific question.",
    "explanationHi": "राज्यपाल की नियुक्ति संबंधी विज्ञप्ति व्यक्ति और पद बताती है। राजभवन या लोक भवन की अलग विज्ञप्ति शपथ की तारीख और शपथ दिलाने वाले अधिकारी का नाम बता सकती है। प्रश्न के अनुसार स्रोत चुनें।",
    "examTip": "Do not confuse nomination with appointment or award announcement with ceremony."
  },
  "posh-act": {
    "source": {
      "url": "https://wcd.gov.in/",
      "label": "Ministry of Women and Child Development",
      "kind": "portal"
    },
    "explanationEn": "The PoSH Act, 2013 addresses sexual harassment of women at the workplace. Distinguish employer duties, Internal Committees and Local Committees; check statutory timelines in the Act.",
    "explanationHi": "PoSH अधिनियम, 2013 कार्यस्थल पर महिलाओं के यौन उत्पीड़न से संबंधित है। नियोक्ता दायित्व, आंतरिक और स्थानीय समितियों का अंतर समझें।",
    "examTip": "Revise key definitions and statutory mechanisms, not only the full form."
  },
  "project-ganga": {
    "source": {
      "url": "https://www.transform.up.gov.in/assets/reports/mou/oneott.pdf",
      "label": "Government of Uttar Pradesh — Project GANGA memorandum",
      "kind": "direct"
    },
    "explanationEn": "The project memorandum uses GANGA for Government Assisted Network for Growth and Advancement and describes a digital connectivity initiative in Uttar Pradesh. Group broadband and digital-service targets separately from river or irrigation schemes with similar names.",
    "explanationHi": "परियोजना ज्ञापन में GANGA का अर्थ Government Assisted Network for Growth and Advancement है और इसे उत्तर प्रदेश की डिजिटल कनेक्टिविटी पहल बताया गया है। ब्रॉडबैंड और डिजिटल सेवाओं के लक्ष्यों को मिलते-जुलते नाम वाली नदी या सिंचाई योजनाओं से अलग रखें।",
    "examTip": "Check original state notification for full form, cost and scope."
  },
  "public-exams-amendment-2026": {
    "source": {
      "url": "https://cdnbbsr.s3waas.gov.in/s371e09b16e21f7b6919bbfc43f6a5b2f0/uploads/2026/09/20260925295600469.pdf#page=2",
      "label": "Gazette of India — Public Examinations Amendment Act, 2026",
      "kind": "direct"
    },
    "explanationEn": "Act 10 of 2026 received assent on 31 July. Section 12A sets a two-month investigation period with a start date that depends on the investigating authority. Separate deadlines apply to trials and appeals.",
    "explanationHi": "2026 के अधिनियम संख्या 10 को 31 जुलाई को स्वीकृति मिली। धारा 12A में जाँच के लिए दो माह की अवधि है और उसकी शुरुआत जाँच करने वाले प्राधिकरण पर निर्भर करती है। मुकदमे और अपील की अलग समयसीमाएँ हैं।",
    "examTip": "Identify covered examinations, prohibited conduct and legal status."
  },
  "ramsar-sites-2026": {
    "source": {
      "url": "https://www.ramsar.org/country-profile/india",
      "label": "Convention on Wetlands — India country profile",
      "kind": "direct"
    },
    "explanationEn": "Ramsar designation recognizes wetlands of international importance. Glaw Lake was designated India's 101st Ramsar Site in August 2026; subsequent additions brought the total to 103 by 15 October 2026. Always date the count.",
    "explanationHi": "रामसर सूची में अंतरराष्ट्रीय महत्व की आर्द्रभूमियाँ शामिल हैं। ग्लॉ झील अगस्त 2026 में भारत का 101वाँ रामसर स्थल बनी; 15 अक्टूबर 2026 तक कुल संख्या 103 हो गई। संख्या के साथ तारीख लिखें।",
    "examTip": "Remember each new wetland's state, site name and designation date."
  },
  "relos": {
    "source": {
      "url": "https://www.mea.gov.in/",
      "label": "Ministry of External Affairs — India–Russia relations",
      "kind": "portal"
    },
    "explanationEn": "RELOS concerns reciprocal logistics support between India and Russia. Differentiate access for logistics and refuelling from establishment of a permanent foreign military base.",
    "explanationHi": "RELOS भारत-रूस के बीच पारस्परिक लॉजिस्टिक सहायता से संबंधित है। सहायता सुविधा और स्थायी विदेशी सैन्य अड्डे में अंतर करें।",
    "examTip": "Review signatories, operational scope and date of entry into force."
  },
  "sarnath-unesco": {
    "source": {
      "url": "https://whc.unesco.org/en/list/927/",
      "label": "UNESCO World Heritage Centre — Ancient Buddhist Site of Sarnath",
      "kind": "direct"
    },
    "explanationEn": "UNESCO lists the Archaeological Remains of Sarnath and Chaukhandi Stupa as two components of a single inscribed property. For a site count, count the whole property once.",
    "explanationHi": "UNESCO की सूची में सारनाथ के पुरातात्विक अवशेष और चौखंडी स्तूप एक ही सूचीबद्ध धरोहर के दो घटक हैं। धरोहरों की संख्या गिनते समय पूरे स्थल को एक मानें।",
    "examTip": "Remember state, year, site number and significance of the first sermon."
  },
  "scheme-2026": {
    "source": {
      "url": "https://www.myscheme.gov.in/about",
      "label": "Government of India — myScheme eligibility portal",
      "kind": "direct"
    },
    "explanationEn": "Use the scheme’s ministry or department to verify eligibility, benefits and the applicable date. Similar programme names can cover different groups. A budget announcement, detailed guidelines and an open application window are separate milestones.",
    "explanationHi": "पात्रता, लाभ और लागू तारीख संबंधित मंत्रालय या विभाग से सत्यापित करें। मिलते-जुलते नामों वाली योजनाएँ अलग समूहों के लिए हो सकती हैं। बजट घोषणा, विस्तृत दिशानिर्देश और आवेदन खुलना अलग चरण हैं।",
    "examTip": "Connect each scheme to the target group and implementation agency."
  },
  "science-technology": {
    "source": {
      "url": "https://www.icmr.gov.in/",
      "label": "Indian Council of Medical Research — Research and notices",
      "kind": "portal"
    },
    "explanationEn": "For a public-health technology, identify what the cited notice documents: research, validation, regulatory clearance or deployment. Each milestone answers a different question about readiness.",
    "explanationHi": "जनस्वास्थ्य तकनीक के लिए देखें कि स्रोत अनुसंधान, सत्यापन, नियामकीय मंजूरी या उपयोग में लाने में से किस चरण को दर्ज करता है। हर चरण तैयारी से जुड़े अलग प्रश्न का उत्तर देता है।",
    "examTip": "Revise technology, developer, purpose and development stage."
  },
  "sco-summit-2026": {
    "source": {
      "url": "https://eng.sectsco.org/20260911/2511689.html",
      "label": "SCO Secretariat — 2026 Bishkek summit outcomes",
      "kind": "direct"
    },
    "explanationEn": "The SCO Secretariat records the Bishkek Declaration and the August–September 2026 SCO Plus meeting. Its July 2024 Astana summit account documents an earlier meeting in the same format.",
    "explanationHi": "SCO सचिवालय के विवरण में बिश्केक घोषणा और अगस्त–सितंबर 2026 की SCO Plus बैठक दर्ज हैं। जुलाई 2024 के अस्ताना शिखर सम्मेलन का विवरण इसी प्रारूप की एक पिछली बैठक दर्ज करता है।",
    "examTip": "Check member and observer status instead of relying on old membership lists."
  },
  "sd-report-2026": {
    "source": {
      "url": "https://dashboards.sdgindex.org/profiles/india/fact-sheet/",
      "label": "Sustainable Development Report 2026 — India fact sheet",
      "kind": "direct"
    },
    "explanationEn": "The SDSN fact sheet combines an overall SDG Index result with separate ratings for individual goals. Several goals can face major challenges. Use the dashboard category and indicators instead of assuming that the report singles out one worst goal.",
    "explanationHi": "SDSN की तथ्य-पत्रिका में समग्र SDG सूचकांक के साथ हर लक्ष्य की अलग स्थिति है। एक से अधिक लक्ष्यों में बड़ी चुनौतियाँ हो सकती हैं। एक लक्ष्य को सबसे खराब मानने के बजाय डैशबोर्ड की श्रेणी और संकेतक देखें।",
    "examTip": "Record the publisher, methodology, edition and country score together."
  },
  "seat-mission": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259959&lang=1&reg=6",
      "label": "Press Information Bureau — ICMR–ICAR SEHAT launch",
      "kind": "direct"
    },
    "explanationEn": "The May 2026 SEHAT announcement describes collaboration between the Indian Council of Medical Research and the Indian Council of Agricultural Research. In exam notes, connect agricultural research to nutrition and health outcomes.",
    "explanationHi": "मई 2026 की SEHAT घोषणा भारतीय आयुर्विज्ञान अनुसंधान परिषद और भारतीय कृषि अनुसंधान परिषद के सहयोग के बारे में है। परीक्षा के लिए कृषि अनुसंधान को पोषण और स्वास्थ्य परिणामों से जोड़कर समझें।",
    "examTip": "Remember full form, implementing councils and public-health goal."
  },
  "semiconductor-roadmap": {
    "source": {
      "url": "https://www.niti.gov.in/sites/default/files/2026-05/Future-of-India-Semiconductor-Industry.pdf",
      "label": "NITI Aayog Frontier Tech Hub — Future of India’s Semiconductor Industry",
      "kind": "direct"
    },
    "explanationEn": "The roadmap recommends a 2035 goal covering the value chain from design and materials through fabrication, assembly and testing. ISM 2.0 is a separate policy announcement from the Union Budget.",
    "explanationHi": "रोडमैप का 2035 लक्ष्य डिजाइन और सामग्री से लेकर फैब्रिकेशन, असेंबली और परीक्षण तक पूरी मूल्य शृंखला को कवर करता है। ISM 2.0 की अलग घोषणा केंद्रीय बजट में हुई थी।",
    "examTip": "Distinguish approved projects, investment pledges and production milestones."
  },
  "somnath-amrut-parv": {
    "source": {
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259131&lang=2&reg=3",
      "label": "Prime Minister’s Office — Somnath commemoration, May 2026",
      "kind": "direct"
    },
    "explanationEn": "The May 2026 programme marked 75 years since the temple reopened in May 1951. This is a different anniversary from 1,000 years since the 1026 attack discussed in the same official release.",
    "explanationHi": "मई 2026 के कार्यक्रम में मई 1951 में मंदिर के पुनः खुलने के 75 वर्ष पूरे हुए। उसी विज्ञप्ति में वर्णित 1026 के आक्रमण के 1,000 वर्ष पूरे होना अलग वर्षगाँठ है।",
    "examTip": "Keep ancient historical references separate from post-independence reconstruction."
  },
  "sports": {
    "source": {
      "url": "https://olympic.ind.in/cwg-2026/",
      "label": "Indian Olympic Association — India’s Glasgow 2026 results",
      "kind": "direct"
    },
    "explanationEn": "An athlete result can show one medal in a team or individual event. A country’s medal table counts an event medal once. For a Glasgow 2026 match-up, use the event and result recorded by the Indian Olympic Association.",
    "explanationHi": "खिलाड़ी का परिणाम किसी टीम या व्यक्तिगत स्पर्धा का पदक दिखा सकता है। देश की पदक तालिका हर स्पर्धा का पदक एक बार गिनती है। ग्लासगो 2026 के लिए भारतीय ओलंपिक संघ की दर्ज स्पर्धा और परिणाम देखें।",
    "examTip": "Distinguish individual records, team titles and medal totals."
  },
  "srs-2024": {
    "source": {
      "url": "https://nhm.tn.gov.in/wp-content/uploads/2026/Key_Statistics/SRS/SRS_STAT_2024.pdf",
      "label": "Office of the Registrar General, India — SRS Statistical Report 2024",
      "kind": "direct"
    },
    "explanationEn": "The fertility and infant mortality estimates are for 2024. The published sex ratio at birth of 918 girls per 1,000 boys combines three years, 2022–24. NFHS-6 uses a separate survey design and reference periods.",
    "explanationHi": "प्रजनन और शिशु मृत्यु दर के अनुमान 2024 के हैं। प्रति 1,000 लड़कों पर 918 लड़कियों का जन्म लिंगानुपात 2022–24 के तीन वर्षों को मिलाकर निकाला गया है। NFHS-6 की सर्वेक्षण पद्धति और संदर्भ अवधियाँ अलग हैं।",
    "examTip": "Distinguish birth rate, death rate, infant mortality and total fertility rate."
  },
  "super-el-nino": {
    "source": {
      "url": "https://www.climate.gov/enso",
      "label": "NOAA Climate.gov — ENSO background",
      "kind": "portal"
    },
    "explanationEn": "El Niño is a warm phase of the El Niño–Southern Oscillation. “Super El Niño” is a descriptive expression rather than a universally fixed official category; verify forecasts from scientific agencies.",
    "explanationHi": "एल नीनो ENSO की गर्म अवस्था है। “सुपर एल नीनो” का कोई एक सर्वमान्य आधिकारिक वर्गीकरण नहीं है; पूर्वानुमान वैज्ञानिक संस्थाओं से देखें।",
    "examTip": "Separate observed sea-surface temperatures from seasonal predictions."
  },
  "tribunals-reforms-bill-2026": {
    "source": {
      "url": "https://sansad.in/ls/legislation/bills",
      "label": "Digital Sansad — Bill status search",
      "kind": "portal"
    },
    "explanationEn": "A Tribunals Reforms Bill describes proposed institutional changes. Do not treat a proposed National Tribunals Commission as functioning until the legislative and commencement stages are verified.",
    "explanationHi": "ट्रिब्यूनल सुधार विधेयक प्रस्तावित संस्थागत बदलाव दर्शाता है। किसी प्रस्तावित आयोग को कानून लागू होने से पहले कार्यरत न मानें।",
    "examTip": "Identify existing law, proposed changes and current Bill status."
  },
  "uae-exit-opec": {
    "source": {
      "url": "https://www.wam.ae/en/article/bzxzuh7-uae-announces-decision-exit-opec-opec%2B",
      "label": "Emirates News Agency — UAE withdrawal statement (28 April 2026)",
      "kind": "direct"
    },
    "explanationEn": "The UAE's official announcement dated 28 April 2026 stated that its withdrawal from OPEC and OPEC+ would take effect on 1 May 2026. Distinguish OPEC membership from the wider OPEC+ production arrangement.",
    "explanationHi": "UAE ने 28 अप्रैल 2026 को घोषणा की कि OPEC और OPEC+ से बाहर होना 1 मई से प्रभावी होगा। OPEC सदस्यता और OPEC+ व्यवस्था अलग हैं।",
    "examTip": "Memorize announcement date, effective date and the reason given by the UAE."
  },
  "unpaid-domestic-labour": {
    "source": {
      "url": "https://www.ilo.org/topics-and-sectors/care-economy",
      "label": "International Labour Organization — Care economy background",
      "kind": "portal"
    },
    "explanationEn": "Unpaid care and domestic work has economic value even where national accounts do not record a direct wage. Valuation estimates depend on the method and assumptions.",
    "explanationHi": "बिना वेतन वाले घरेलू और देखभाल कार्य का आर्थिक महत्व है। उसके मूल्यांकन के नतीजे प्रयुक्त पद्धति और मान्यताओं पर निर्भर करते हैं।",
    "examTip": "Separate time-use data, replacement-cost estimates and GDP accounting."
  },
  "vb-ram-g": {
    "source": {
      "url": "https://rural.gov.in/",
      "label": "Ministry of Rural Development — Rural employment policies",
      "kind": "portal"
    },
    "explanationEn": "For an employment-guarantee scheme, compare statutory entitlements, funding responsibility and implementation mechanisms with its predecessor. Scheme names alone do not establish legal continuity.",
    "explanationHi": "रोजगार गारंटी योजना में कानूनी अधिकार, वित्तपोषण और कार्यान्वयन को पुरानी व्यवस्था से तुलना करें। केवल नाम से कानूनी निरंतरता सिद्ध नहीं होती।",
    "examTip": "Check the official Act or notification before memorizing entitlements."
  }
}
