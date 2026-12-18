import type { TabKey } from "../app/mock-test/category-seo"

export type PracticeQuestion = {
  topic: string
  prompt: string
  options: [string, string, string, string]
  answer: number
  explanation: string
}

function q(topic: string, prompt: string, options: PracticeQuestion["options"], answer: number, explanation: string): PracticeQuestion {
  return { topic, prompt, options, answer, explanation }
}

// Independently written practice questions; not previous-year papers or official exam patterns.
export const guestPractice: Record<TabKey, { title: string; questions: PracticeQuestion[] }> = {
  haryana: {
    title: "Haryana CET foundation practice (Group C & D)",
    questions: [
      q("Haryana GK", "Which city serves as the capital of both Haryana and Punjab? / हरियाणा और पंजाब की साझा राजधानी कौन-सी है?", ["Panchkula", "Chandigarh", "Ambala", "Karnal"], 1, "Chandigarh is a Union Territory and the shared capital; it is not a district of Haryana. / चंडीगढ़ केंद्र शासित प्रदेश तथा दोनों राज्यों की राजधानी है।"),
      q("Geography", "Which river forms part of Haryana's eastern boundary? / हरियाणा की पूर्वी सीमा का एक भाग कौन-सी नदी बनाती है?", ["Narmada", "Godavari", "Yamuna", "Kaveri"], 2, "The Yamuna separates parts of Haryana from Uttar Pradesh. Remember the direction rather than only memorising the name. / यमुना हरियाणा और उत्तर प्रदेश के कुछ भागों को अलग करती है।"),
      q("Maths", "A bag marked ₹800 is sold at a 15% discount. What is the price? / ₹800 पर 15% छूट के बाद मूल्य?", ["₹680", "₹720", "₹120", "₹660"], 0, "Discount = 800 × 15/100 = ₹120. Subtract, giving ₹680. / अंकित मूल्य से ₹120 घटाएँ।"),
      q("Reasoning", "Complete the series: 3, 7, 15, 31, ? / श्रेणी पूरी करें।", ["47", "55", "62", "63"], 3, "Each term is twice the preceding term plus 1; 31 × 2 + 1 = 63. / हर बार दोगुना करके 1 जोड़ें।"),
      q("Hindi", "‘आकाश’ का पर्यायवाची शब्द चुनिए।", ["पवन", "गगन", "धरती", "जल"], 1, "गगन और आकाश समान अर्थ वाले शब्द हैं; पवन का अर्थ हवा है।"),
      q("English", "Choose the correct sentence.", ["She go to school.", "She going to school.", "She goes to school.", "She gone to school."], 2, "In the simple present, a third-person singular subject takes goes, not go."),
      q("Computer", "Which shortcut copies selected text in most Windows applications? / चयनित टेक्स्ट कॉपी करने का शॉर्टकट?", ["Ctrl+C", "Ctrl+V", "Ctrl+X", "Ctrl+Z"], 0, "Ctrl+C copies; Ctrl+V pastes, Ctrl+X cuts and Ctrl+Z undoes. / कॉपी के लिए Ctrl+C।"),
      q("Maths", "The ratio of boys to girls is 3:2 in a group of 40. How many girls? / 40 में लड़के:लड़कियाँ 3:2 हैं। लड़कियाँ कितनी?", ["8", "15", "24", "16"], 3, "Total parts = 5; each part = 40/5 = 8. Girls = 2 × 8 = 16. / दो भाग = 16।"),
      q("Reasoning", "Facing north, turn right, then left, then left. Which direction are you facing? / उत्तर से दाएँ, बाएँ, फिर बाएँ मुड़ें।", ["East", "West", "North", "South"], 1, "North → east → north → west. Draw arrows if you lose track. / उत्तर → पूर्व → उत्तर → पश्चिम।"),
      q("Science", "Which process allows green plants to make food using sunlight? / सूर्य के प्रकाश से पौधे भोजन कैसे बनाते हैं?", ["Respiration", "Condensation", "Photosynthesis", "Evaporation"], 2, "Photosynthesis uses light energy to convert carbon dioxide and water into sugars. / प्रकाश संश्लेषण में प्रकाश ऊर्जा से शर्करा बनती है।"),
    ],
  },
  uttarakhand: {
    title: "UKSSSC / UKPSC foundation practice",
    questions: [
      q("State GK", "Which city is the headquarters of Uttarakhand's Nainital district?", ["Haldwani", "Almora", "Nainital", "Rudrapur"], 2, "Nainital is the district headquarters. Haldwani is another major city within the district."),
      q("Geography", "At which confluence do the Bhagirathi and Alaknanda meet to form the Ganga?", ["Devprayag", "Karnaprayag", "Rudraprayag", "Vishnuprayag"], 0, "At Devprayag the two rivers join and the combined river is called the Ganga."),
      q("Hindi", "‘उन्नति’ का विलोम क्या है?", ["प्रगति", "विकास", "सफलता", "अवनति"], 3, "उन्नति का अर्थ आगे बढ़ना है, जबकि अवनति का अर्थ गिरावट है।"),
      q("Maths", "A walk covers 6 km in 90 minutes. What is the average speed?", ["3 km/h", "4 km/h", "6 km/h", "9 km/h"], 1, "90 minutes = 1.5 hours. Speed = 6/1.5 = 4 km/h."),
      q("Reasoning", "If every letter moves forward by one, how is HILL coded?", ["HIMM", "IILL", "IJMM", "JKLM"], 2, "H→I, I→J, L→M, L→M; hence IJMM."),
      q("Environment", "Which action best reduces soil erosion on a slope?", ["Maintain vegetation", "Remove all plants", "Increase bare soil", "Burn plant cover"], 0, "Roots bind soil and vegetation slows runoff, reducing the soil carried downhill."),
      q("Maths", "Two numbers are in the ratio 5:3 and sum to 64. Find the larger.", ["24", "32", "35", "40"], 3, "Eight parts equal 64, so each is 8. Five parts equal 40."),
      q("Hindi", "‘जल’ का समानार्थी शब्द कौन-सा है?", ["अग्नि", "नीर", "वायु", "मिट्टी"], 1, "नीर का अर्थ जल है। अग्नि, वायु और मिट्टी अलग पदार्थ हैं।"),
      q("Reasoning", "Which comes next: 2, 6, 12, 20, 30, ?", ["36", "40", "42", "44"], 2, "The differences are 4, 6, 8, 10; add 12 to get 42."),
      q("Science", "Why does water boil at a lower temperature at high altitude?", ["Lower atmospheric pressure", "Higher gravity", "Higher salinity", "Reduced sunlight"], 0, "Boiling occurs when vapour pressure equals surrounding pressure. Lower atmospheric pressure means a lower boiling point."),
    ],
  },
  ssc: {
    title: "SSC CGL / CHSL / MTS foundation practice",
    questions: [
      q("Percentage", "If a value rises from 250 to 300, what is the percentage increase?", ["16.7%", "20%", "25%", "50%"], 1, "Increase 50 divided by original 250 × 100 = 20%; do not divide by the new value."),
      q("English", "Choose the word closest in meaning to concise.", ["Vague", "Lengthy", "Brief", "Harsh"], 2, "Concise means expressing the essential information in few words."),
      q("Reasoning", "Complete the analogy: thermometer : temperature :: barometer : ?", ["Pressure", "Speed", "Distance", "Mass"], 0, "A thermometer measures temperature; a barometer measures atmospheric pressure."),
      q("Maths", "A can finish a job in 12 days, B in 6 days. Together?", ["3 days", "6 days", "9 days", "4 days"], 3, "Combined rate = 1/12 + 1/6 = 1/4 job per day; time 4 days."),
      q("English", "Complete: Neither of the two answers ___ correct.", ["are", "is", "were", "have"], 1, "In this formal construction neither is singular, so use is."),
      q("General science", "What is the SI unit of electric current?", ["Volt", "Ohm", "Ampere", "Watt"], 2, "Ampere measures current; volt measures potential difference."),
      q("Maths", "Find simple interest on ₹5,000 at 8% per annum for 2 years.", ["₹800", "₹400", "₹5,800", "₹80"], 0, "Simple interest = principal × rate × time / 100 = 800."),
      q("Reasoning", "If MONDAY is coded as NPOEBZ, what is FRIDAY?", ["FQHCZX", "GSHCZX", "GSJEAX", "GSJEBZ"], 3, "Each letter advances by one, wrapping Y to Z: F→G, R→S, I→J, D→E, A→B, Y→Z."),
      q("English", "Identify the correctly spelled word.", ["Occassion", "Occasion", "Ocasian", "Occaission"], 1, "Occasion has two c's and one s."),
      q("Maths", "Average of 8, 12, 17 and 23?", ["14", "16", "15", "18"], 2, "Sum = 60; divide by four to get 15."),
    ],
  },
  railway: {
    title: "RRB NTPC / Group D / ALP foundation practice",
    questions: [
      q("Speed", "A train travels 180 km in 3 hours. Average speed?", ["60 km/h", "45 km/h", "90 km/h", "54 km/h"], 0, "Average speed = total distance ÷ total time = 180/3 = 60 km/h."),
      q("Science", "Which material is generally an electrical insulator?", ["Copper", "Aluminium", "Iron", "Rubber"], 3, "Rubber has few mobile charge carriers, unlike these metals."),
      q("Maths", "Convert 72 km/h to metres per second.", ["18", "20", "25", "36"], 1, "Multiply by 5/18: 72 × 5/18 = 20 m/s."),
      q("Reasoning", "Find the odd one out.", ["Wheel", "Axle", "Seat", "Triangle"], 3, "The first three can be components of a vehicle; triangle is a geometric shape."),
      q("Science", "Which instrument measures electric current?", ["Thermometer", "Voltmeter", "Ammeter", "Barometer"], 2, "An ammeter measures current and is connected in series for a conventional circuit measurement."),
      q("Maths", "A 120 m train passes a stationary pole in 6 s. Speed?", ["20 m/s", "15 m/s", "24 m/s", "10 m/s"], 0, "Distance covered equals train length; speed = 120/6 = 20 m/s."),
      q("Reasoning", "Next term: 81, 27, 9, 3, ?", ["0", "1/3", "2", "1"], 3, "Divide each term by 3; next is 1."),
      q("Science", "What energy is stored in a stretched spring?", ["Chemical", "Elastic potential", "Nuclear", "Sound"], 1, "A deformed elastic spring stores potential energy, recoverable when it returns to its original shape."),
      q("Maths", "A ticket price of ₹240 increases by 10%. New price?", ["₹250", "₹216", "₹264", "₹288"], 2, "10% of 240 is 24; add 24 to get 264."),
      q("Data interpretation", "Three counters sell 45, 75, and 60 tickets. What fraction of sales is from the second counter?", ["5/12", "1/3", "1/4", "3/5"], 0, "Total 180; second counter = 75/180 = 5/12."),
    ],
  },
  bank: {
    title: "IBPS / SBI / RBI foundation practice",
    questions: [
      q("Maths", "Simple interest on ₹12,000 at 5% per year for 3 years?", ["₹600", "₹1,200", "₹1,800", "₹2,000"], 2, "12,000 × 5 × 3 /100 = ₹1,800."),
      q("Banking awareness", "What does KYC stand for in banking?", ["Keep Your Cash", "Know Your Customer", "Key Yearly Credit", "Know Your Currency"], 1, "KYC means Know Your Customer, the process of verifying a customer's identity."),
      q("Reasoning", "All pens are tools. Some tools are blue. Must some pens be blue?", ["No, not necessarily", "Yes, always", "All pens are blue", "No pen can be blue"], 0, "The two groups can overlap or be disjoint within tools. The statements do not force any blue pens."),
      q("English", "Choose the correct preposition: She is responsible ___ the report.", ["at", "on", "with", "for"], 3, "The conventional expression is responsible for something."),
      q("Data interpretation", "Deposits on Monday and Tuesday were ₹20,000 and ₹30,000. Tuesday exceeds Monday by what percent?", ["25%", "50%", "66.7%", "10%"], 1, "Increase = 10,000/20,000 × 100 = 50%."),
      q("Maths", "What is the compound amount on ₹10,000 at 10% annually for two years?", ["₹11,000", "₹12,000", "₹12,100", "₹13,000"], 2, "After year one ₹11,000; after year two ₹12,100. Interest earns interest."),
      q("Banking awareness", "What is the primary purpose of a bank statement?", ["Show account transactions", "Replace identity documents", "Guarantee a loan", "Set tax rates"], 0, "A statement records account transactions and balances for a specified period."),
      q("Reasoning", "Arrange in alphabetical order: Loan, Ledger, Limit, Lender. Which is second?", ["Loan", "Limit", "Ledger", "Lender"], 3, "Ledger, Lender, Limit, Loan. Compare letters from left to right."),
      q("English", "Choose the antonym of surplus.", ["Excess", "Deficit", "Abundance", "Reserve"], 1, "Surplus means more than needed; deficit means a shortfall."),
      q("Maths", "A person saves 25% of ₹36,000 monthly income. How much remains?", ["₹9,000", "₹18,000", "₹27,000", "₹30,000"], 2, "Savings = ₹9,000; remaining = 36,000 − 9,000 = ₹27,000."),
    ],
  },
}
