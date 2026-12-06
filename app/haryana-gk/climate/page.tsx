"use client";

import FooterLinkNavbar from "@/components/footer-link-navbar";
import FooterLinkFooter from "@/components/footer-link-footer";
import BatchTwoRevision from "@/components/batch-two-revision";
import Link from "next/link";
import { useState } from "react";
import {
    ChevronRight,
    Languages,
    History,
    CloudRain,
    Sun,
    Snowflake,
    Wind,
    Droplets,
    Thermometer,
    ChevronDown,
    HelpCircle,
    Cloud,
    Umbrella,
    Mountain,
    ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ClimateOfHaryanaPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [language, setLanguage] = useState<"hindi" | "english">("hindi");

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const toggleLanguage = () => {
        setLanguage(prev => (prev === "hindi" ? "english" : "hindi"));
    };

    // FAQ data bilingual
    const faqs = [
        {
            questionHindi: "हरियाणा की जलवायु किस प्रकार की है?",
            questionEnglish: "What type of climate does Haryana have?",
            answerHindi: "हरियाणा की जलवायु उपोष्णकटिबंधीय शुष्क महाद्वीपीय जलवायु है। यह समुद्र से दूर स्थित होने के कारण महाद्वीपीय प्रकार की जलवायु वाला राज्य है।",
            answerEnglish: "Haryana has a sub-tropical dry continental climate. Due to its location far from the sea, it has a continental type of climate."
        },
        {
            questionHindi: "हरियाणा का सबसे गर्म जिला कौन सा है?",
            questionEnglish: "Which is the hottest district of Haryana?",
            answerHindi: "हिसार में गर्मियों में तीव्र गर्मी होती है; सबसे गर्म जिले के क्रम के लिए निर्धारित अवधि और समान मौसम माप चाहिए।",
            answerEnglish: "Hisar experiences severe summer heat; a hottest-district ranking requires a specified period and comparable meteorological observations."
        },
        {
            questionHindi: "हरियाणा का चेरापूंजी किसे कहा जाता है?",
            questionEnglish: "Which place is called Cherrapunji of Haryana?",
            answerHindi: "यमुनानगर के छछरौली शहर को अत्यधिक वर्षा के कारण हरियाणा का चेरापूंजी कहा जाता है।",
            answerEnglish: "Chhachhrauli town of Yamunanagar is called Cherrapunji of Haryana due to excessive rainfall."
        },
        {
            questionHindi: "हरियाणा में सबसे अधिक वर्षा कहाँ होती है?",
            questionEnglish: "Where does the highest rainfall occur in Haryana?",
            answerHindi: "हरियाणा के उत्तर-पूर्वी भाग में सबसे अधिक वर्षा होती है। जिला क्रम संदर्भ अवधि और आँकड़ों पर निर्भर है।",
            answerEnglish: "The North-Eastern part of Haryana receives the highest rainfall. The district ranking varies with the reference period and dataset."
        },
        {
            questionHindi: "हरियाणा में सबसे कम वर्षा कहाँ होती है?",
            questionEnglish: "Where does the lowest rainfall occur in Haryana?",
            answerHindi: "हरियाणा के दक्षिण-पश्चिमी भाग में सबसे कम वर्षा होती है। जिला क्रम संदर्भ अवधि और आँकड़ों पर निर्भर है।",
            answerEnglish: "The South-Western part of Haryana receives the lowest rainfall. The district ranking varies with the reference period and dataset."
        },
        {
            questionHindi: "हरियाणा में लू क्या है?",
            questionEnglish: "What is Loo in Haryana?",
            answerHindi: "लू एक गर्म, शुष्क और तेज़ हवा है जो गर्मियों में हरियाणा में चलती है। यह राज्य के दक्षिण और दक्षिण-पश्चिम में चलती है और फसलों को नुकसान पहुँचाती है तथा मनुष्यों में निर्जलीकरण का कारण बनती है।",
            answerEnglish: "Loo is a hot, dry and strong wind that blows in Haryana during summers. It blows in the South and South-West of the state and damages crops and causes dehydration in humans."
        },
        {
            questionHindi: "हरियाणा में कितने प्रतिशत वर्षा दक्षिण-पश्चिम मानसून से होती है?",
            questionEnglish: "What percentage of rainfall in Haryana comes from the South-West monsoon?",
            answerHindi: "हरियाणा में 80% वर्षा जुलाई से सितंबर के महीनों में बंगाल की खाड़ी से आने वाले दक्षिण-पश्चिम मानसून से होती है।",
            answerEnglish: "80% of the rainfall in Haryana occurs from the South-West monsoon coming from the Bay of Bengal in the months of July to September."
        },
        {
            questionHindi: "हरियाणा में शीतकालीन वर्षा को स्थानीय भाषा में क्या कहते हैं?",
            questionEnglish: "What is winter rainfall called in local language in Haryana?",
            answerHindi: "हरियाणा में शीतकालीन वर्षा को स्थानीय भाषा में 'मावठ' कहा जाता है। यह वर्षा रबी फसलों के लिए महत्वपूर्ण होती है।",
            answerEnglish: "Winter rainfall in Haryana is called 'Maavath' in the local language. This rainfall is significant for rabi crops."
        }
    ];

    // Main Climate Section
    const climateOverview = {
        titleHindi: "हरियाणा की जलवायु",
        titleEnglish: "Climate of Haryana",
        contentHindi: "किसी क्षेत्र की दीर्घकालिक मौसम स्थितियों को जलवायु कहते हैं। किसी भी राज्य की जलवायु समुद्र से दूरी, अक्षांशीय स्थिति, उत्तर-पश्चिमी विक्षोभ और दक्षिण-पश्चिम मानसून द्वारा निर्धारित होती है। भारत में उष्णकटिबंधीय मानसून प्रकार की जलवायु होती है। इसलिए, हरियाणा की जलवायु भी मानसूनी जलवायु के अंतर्गत आती है। हरियाणा राज्य समुद्र से दूर स्थित होने के कारण उपोष्णकटिबंधीय शुष्क महाद्वीपीय जलवायु वाला राज्य है। महाद्वीपीय प्रकार की जलवायु के कारण राज्य की जलवायु में अधिक भिन्नता होती है। इसलिए, वर्षा कम होती है और वार्षिक तापमान अधिक होता है। हरियाणा का उत्तरी क्षेत्र, जो हिमाचल प्रदेश की सीमा से लगता है, उप-आर्द्र जलवायु वाला है और राजस्थान की सीमा से लगने वाला दक्षिणी क्षेत्र शुष्क जलवायु वाला है। हरियाणा की जलवायु को राजस्थान के पूर्वी भाग की अर्ध-शुष्क जलवायु और गंगा के मैदानों की आर्द्र जलवायु के बीच की जलवायु भी कहा जा सकता है। हरियाणा की जलवायु में विविधता के कारण तापमान और वर्षा में काफी अंतर होता है। इसलिए, गर्मियों में वर्षा की कमी, उच्च तापमान और वाष्पीकरण तथा सर्दियों में कम तापमान होता है।",
        contentEnglish: "The long-term weather conditions of an area are called climate. The climate of any state is determined by the distance from the sea, the latitudinal position, the North-Western disturbance and the South-West monsoon. India has a tropical monsoon type of climate. Therefore, the climate of Haryana also falls under the monsoon climate. The state of Haryana has a sub-tropical dry continental climate due to its location far from the sea. Due to continental type of climate, there is more variation in the climate of the state. Hence, rainfall is less and annual temperature is high. The Northern region of Haryana, bordering Himachal Pradesh, has sub-humid climate and the Southern region bordering Rajasthan has dry climate. The climate of Haryana can also be called as the climate between the semi-arid climate of the Eastern part of Rajasthan and the humid climate of the Ganga Plains. Due to the diversity in the climate of Haryana, there is a considerable difference in temperature and rainfall. Hence, there is absence of rain, high temperature and evaporation in summer and low temperature in winter."
    };

    // Classification of Climate - Koppen
    const climateClassification = {
        titleHindi: "हरियाणा में जलवायु का वर्गीकरण",
        titleEnglish: "Classification of Climate in Haryana",
        contentHindi: "व्लादिमीर कोपेन के जलवायु वर्गीकरण के अनुसार, हरियाणा में मुख्य रूप से दो प्रकार की जलवायु पाई जाती है।\n\n(i) आर्द्र उपोष्णकटिबंधीय जलवायु (Caw) - इस प्रकार की जलवायु का विस्तार शिवालिक श्रेणी के दक्षिण में फैली 72 किमी चौड़ी पट्टी में पाया जाता है। इस क्षेत्र में औसत सर्दियों का तापमान 18°C से कम पाया जाता है और जनवरी का तापमान 3°C-4°C तक पहुँच जाता है। शिवालिक श्रेणी के उत्तरी भाग का तापमान रात में हिमांक बिंदु तक पहुँच जाता है। इस प्रकार, शिवालिक की जलवायु का राज्य की जलवायु पर प्रभाव पड़ता है।\n\n(ii) गर्म स्टेपी जलवायु (Bsh) - इस प्रकार की जलवायु राज्य के अधिकांश भागों में पाई जाती है। यह जलवायु क्षेत्र बंगाल की खाड़ी से आने वाले दक्षिण-पश्चिम मानसून से वर्षा प्राप्त करता है। इस जलवायु क्षेत्र में अधिक वर्षा नहीं होती है, जिसके कारण गर्मियों में राज्य का तापमान बहुत अधिक होता है और बहुत अधिक वाष्पीकरण होता है।",
        contentEnglish: "According to the climatic classification of Wladimir Koppen, Haryana has mainly two types of climate.\n\n(i) Humid Subtropical Climate (Caw) - The extension of this type of climate is found in a 72 km wide strip spread in the South of the Shivalik range. The average winter temperature in this region is found to be less than 18°C and the January temperature reaches 3°C-4°C. The temperature of Northern part of Shivalik range reaches to freezing point at night. Thus, the climate of Shivalik has an impact on the climate of the state.\n\n(ii) Hot Steppe Climate (Bsh) - This type of climate is found in most parts of the state. This climatic region receives rainfall from the South-West monsoon coming from the Bay of Bengal. This climatic region does not have excess rainfall, due to which the temperature of the state in summer is very high and there is a lot of evaporation."
    };

    // Climatic Features
    const climaticFeatures = {
        titleHindi: "हरियाणा की जलवायु संबंधी विशेषताएँ",
        titleEnglish: "Climatic Features of Haryana",
        contentHindi: "भारत में, 21 मार्च के बाद, सूर्य उत्तर की ओर खिसकता है और 21 जून को यह कर्क रेखा के पास होता है। हरियाणा कर्क रेखा के उत्तर में स्थित है, जिसके कारण उच्च तापमान के प्रभाव से निम्न दबाव का केंद्र उत्तर-पश्चिम भारत में बनता है। हरियाणा भी इससे प्रभावित होता है, क्योंकि यह उत्तर-पश्चिम भारत का एक हिस्सा है। 21 सितंबर के बाद, सूर्य के दक्षिण की ओर खिसकने के कारण तापमान गिरना शुरू हो जाता है, जो हरियाणा को भी प्रभावित करता है।\n\nउत्तर-पश्चिमी विक्षोभ और दक्षिण-पश्चिम मानसून का राज्य की महाद्वीपीय स्थिति पर सीधा प्रभाव पड़ता है। जुलाई से, जब 998 मिलीबार की समदाब रेखा हरियाणा के पश्चिमी भाग से गुजरती है, तो हवाओं की दिशा पश्चिम और दक्षिण-पश्चिम से उत्तर-पूर्व की ओर हो जाती है। जनवरी में, जब 1018 मिलीबार की समदाब रेखा राज्य के पूर्वी भाग को पार करती है, तो हवाओं की दिशा उत्तर और उत्तर-पश्चिम की ओर होती है। राज्य में दक्षिण से उत्तर तक ऐसी विविधतापूर्ण शुष्क, अर्ध-शुष्क, उप-आर्द्र उष्णकटिबंधीय जलवायु पाई जाती है।",
        contentEnglish: "In India, after 21st March, the Sun shifts Northwards and on 21st June it is near the Tropic of Cancer. Haryana lies North of the Tropic of Cancer, due to which the center of low pressure is made by the effect of high temperature, in North-West India. Haryana is also affected by this, as it is a part of North-West India. After 21st September, the temperature starts falling due to the Southward shift of the Sun, which also affects Haryana.\n\nNorth-West disturbance and South-West monsoon have a direct effect on the continental condition of the state. From July, when the isobars of 998 millibars passes through the Western part of Haryana, the direction of the winds turns from West and South-West to North-East. In January, when the isobar line of 1018 millibars crosses the Eastern part of the state, then the direction of winds is towards North and North-West. Such a diversified dry, semi-arid, sub-humid tropical climate is found from South to North in the state."
    };

    // Temperature Section
    const temperatureSection = {
        titleHindi: "हरियाणा में तापमान",
        titleEnglish: "Temperature in Haryana",
        contentHindi: "हरियाणा समुद्र से दूर स्थित है, इसलिए यहाँ गर्मियों और सर्दियों के तापमान में पर्याप्त अंतर होता है। मार्च से जून तक गर्मी बढ़ती है। मानसून के आगमन पर बादल और वर्षा दिन के तापमान को कम कर सकते हैं। दिसंबर और जनवरी में ठंड तथा शीतलहर संभव है। दक्षिण-पश्चिमी शुष्क मैदानों और उत्तर-पूर्वी शिवालिक क्षेत्र की स्थानीय परिस्थितियाँ अलग हैं। किसी जिले का अधिकतम या न्यूनतम तापमान बताते समय मौसम केंद्र, तिथि और अभिलेख का संदर्भ आवश्यक है।",
        contentEnglish: "Haryana has an inland climate with a marked seasonal temperature contrast. Heat increases from March towards June. Monsoon cloud and rain can reduce daytime temperatures. December and January can bring cold conditions and cold waves. Local conditions vary between the dry southwestern plains and the northeastern Shivalik region. District temperature records require a dated weather-station dataset."
    };

    // Three Major Seasons
    const summerSeason = {
        titleHindi: "1. ग्रीष्म ऋतु (Summer Season)",
        titleEnglish: "1. Summer Season",
        contentHindi: "अप्रैल से जून के दौरान गर्मी तीव्र होती है। मई और जून में लू तथा धूल भरी आँधी संभव है, विशेषकर शुष्क मैदानों में। लू गर्म और शुष्क हवा है, जो फसलों तथा मानव स्वास्थ्य को प्रभावित कर सकती है। मानसून की शुरुआत वर्ष और स्थान के अनुसार बदलती है।",
        contentEnglish: "April to June is typically hot. Hot, dry winds known as loo and dust storms can occur in May and June, particularly in the dry plains. They can affect crops and human health. Monsoon onset varies by year and location."
    };

    const winterSeason = {
        titleHindi: "2. शीत ऋतु (Winter Season)",
        titleEnglish: "2. Winter Season",
        contentHindi: "दिसंबर से फरवरी मुख्य शीतकालीन अवधि है; संक्रमणकालीन महीनों में स्थानीय परिस्थितियाँ बदलती हैं। पश्चिमी विक्षोभ से वर्षा हो सकती है, जो रबी फसलों के लिए उपयोगी है। शीतलहर और कोहरा भी संभव हैं।",
        contentEnglish: "December to February is the main winter period, with local variation during transitional months. Western disturbances can bring rain useful for rabi crops. Cold waves and fog are also possible."
    };

    const rainySeason = {
        titleHindi: "3. वर्षा ऋतु (Rainy Season)",
        titleEnglish: "3. Rainy Season",
        contentHindi: "दक्षिण-पश्चिम मानसून (जून से सितंबर) हरियाणा की वार्षिक वर्षा का बड़ा भाग लाता है। शिवालिक की तलहटी और उत्तर-पूर्वी भाग सामान्यतः दक्षिण-पश्चिम के शुष्क मैदानों से अधिक वर्षा प्राप्त करते हैं। पश्चिमी विक्षोभ शीतकालीन वर्षा भी ला सकते हैं, जिसे स्थानीय रूप से मावठ कहा जाता है। जिला-वार सर्वाधिक या न्यूनतम वर्षा का उत्तर संदर्भ अवधि, वर्षा केंद्र और आँकड़ों के अनुसार बदल सकता है।",
        contentEnglish: "The southwest monsoon (June to September) supplies much of Haryana's annual rainfall. The Shivalik foothills and northeastern region generally receive more rain than the dry southwestern plains. Western disturbances can also bring winter rain, locally known as maavath. The wettest or driest district depends on the reference period, observing stations and dataset."
    };

    // Distribution of Rainfall
    const easternDivision = {
        titleHindi: "1. पूर्वी प्रभाग (Eastern Division)",
        titleEnglish: "1. Eastern Division",
        contentHindi: "पूर्वी और उत्तर-पूर्वी हरियाणा में शिवालिक की तलहटी तथा जलोढ़ मैदान शामिल हैं। तलहटी क्षेत्रों में सामान्यतः दक्षिण-पश्चिमी हरियाणा से अधिक वर्षा होती है। यह जलवायु संबंधी क्षेत्रीय तुलना है, प्रशासनिक मंडल का वर्गीकरण नहीं।",
        contentEnglish: "Eastern and northeastern Haryana include the Shivalik foothills and alluvial plains. Foothill areas generally receive more rainfall than southwestern Haryana. This is a regional climate comparison, not an administrative division."
    };

    const westernDivision = {
        titleHindi: "2. पश्चिमी प्रभाग (Western Division)",
        titleEnglish: "2. Western Division",
        contentHindi: "पश्चिमी और दक्षिण-पश्चिमी हरियाणा के रेतीले मैदान अपेक्षाकृत शुष्क हैं। वर्षा मुख्यतः मानसून पर निर्भर है और वर्ष-दर-वर्ष बदलती है। किसी जिले को स्थायी रूप से सबसे शुष्क घोषित करने के लिए समान अवधि का जिला-वार आधिकारिक वर्षा डेटा चाहिए।",
        contentEnglish: "The sandy western and southwestern plains are relatively dry. Rainfall depends largely on the monsoon and varies between years. Identifying a permanently driest district requires comparable official district rainfall data for a defined period."
    };

    // Variability of Rainfall
    const rainfallVariability = {
        titleHindi: "वर्षा की परिवर्तनशीलता",
        titleEnglish: "Variability of Rainfall",
        contentHindi: "औसत से अधिक या औसत से कम वर्षा की मात्रा को 'वर्षा की परिवर्तनशीलता' कहा जाता है। इसे औसत वर्षा की दोनों दिशाओं में मापा जाता है। जिन क्षेत्रों में वर्षा की परिवर्तनशीलता कम होती है, वहाँ फसलों के लिए पर्याप्त पानी उपलब्ध होता है और जहाँ उच्च परिवर्तनशीलता होती है, वहाँ सिंचाई के साधनों के बिना कृषि गतिविधियाँ करना मुश्किल हो जाता है। हरियाणा में, वर्षा की परिवर्तनशीलता उत्तर-पश्चिम से दक्षिण-पूर्व की दिशा में बढ़ती हुई देखी जाती है। इस प्रभाव के कारण, राज्य का दक्षिणी क्षेत्र सूखे से प्रभावित होता है। जुलाई से सितंबर में 80% वर्षा के कारण राज्य में बार-बार बाढ़ आती है। इसलिए, राज्य में वर्षा की परिवर्तनशीलता के कारण बाढ़ और सूखा दोनों स्थितियाँ पाई जाती हैं।",
        contentEnglish: "The amount of rainfall exceeding the average or less than the average is called 'variability of rainfall'. It is measured in both directions of average rainfall. In areas where the variability of rainfall is less, sufficient water is available for crops and where there is high variability, it becomes difficult to do agricultural activities without means of irrigation. In Haryana, the variability of rainfall is seen increasing in the direction of North-West to South-East. Due to this effect, the Southern region of the state is affected by drought. The state receives frequent floods due to 80% rainfall in July to September. Therefore, due to the variability of rainfall in the state, both flood and drought conditions are found."
    };

    return (
        <div className="min-h-screen bg-background">
            <FooterLinkNavbar />
            <main id="main-content" lang={language === "hindi" ? "hi" : "en"}>

            {/* Hero Section */}
            <section className="pt-28 pb-16 md:pt-36 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background relative overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />

                <div className="max-w-5xl mx-auto text-center relative z-10">
                    {/* Language Toggle Button */}
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
                        >
                            <Languages className="w-4 h-4" />
                            {language === "hindi" ? "English" : "हिंदी"}
                        </button>
                    </div>

                    <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium backdrop-blur-sm">
                        <Cloud className="w-4 h-4" />
                        {language === "hindi" ? "जलवायु संरचना - हरियाणा सरकार" : "Climate Structure - Government of Haryana"}
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                        {language === "hindi" ? "हरियाणा की" : "Climate of"} <span className="text-primary">{language === "hindi" ? "जलवायु" : "Haryana"}</span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-8">
                        {language === "hindi"
                            ? "हरियाणा की जलवायु की संपूर्ण जानकारी - तापमान, वर्षा, ऋतुएँ, जलवायु वर्गीकरण और वर्षा वितरण"
                            : "Complete information about the climate of Haryana - temperature, rainfall, seasons, climate classification, and rainfall distribution"}
                    </p>

                    <div className="flex flex-wrap justify-center gap-6 mb-10">
                        <div className="flex items-center gap-2 text-sm bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border">
                            <Thermometer className="w-4 h-4 text-primary" />
                            <span>{language === "hindi" ? "उपोष्णकटिबंधीय शुष्क महाद्वीपीय" : "Sub-tropical Dry Continental"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border">
                            <Umbrella className="w-4 h-4 text-primary" />
                            <span>{language === "hindi" ? "औसत वर्षा: 40-60 सेमी" : "Avg Rainfall: 40-60 cm"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border">
                            <Sun className="w-4 h-4 text-primary" />
                            <span>{language === "hindi" ? "सबसे गर्म: हिसार (46°C)" : "Hottest: Hisar (46°C)"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border">
                            <Snowflake className="w-4 h-4 text-primary" />
                            <span>{language === "hindi" ? "सबसे ठंडा: शिवालिक (0°C से नीचे)" : "Coldest: Shivalik (Below 0°C)"}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Sections */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    {/* Climate Overview */}
                    <div className="bg-card rounded-2xl p-6 md:p-8 border shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/20">
                                <Cloud className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">{language === "hindi" ? climateOverview.titleHindi : climateOverview.titleEnglish}</h2>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? climateOverview.contentHindi : climateOverview.contentEnglish}</p>
                    </div>

                    {/* Climate Classification - Koppen */}
                    <div className="bg-card rounded-2xl p-6 md:p-8 border shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/20">
                                <Thermometer className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">{language === "hindi" ? climateClassification.titleHindi : climateClassification.titleEnglish}</h2>
                        </div>
                        <div className="text-muted-foreground leading-relaxed whitespace-pre-line">{language === "hindi" ? climateClassification.contentHindi : climateClassification.contentEnglish}</div>
                    </div>

                    {/* Climatic Features */}
                    <div className="bg-card rounded-2xl p-6 md:p-8 border shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/20">
                                <Wind className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">{language === "hindi" ? climaticFeatures.titleHindi : climaticFeatures.titleEnglish}</h2>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? climaticFeatures.contentHindi : climaticFeatures.contentEnglish}</p>
                    </div>

                    {/* Temperature Section */}
                    <div className="bg-card rounded-2xl p-6 md:p-8 border shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/20">
                                <Thermometer className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">{language === "hindi" ? temperatureSection.titleHindi : temperatureSection.titleEnglish}</h2>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? temperatureSection.contentHindi : temperatureSection.contentEnglish}</p>
                    </div>

                    {/* Three Major Seasons */}
                    <div className="bg-primary/5 rounded-2xl p-6 md:p-8 border-2 border-primary/20">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/30">
                                <CloudRain className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold text-primary">{language === "hindi" ? "हरियाणा के प्रमुख ऋतु" : "Major Seasons of Haryana"}</h2>
                        </div>
                        <div className="space-y-6">
                            {/* Summer Season */}
                            <div className="bg-card rounded-xl p-5 border">
                                <h3 className="text-xl font-semibold mb-3 text-orange-500 flex items-center gap-2">
                                    <Sun className="w-5 h-5" />
                                    {language === "hindi" ? summerSeason.titleHindi : summerSeason.titleEnglish}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? summerSeason.contentHindi : summerSeason.contentEnglish}</p>
                            </div>

                            {/* Winter Season */}
                            <div className="bg-card rounded-xl p-5 border">
                                <h3 className="text-xl font-semibold mb-3 text-blue-500 flex items-center gap-2">
                                    <Snowflake className="w-5 h-5" />
                                    {language === "hindi" ? winterSeason.titleHindi : winterSeason.titleEnglish}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? winterSeason.contentHindi : winterSeason.contentEnglish}</p>
                            </div>

                            {/* Rainy Season */}
                            <div className="bg-card rounded-xl p-5 border">
                                <h3 className="text-xl font-semibold mb-3 text-cyan-500 flex items-center gap-2">
                                    <Droplets className="w-5 h-5" />
                                    {language === "hindi" ? rainySeason.titleHindi : rainySeason.titleEnglish}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? rainySeason.contentHindi : rainySeason.contentEnglish}</p>
                            </div>
                        </div>
                    </div>

                    {/* Distribution of Rainfall */}
                    <div className="bg-card rounded-2xl p-6 md:p-8 border shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/20">
                                <Droplets className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">{language === "hindi" ? "हरियाणा में वर्षा का वितरण" : "Distribution of Rainfall in Haryana"}</h2>
                        </div>
                        <div className="space-y-6">
                            <div className="bg-muted/30 rounded-xl p-5">
                                <h3 className="text-lg font-semibold mb-2 text-green-600">{language === "hindi" ? easternDivision.titleHindi : easternDivision.titleEnglish}</h3>
                                <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? easternDivision.contentHindi : easternDivision.contentEnglish}</p>
                            </div>
                            <div className="bg-muted/30 rounded-xl p-5">
                                <h3 className="text-lg font-semibold mb-2 text-amber-600">{language === "hindi" ? westernDivision.titleHindi : westernDivision.titleEnglish}</h3>
                                <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? westernDivision.contentHindi : westernDivision.contentEnglish}</p>
                            </div>
                        </div>
                    </div>

                    {/* Variability of Rainfall */}
                    <div className="bg-card rounded-2xl p-6 md:p-8 border shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/20">
                                <CloudRain className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold">{language === "hindi" ? rainfallVariability.titleHindi : rainfallVariability.titleEnglish}</h2>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{language === "hindi" ? rainfallVariability.contentHindi : rainfallVariability.contentEnglish}</p>
                    </div>
                </div>
            </section>

            {/* Key Facts Section */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/20">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
                        {language === "hindi" ? "हरियाणा जलवायु: तथ्य सारांश" : "Haryana Climate: Key Facts"}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">35°C</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "ग्रीष्म ऋतु औसत तापमान" : "Summer Avg Temperature"}</p>
                        </div>
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">12-14°C</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "शीत ऋतु औसत तापमान" : "Winter Avg Temperature"}</p>
                        </div>
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">40-60 सेमी</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "औसत वार्षिक वर्षा" : "Average Annual Rainfall"}</p>
                        </div>
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">80%</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "दक्षिण-पश्चिम मानसून से वर्षा" : "Rainfall from SW Monsoon"}</p>
                        </div>
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">46°C</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "हिसार (ग्रीष्म तापमान का उदाहरण)" : "Hisar (summer temperature example)"}</p>
                        </div>
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">110 सेमी</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "शिवालिक क्षेत्र में वर्षा" : "Rainfall in Shivalik Region"}</p>
                        </div>
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">25-28 सेमी</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "दक्षिण-पश्चिमी भाग में वर्षा" : "Rainfall in SW Part"}</p>
                        </div>
                        <div className="bg-card rounded-xl p-5 border text-center">
                            <div className="text-3xl font-bold text-primary mb-2">छछरौली</div>
                            <p className="text-sm text-muted-foreground">{language === "hindi" ? "हरियाणा का चेरापूंजी" : "Cherrapunji of Haryana"}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/30">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4">
                            <HelpCircle className="w-4 h-4" />
                            {language === "hindi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            {language === "hindi" ? "हरियाणा की जलवायु के बारे में" : "Common"} <span className="text-primary">{language === "hindi" ? "सामान्य प्रश्न" : "Questions About Haryana Climate"}</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            {language === "hindi"
                                ? "हरियाणा की जलवायु, तापमान, वर्षा, ऋतुओं और जलवायु वर्गीकरण के बारे में अक्सर पूछे जाने वाले प्रश्नों के उत्तर खोजें"
                                : "Find answers to the most commonly asked questions about Haryana's climate, temperature, rainfall, seasons, and climate classification"}
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="rounded-xl border bg-card overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
                            >
                                <button
                                    type="button"
                                    aria-expanded={openFaq === index}
                                    aria-controls={`faq-answer-${index}`}
                                    onClick={() => toggleFaq(index)}
                                    className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-muted/30 transition-colors"
                                >
                                    <span className="font-semibold text-base md:text-lg pr-4">{language === "hindi" ? faq.questionHindi : faq.questionEnglish}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-primary transition-transform duration-300 flex-shrink-0 ${openFaq === index ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>
                                <div
                                    id={`faq-answer-${index}`} hidden={openFaq !== index} className="overflow-hidden"
                                >
                                    <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0 border-t">
                                        <p className="text-muted-foreground leading-relaxed pt-4">
                                            {language === "hindi" ? faq.answerHindi : faq.answerEnglish}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 text-center">
                        <p className="text-muted-foreground mb-4">
                            {language === "hindi" ? "अपने हरियाणा जलवायु के ज्ञान का परीक्षण करना चाहते हैं?" : "Want to test your knowledge about Climate of Haryana?"}
                        </p>
                        <Link href="/signup">
                            <Button className="gap-2 cursor-pointer">
                                {language === "hindi" ? "हरियाणा जलवायु क्विज़ लें" : "Take Haryana Climate Quiz"} <ChevronRight className="w-4 h-4" />
                            </Button>
                        </Link>
                    </div>
                    <div className="mt-12 pt-8 border-t flex justify-between items-center max-w-6xl mx-auto">
                        <Link href="/haryana-gk/geographical-structure" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Haryana Geographical Structure
                        </Link>
                        <Link href="/haryana-gk/soil-resources" className="text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                            Next Chapter: Soil Resources of Haryana
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* SEO Footer */}
            <section className="py-12 px-4 bg-muted/30 border-t">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-xl font-semibold mb-3">{language === "hindi" ? "हरियाणा की जलवायु - संपूर्ण संदर्भ" : "Climate of Haryana - Complete Reference"}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                        {language === "hindi"
                            ? "यह पृष्ठ हरियाणा की जलवायु के बारे में व्यापक जानकारी प्रदान करता है जिसमें तापमान, वर्षा, ऋतुएँ, जलवायु वर्गीकरण, वर्षा वितरण और वर्षा की परिवर्तनशीलता शामिल है। हरियाणा CET, HSSC परीक्षाओं और अन्य प्रतियोगी परीक्षाओं की तैयारी करने वाले छात्रों के लिए एक संपूर्ण संदर्भ।"
                            : "This page provides comprehensive information about the climate of Haryana including temperature, rainfall, seasons, climate classification, rainfall distribution, and variability of rainfall. A complete reference for students preparing for Haryana CET, HSSC exams, and other competitive exams that include Haryana GK and Climate."}
                    </p>
                    <p className="text-xs text-muted-foreground mt-4">
                        © 2026 CET TEST | {language === "hindi" ? "जानकारी हरियाणा सरकार के आधिकारिक प्रकाशनों और जलवायु अभिलेखों से स्रोतित" : "Information sourced from official Government of Haryana publications and climate records"}
                    </p>
                </div>
            </section>

            <BatchTwoRevision slug="climate" />
            </main>
            <FooterLinkFooter />
        </div>
    );
}