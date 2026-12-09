export const categorySeo = {
  haryana: {
    title: "Free Haryana CET Group C & Group D Mock Tests",
    description:
      "Select Haryana CET Group C, Group D or Police where listed. Check question count and time, start a test marked free, or create a free account for additional practice.",
    topics:
      "Haryana general knowledge, reasoning, mathematics, Hindi and English",
    focus:
      "For Haryana recruitment preparation, review state-specific general knowledge alongside the subjects in your exam notification.",
  },
  uttarakhand: {
    title: "Uttarakhand Post-wise Mock Tests",
    description:
      "Browse available practice tests by Uttarakhand recruitment post. Check question count, duration and access for your selected exam.",
    topics:
      "Uttarakhand general knowledge, Hindi, reasoning and general studies",
    focus:
      "For Uttarakhand recruitment preparation, pay attention to state history, geography and the syllabus of your chosen post.",
  },
  ssc: {
    title: "SSC Mock Tests – CGL, CHSL & MTS Preparation",
    description:
      "Explore available SSC mock tests and exam-wise practice sets for Staff Selection Commission recruitment preparation.",
    topics: "quantitative aptitude, reasoning, English and general awareness",
    focus:
      "For SSC preparation, use timed practice to identify slow question types and review errors before your next attempt.",
  },
  railway: {
    title: "RRB Railway Mock Tests – NTPC, Group D & ALP Preparation",
    description:
      "Browse available Railway Recruitment Board mock tests and timed practice sets for railway recruitment preparation.",
    topics: "mathematics, reasoning, general awareness and general science",
    focus:
      "For railway recruitment preparation, check the syllabus and selection stage for your specific post before choosing a practice set.",
  },
  bank: {
    title: "Banking Exam Mock Tests – IBPS, SBI & RBI Preparation",
    description:
      "Browse available banking mock tests and exam-wise practice sets for bank recruitment preparation on CET TEST.",
    topics: "quantitative aptitude, reasoning, English and banking awareness",
    focus:
      "For banking preparation, check sectional timing and the exam stage in the relevant recruitment notice before practicing.",
  },
} as const;
export type TabKey = keyof typeof categorySeo;
export const keys = Object.keys(categorySeo) as TabKey[];
export function categoryMatches(
  category: { slug: string; name: string },
  key: TabKey,
) {
  const label = `${category.slug} ${category.name}`.toLowerCase();
  return {
    haryana: /haryana|hssc|htet/,
    uttarakhand: /uttarakhand|uksssc|ukpsc|uttaranchal/,
    ssc: /\bssc\b/,
    railway: /railway|\brrb\b/,
    bank: /bank|\bibps\b|\bsbi\b|\brbi\b/,
  }[key].test(label);
}
export function categoryFaqs(key: TabKey) {
  const item = categorySeo[key];
  return [
    {
      question: `How can I practice ${item.title.split(" Mock Tests")[0]} on CET TEST?`,
      answer:
        "Choose an available exam from the filters above, review the question count and duration, and start the first free test. Additional tests require a free account.",
    },
    {
      question: "Which subjects should I prepare?",
      answer: `Common preparation areas include ${item.topics}. Check the official syllabus for your specific exam; available practice sets are listed above.`,
    },
    {
      question: "Are these official recruitment papers?",
      answer:
        "No. CET TEST is an independent practice platform. Use the relevant recruitment authority for official notices and exam patterns.",
    },
  ];
}
