import Link from "next/link"
import type { TabKey } from "@/app/mock-test/category-seo"

/** Public, original worked examples. They do not claim to be official PYQs. */
const examples = [
  {
    topic: "Quantitative aptitude · Percentage",
    question: "A student answered 72 out of 90 questions correctly. What percentage of answers were correct?",
    answer: "80%",
    steps: ["Divide correct answers by all attempted questions: 72 ÷ 90 = 0.8.", "Multiply by 100 to express the result as a percentage: 0.8 × 100 = 80%."],
    reminder: "Accuracy is correct answers ÷ attempted answers. It is different from the percentage of all questions on the paper that you attempted.",
  },
  {
    topic: "Reasoning · Number series",
    question: "Find the next number in the series: 3, 8, 15, 24, 35, __.",
    answer: "48",
    steps: ["Find successive differences: 5, 7, 9, 11.", "The differences increase by 2 each time, so the next difference is 13.", "Add 13 to the last number: 35 + 13 = 48."],
    reminder: "A number-series rule should explain every given term, not just the final pair.",
  },
  {
    topic: "Mathematics · Time and work",
    question: "If a worker finishes a job in 12 days at a steady rate, what fraction of the job is completed in 3 days?",
    answer: "1/4 of the job",
    steps: ["One day's work is 1/12 of the whole job.", "Three days of work is 3 × 1/12 = 3/12.", "Reduce 3/12 to 1/4."],
    reminder: "The solution assumes the worker maintains the same rate each day.",
  },
  {
    topic: "General science · Everyday chemistry",
    question: "What happens to blue litmus paper when it is dipped in an acidic solution?",
    answer: "It turns red",
    steps: ["Litmus is an acid–base indicator.", "Acidic solutions turn blue litmus red; basic solutions turn red litmus blue."],
    reminder: "This tests an indicator's response, not the exact pH or strength of a particular acid.",
  },
]

type Example = (typeof examples)[number]
const categoryExamples: Record<TabKey, Example[]> = {
  haryana: [
    { topic: "Mathematics · Ratio", question: "A library has Hindi and English books in the ratio 7:5. There are 180 books in total. How many are Hindi books?", answer: "105 books", steps: ["Add the parts: 7 + 5 = 12.", "One part is 180 ÷ 12 = 15 books.", "Hindi books account for seven parts: 7 × 15 = 105."], reminder: "Divide by the total number of parts, not by 5 or 7 alone." },
    { topic: "Hindi · विलोम शब्द", question: "‘उन्नति’ का विलोम शब्द क्या है?", answer: "अवनति", steps: ["उन्नति का अर्थ है प्रगति या विकास।", "इसके विपरीत अवनति का अर्थ है पतन या गिरावट।"], reminder: "समानार्थी शब्द और विलोम शब्द में अंतर समझें।" },
  ],
  uttarakhand: [
    { topic: "Hindi · संधि", question: "‘विद्यालय’ का संधि-विच्छेद क्या है?", answer: "विद्या + आलय", steps: ["पहला पद विद्या है जिसका अंत आ स्वर से होता है।", "दूसरा पद आलय है जिसका आरंभ आ स्वर से होता है।", "आ + आ = आ; यह दीर्घ स्वर संधि है।"], reminder: "संधि-विच्छेद में दोनों मूल शब्दों को पहचानें।" },
    { topic: "Geography · Map reading", question: "A map has a scale of 1:50,000. Two landmarks are 4 cm apart on the map. What is their straight-line distance on the ground?", answer: "2 km", steps: ["One centimetre represents 50,000 cm = 500 m on the ground.", "Four centimetres represent 4 × 500 = 2,000 m.", "Convert metres to kilometres: 2,000 ÷ 1,000 = 2 km."], reminder: "Map distance is not necessarily the road or hiking distance." },
  ],
  ssc: [
    { topic: "English · Subject–verb agreement", question: "Choose the correct verb: The list of candidates (is / are) on the desk.", answer: "is", steps: ["Identify the subject: the list.", "The phrase ‘of candidates’ modifies the singular subject.", "Use the singular verb ‘is’."], reminder: "Do not match the verb to the nearest noun when it is part of a modifying phrase." },
    { topic: "Quantitative aptitude · Successive discounts", question: "An item marked ₹800 receives a 20% discount and then a further 10% discount on the reduced price. What is the final price?", answer: "₹576", steps: ["After the first discount: 800 × 0.80 = ₹640.", "After the second discount: 640 × 0.90 = ₹576.", "The effective discount is (800 − 576) ÷ 800 × 100 = 28%."], reminder: "Successive percentages have different bases; 20% + 10% is not the effective discount." },
  ],
  railway: [
    { topic: "Mathematics · Speed and distance", question: "A train travels 900 metres in 45 seconds at a constant speed. What is its speed in kilometres per hour?", answer: "72 km/h", steps: ["Speed = distance ÷ time = 900 ÷ 45 = 20 m/s.", "Convert m/s to km/h by multiplying by 3.6.", "20 × 3.6 = 72 km/h."], reminder: "Check the units before applying the speed formula." },
    { topic: "General science · Electric circuits", question: "A 6 V ideal battery is connected across a 3 Ω resistor. What current flows through it?", answer: "2 A", steps: ["Ohm’s law states V = IR.", "Rearrange to I = V ÷ R.", "Substitute: 6 ÷ 3 = 2 amperes."], reminder: "Voltage is measured in volts; current is measured in amperes." },
  ],
  bank: [
    { topic: "Data interpretation · Growth", question: "A branch handled 240 applications in May and 300 in June. What was the percentage increase?", answer: "25%", steps: ["Increase = 300 − 240 = 60.", "Use the earlier month as the base: 60 ÷ 240 = 0.25.", "Multiply by 100 to obtain 25%."], reminder: "Percentage change uses the original value, not the new value." },
    { topic: "Reasoning · Ordering", question: "A, B, C and D are in a queue. A is before C, D is after C, and B is before A. Who is third?", answer: "C", steps: ["B must be before A: B → A.", "A is before C: B → A → C.", "D follows C: B → A → C → D."], reminder: "Write a single consistent order before selecting the answer." },
  ],
}
const resources: Record<TabKey, { advice: string; href: string; label: string }> = {
  haryana: { advice: "Review the applicable Group C, Group D or post-specific notice before choosing state-GK and aptitude topics.", href: "/haryana-exam-syllabus", label: "Haryana syllabus guides" },
  uttarakhand: { advice: "Keep Uttarakhand state knowledge separate from national general studies; match topics to the advertised post.", href: "/uksssc-exam-syllabus", label: "UKSSSC syllabus guides" },
  ssc: { advice: "Separate calculation errors from English grammar errors in your revision notebook, and confirm the applicable tier first.", href: "/exams/ssc", label: "SSC preparation guides" },
  railway: { advice: "Practise unit conversions and basic science where the selected recruitment syllabus includes them; check the selection stage.", href: "/exams/railway", label: "Railway preparation guides" },
  bank: { advice: "Time data interpretation and reasoning sets separately; check whether your selected exam has sectional timing.", href: "/study-materials-hub", label: "Study resource library" },
}

export default function MockTestLearningGuide({ category }: { category?: TabKey }) {
  const selectedExamples = category ? categoryExamples[category] : examples
  const resource = category ? resources[category] : undefined
  return (
    <section aria-labelledby="practice-guide-heading" className="border-t border-border bg-background px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Learn before you practise</p>
        <h2 id="practice-guide-heading" className="mt-2 text-2xl font-bold sm:text-3xl">Worked practice questions with explanations</h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
          A mock test is most useful when you understand why an answer is correct. These original teaching examples show the reasoning, intermediate steps and common mistakes to watch for. They are illustrative practice questions, not verified previous-year examination questions.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {selectedExamples.map((example, index) => (
            <article key={example.topic} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">Example {index + 1} · {example.topic}</p>
              <h3 className="mt-3 text-lg font-semibold leading-7">{example.question}</h3>
              <p className="mt-4 rounded-lg bg-primary/5 px-4 py-3 text-sm"><span className="font-bold">Correct answer:</span> {example.answer}</p>
              <h4 className="mt-5 font-semibold">Step-by-step solution</h4>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">{example.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <p className="mt-4 border-t border-border pt-4 text-sm leading-6 text-muted-foreground"><span className="font-semibold text-foreground">Remember:</span> {example.reminder}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-6 rounded-2xl border border-border bg-muted/30 p-6 md:grid-cols-2 md:p-8">
          <div>
            <h3 className="text-xl font-semibold">How to review a mock-test attempt</h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-muted-foreground">
              <li>Before starting, read the displayed test duration and question count. Rules can vary by recruitment and test.</li>
              <li>After submitting, classify each error as a knowledge gap, calculation mistake, misunderstood wording or time-pressure mistake.</li>
              <li>Rework missed questions without seeing the answer; then explain the method in your own words.</li>
              <li>Revisit difficult topics after a few days, rather than immediately repeating only familiar questions.</li>
            </ol>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Choose supporting study material</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{resource?.advice ?? "Choose a recruitment category and work through examples relevant to your target exam."} Use official recruiting-body notices to verify the latest syllabus and marking scheme.</p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium">
              {resource && <Link href={resource.href} className="rounded-lg border border-border bg-background px-4 py-2 hover:border-primary">{resource.label}</Link>}
              <Link href="/study-materials-hub" className="rounded-lg border border-border bg-background px-4 py-2 hover:border-primary">Study materials</Link>
              <Link href="/editorial-policy" className="rounded-lg border border-border bg-background px-4 py-2 hover:border-primary">Editorial & corrections policy</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

