-- Reviewed explanation-only patch, apply once. No score changes.
BEGIN;
DO $patch$
DECLARE changed integer;
BEGIN
WITH patch(id,old_explanation,answer,question_text,new_explanation) AS (VALUES
('9f075da7-f723-4d04-978b-7e45a5199c32'::uuid,NULL::text,'c','रजिस्टरों में संचित डाटा पर निष्पादित ऑपरेशन को क्या कहते हैं? / What are the operations performed on data stored in registers called?','रजिस्टर में रखे बिट या शब्द पर किए जाने वाले छोटे, मूलभूत ऑपरेशन (जैसे shift, clear और transfer) micro-operations कहलाते हैं।'),
('e4379417-37bc-428d-a202-ec0b85084577'::uuid,NULL::text,'d','निम्न में से कौन-सा ‘C’ लैंग्वेज में लिखा हुआ पहला ऑपरेटिंग सिस्टम था?','UNIX का आरंभ असेंबली में हुआ और बाद में इसे C में फिर से लिखा गया, जिससे ऑपरेटिंग सिस्टम को विभिन्न हार्डवेयर पर पोर्ट करना आसान हुआ।'),
('f50131cd-a51c-4290-8bc1-4a4ec90cae30'::uuid,NULL::text,'a','निम्नलिखित में से कौन-सा विकल्प अलग है?','C++ एक प्रोग्रामिंग भाषा है; Windows 98, Linux और Windows 11 ऑपरेटिंग सिस्टम हैं।'),
('36efbbe9-f1a0-49bf-a242-1e8445e6c67f'::uuid,NULL::text,'b','यंत्रों का निम्नलिखित सूची में से नेटवर्क लेयर के लिए कौन-सा यन्त्र प्रयुक्त होता है?','राउटर नेटवर्क लेयर (OSI Layer 3) पर IP पते के आधार पर पैकेट को अलग-अलग नेटवर्क के बीच भेजता है। सामान्य रिपीटर Layer 1 और सामान्य स्विच Layer 2 पर काम करते हैं।'),
('eb14a1f5-0acd-44ab-bd7a-49d156d2b6e8'::uuid,NULL::text,'b','Data lines are collectively known as a डेटा लाइनों को समग्र रूप से __________ कहा जाता है।','डेटा बस कई डेटा लाइनों का समूह है। यह प्रोसेसर, मेमोरी और I/O के बीच वास्तविक डेटा ले जाती है; एड्रेस बस स्थान चुनती है।'),
('551abafd-1c15-44d8-a288-321281e10a18'::uuid,NULL::text,'a','__________ is the electronic version of an output, which usually resides in computer memory. __________ एक निर्गत का इलेक्ट्रॉनिक संस्करण है जो सामान्यतः कंप्यूटर मेमोरी में रहता है।','Soft copy किसी दस्तावेज या आउटपुट का डिजिटल रूप है जिसे स्क्रीन पर देखा या फाइल में रखा जा सकता है। कागज पर मुद्रित आउटपुट hard copy है।'),
('d3ead344-04f0-466c-b073-a3c08112e380'::uuid,NULL::text,'a','To create new e-mail __________ is used. नई ई-मेल बनाने के लिए __________ विकल्प का प्रयोग किया जाता है।','Compose mail नया संदेश लिखने का विकल्प है। Reply मौजूदा संदेश का उत्तर और Forward उसी संदेश को अन्य प्राप्तकर्ता को भेजने के लिए होता है।'),
('b83e0c40-b3dc-4578-b2c2-8c023b5b5472'::uuid,NULL::text,'b','ALU stands for- ए.एल.यू.का मतलब है-','ALU का सही विस्तार Arithmetic Logic Unit है। यह CPU में जोड़, घटाव और AND/OR जैसे तार्किक ऑपरेशन करता है।'),
('8c72ecd9-82a0-4878-a259-086b28161abb'::uuid,NULL::text,'c','ARPANET stands for ए.आर.पी.ए.एन.ई.टी. का मतलब है','ARPANET का अर्थ Advanced Research Projects Agency Network है। यह पैकेट स्विचिंग पर आधारित एक प्रारंभिक नेटवर्क था और इंटरनेट के विकास में महत्वपूर्ण रहा।'),
('201ad092-64e0-4302-abfc-1c540e3ceb05'::uuid,NULL::text,'c','Secondary memory is also called as सेकेंडरी मेमोरी __________ भी कहलाती है।','Secondary या external memory में HDD, SSD आदि आते हैं। यह डेटा को दीर्घकाल तक संग्रहीत करती है, जबकि main memory CPU के वर्तमान कार्य में उपयोग होती है।'),
('f1386d25-de42-4c79-b036-81c394ed6753'::uuid,NULL::text,'d','__________ allows user to send a file with e-mail. __________ प्रयोक्ता को ई-मेल के साथ एक फाइल को भेजने देता है।','Attachment ईमेल के साथ भेजी जाने वाली फाइल है, जैसे PDF या चित्र। Draft अभी तक न भेजा गया संदेश है।'),
('869cfd38-3ea6-474a-b85b-b5ee414ac960'::uuid,NULL::text,'c','__________ controller is the interface that enables the computer to read and write information to the hard drive. __________ नियंत्रक वह अंतराल है जो कंप्यूटर को हार्ड ड्राइव पर लिखने और पढ़ने में सक्षम करता है।','Hard disk controller कंप्यूटर और हार्ड ड्राइव के बीच डेटा पढ़ने तथा लिखने के आदेशों का प्रबंधन करता है।'),
('63de2dab-45ce-4624-bed2-ae410d8cf725'::uuid,NULL::text,'c','PCMCIA stands for पी.सी.एम.सी.आई. ए. का मतलब है','PCMCIA का पूरा नाम Personal Computer Memory Card International Association है। इस संगठन ने पोर्टेबल कंप्यूटरों के विस्तार कार्ड से जुड़े मानक विकसित किए।'),
('bd7c5011-8cf2-4798-b2a9-b57339caa5f3'::uuid,NULL::text,'b','__________ is a special software that enables users to read/view web pages and jump from one web page to another. __________ एक विशेष सॉफ्टवेयर है जो प्रयोक्ता को वेब पृष्ठों को पढ़ने/देखने देता है और एक वेब पृष्ठ से दूसरे पर जाने देता है।','Web browser (जैसे Chrome या Firefox) वेब सर्वर से प्राप्त पृष्ठों को प्रदर्शित करता है तथा हाइपरलिंक से दूसरे पृष्ठ पर जाने देता है।'),
('bb25eb6e-1831-4d0b-88fd-f796c3e542ba'::uuid,NULL::text,'a','Which of the following is not an expansion card? निम्नलिखित में से कौन-सा एक एक्सपेंशन कार्ड नहीं है?','CMOS (Complementary Metal-Oxide Semiconductor) एक सर्किट निर्माण तकनीक है, विस्तार कार्ड नहीं। वीडियो, मॉडेम और PC कार्ड हार्डवेयर विस्तार के उदाहरण हैं।'),
('cfed420b-9e2b-43cc-8b4d-cd0681abb5b1'::uuid,NULL::text,'c','MICR stands for एम.आई.सी.आर. का मतलब है','MICR का सही विस्तार Magnetic Ink Character Recognition है। इसमें चुंबकीय स्याही से छपे अक्षर/अंक मशीन से पढ़े जाते हैं, जैसे बैंक चेक पर।'),
('7e41c8f5-72d5-4731-882b-31298b67fd50'::uuid,NULL::text,'a','__________ is the ratio of the width of the display screen to the height. __________ डिस्प्ले स्क्रीन की चौड़ाई का ऊँचाई से अनुपात है।','Aspect ratio किसी स्क्रीन की चौड़ाई और ऊंचाई का अनुपात है, जैसे 16:9। Resolution पिक्सलों की संख्या बताता है।'),
('f848d8b5-9f54-497d-85ae-95ef45b24ae7'::uuid,NULL::text,'d','__________ is a machine readable code in the form of a pattern of parallel vertical lines of varying widths. __________ परिवर्तनीय चौड़ाई की समांतर ऊर्ध्वाधर रेखाओं के पैटर्न के रूप में एक मशीन द्वारा पाठ्य कूट है।','बारकोड में अलग-अलग चौड़ाई की समानांतर धारियों के माध्यम से जानकारी कूटबद्ध होती है, जिसे स्कैनर पढ़ सकता है।'),
('245c181e-763d-46b0-9171-1f35c501908a'::uuid,NULL::text,'a','Following are the types of modem : निम्नलिखित में से मॉडेम के प्रकार हैं। 1. Internal modem/आंतरिक मॉडेम 2. External modem/बाह्य मॉडेम','आंतरिक मॉडेम कंप्यूटर के भीतर लगा होता है; बाहरी मॉडेम अलग उपकरण के रूप में जुड़ता है। दोनों मॉडेम के प्रकार हैं।'),
('ead8bd0c-991f-41f3-8f91-c6387cdcf2c5'::uuid,NULL::text,'a','__________ is a set of rules that enables a user to transfer files from one system to another. __________ नियमों का एक समुच्चय है जो एक प्रयोक्ता को एक सिस्टम से दूसरे में फाइलें स्थानांतरित करने में सक्षम करता है।','FTP का अर्थ File Transfer Protocol है। यह नेटवर्क पर क्लाइंट और सर्वर के बीच फाइलों के स्थानांतरण के लिए निर्धारित नियमों का समूह है।')
)
UPDATE public.questions q SET explanation=p.new_explanation FROM patch p WHERE q.id=p.id AND q.explanation IS NOT DISTINCT FROM p.old_explanation AND q.correct_answer=p.answer AND q.question_text=p.question_text;
GET DIAGNOSTICS changed = ROW_COUNT;
IF changed <> 20 THEN RAISE EXCEPTION 'Unexpected number of rows: %', changed; END IF;
END $patch$;
COMMIT;
-- Rollback: execute separately if necessary
-- BEGIN;
-- WITH patch(id,old_explanation,new_explanation) AS (VALUES
-- ('9f075da7-f723-4d04-978b-7e45a5199c32'::uuid,NULL::text,'रजिस्टर में रखे बिट या शब्द पर किए जाने वाले छोटे, मूलभूत ऑपरेशन (जैसे shift, clear और transfer) micro-operations कहलाते हैं।'),
-- ('e4379417-37bc-428d-a202-ec0b85084577'::uuid,NULL::text,'UNIX का आरंभ असेंबली में हुआ और बाद में इसे C में फिर से लिखा गया, जिससे ऑपरेटिंग सिस्टम को विभिन्न हार्डवेयर पर पोर्ट करना आसान हुआ।'),
-- ('f50131cd-a51c-4290-8bc1-4a4ec90cae30'::uuid,NULL::text,'C++ एक प्रोग्रामिंग भाषा है; Windows 98, Linux और Windows 11 ऑपरेटिंग सिस्टम हैं।'),
-- ('36efbbe9-f1a0-49bf-a242-1e8445e6c67f'::uuid,NULL::text,'राउटर नेटवर्क लेयर (OSI Layer 3) पर IP पते के आधार पर पैकेट को अलग-अलग नेटवर्क के बीच भेजता है। सामान्य रिपीटर Layer 1 और सामान्य स्विच Layer 2 पर काम करते हैं।'),
-- ('eb14a1f5-0acd-44ab-bd7a-49d156d2b6e8'::uuid,NULL::text,'डेटा बस कई डेटा लाइनों का समूह है। यह प्रोसेसर, मेमोरी और I/O के बीच वास्तविक डेटा ले जाती है; एड्रेस बस स्थान चुनती है।'),
-- ('551abafd-1c15-44d8-a288-321281e10a18'::uuid,NULL::text,'Soft copy किसी दस्तावेज या आउटपुट का डिजिटल रूप है जिसे स्क्रीन पर देखा या फाइल में रखा जा सकता है। कागज पर मुद्रित आउटपुट hard copy है।'),
-- ('d3ead344-04f0-466c-b073-a3c08112e380'::uuid,NULL::text,'Compose mail नया संदेश लिखने का विकल्प है। Reply मौजूदा संदेश का उत्तर और Forward उसी संदेश को अन्य प्राप्तकर्ता को भेजने के लिए होता है।'),
-- ('b83e0c40-b3dc-4578-b2c2-8c023b5b5472'::uuid,NULL::text,'ALU का सही विस्तार Arithmetic Logic Unit है। यह CPU में जोड़, घटाव और AND/OR जैसे तार्किक ऑपरेशन करता है।'),
-- ('8c72ecd9-82a0-4878-a259-086b28161abb'::uuid,NULL::text,'ARPANET का अर्थ Advanced Research Projects Agency Network है। यह पैकेट स्विचिंग पर आधारित एक प्रारंभिक नेटवर्क था और इंटरनेट के विकास में महत्वपूर्ण रहा।'),
-- ('201ad092-64e0-4302-abfc-1c540e3ceb05'::uuid,NULL::text,'Secondary या external memory में HDD, SSD आदि आते हैं। यह डेटा को दीर्घकाल तक संग्रहीत करती है, जबकि main memory CPU के वर्तमान कार्य में उपयोग होती है।'),
-- ('f1386d25-de42-4c79-b036-81c394ed6753'::uuid,NULL::text,'Attachment ईमेल के साथ भेजी जाने वाली फाइल है, जैसे PDF या चित्र। Draft अभी तक न भेजा गया संदेश है।'),
-- ('869cfd38-3ea6-474a-b85b-b5ee414ac960'::uuid,NULL::text,'Hard disk controller कंप्यूटर और हार्ड ड्राइव के बीच डेटा पढ़ने तथा लिखने के आदेशों का प्रबंधन करता है।'),
-- ('63de2dab-45ce-4624-bed2-ae410d8cf725'::uuid,NULL::text,'PCMCIA का पूरा नाम Personal Computer Memory Card International Association है। इस संगठन ने पोर्टेबल कंप्यूटरों के विस्तार कार्ड से जुड़े मानक विकसित किए।'),
-- ('bd7c5011-8cf2-4798-b2a9-b57339caa5f3'::uuid,NULL::text,'Web browser (जैसे Chrome या Firefox) वेब सर्वर से प्राप्त पृष्ठों को प्रदर्शित करता है तथा हाइपरलिंक से दूसरे पृष्ठ पर जाने देता है।'),
-- ('bb25eb6e-1831-4d0b-88fd-f796c3e542ba'::uuid,NULL::text,'CMOS (Complementary Metal-Oxide Semiconductor) एक सर्किट निर्माण तकनीक है, विस्तार कार्ड नहीं। वीडियो, मॉडेम और PC कार्ड हार्डवेयर विस्तार के उदाहरण हैं।'),
-- ('cfed420b-9e2b-43cc-8b4d-cd0681abb5b1'::uuid,NULL::text,'MICR का सही विस्तार Magnetic Ink Character Recognition है। इसमें चुंबकीय स्याही से छपे अक्षर/अंक मशीन से पढ़े जाते हैं, जैसे बैंक चेक पर।'),
-- ('7e41c8f5-72d5-4731-882b-31298b67fd50'::uuid,NULL::text,'Aspect ratio किसी स्क्रीन की चौड़ाई और ऊंचाई का अनुपात है, जैसे 16:9। Resolution पिक्सलों की संख्या बताता है।'),
-- ('f848d8b5-9f54-497d-85ae-95ef45b24ae7'::uuid,NULL::text,'बारकोड में अलग-अलग चौड़ाई की समानांतर धारियों के माध्यम से जानकारी कूटबद्ध होती है, जिसे स्कैनर पढ़ सकता है।'),
-- ('245c181e-763d-46b0-9171-1f35c501908a'::uuid,NULL::text,'आंतरिक मॉडेम कंप्यूटर के भीतर लगा होता है; बाहरी मॉडेम अलग उपकरण के रूप में जुड़ता है। दोनों मॉडेम के प्रकार हैं।'),
-- ('ead8bd0c-991f-41f3-8f91-c6387cdcf2c5'::uuid,NULL::text,'FTP का अर्थ File Transfer Protocol है। यह नेटवर्क पर क्लाइंट और सर्वर के बीच फाइलों के स्थानांतरण के लिए निर्धारित नियमों का समूह है।')
-- )
-- UPDATE public.questions q SET explanation=p.old_explanation FROM patch p WHERE q.id=p.id AND q.explanation=p.new_explanation;
-- COMMIT;