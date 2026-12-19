import { officialPaperSources } from "@/lib/previous-year-paper-sources"
import Link from "next/link"

const workedExamples = [
  {
    topic: "Arithmetic · Percentage change",
    en: "A book costs ₹800. Its price increases by 15% and is then reduced by 15%. What is the final price?",
    hi: "एक पुस्तक की कीमत ₹800 है। मूल्य पहले 15% बढ़ता है और फिर 15% घटता है। अंतिम मूल्य कितना है?",
    answer: "₹782",
    method: "800 × 1.15 = 920; 920 × 0.85 = 782. The decrease is calculated on ₹920, not ₹800. The net change is a 2.25% decrease.",
    methodHi: "800 × 1.15 = 920; 920 × 0.85 = 782। घटाव ₹920 पर है, ₹800 पर नहीं। कुल 2.25% की कमी हुई।",
  },
  {
    topic: "Arithmetic · Time and work",
    en: "A can finish a task in 12 days and B in 18 days. How long will they take working together at constant rates?",
    hi: "A एक काम 12 दिन में और B 18 दिन में कर सकता है। समान दर बनाए रखते हुए दोनों साथ काम करें तो कितना समय लगेगा?",
    answer: "7.2 days / 7.2 दिन",
    method: "Take the work as 36 units. A completes 3 and B completes 2 units per day. Together they do 5 units per day, so the time is 36 ÷ 5 = 7.2 days.",
    methodHi: "कुल काम 36 इकाई मानें। A प्रतिदिन 3 और B प्रतिदिन 2 इकाई करते हैं। दोनों मिलकर 5 इकाई प्रतिदिन करते हैं, अतः समय 36 ÷ 5 = 7.2 दिन है।",
  },
  {
    topic: "Reasoning · Alphabet position",
    en: "Which letter is seventh to the right of the ninth letter from the left in the English alphabet?",
    hi: "अंग्रेज़ी वर्णमाला में बाएँ से नौवें अक्षर के दाएँ सातवाँ अक्षर कौन-सा है?",
    answer: "P",
    method: "The ninth letter is I. Move seven positions to the right: 9 + 7 = 16. The sixteenth letter is P. Do not count I as the first move.",
    methodHi: "नौवाँ अक्षर I है। दाएँ सात स्थान आगे जाएँ: 9 + 7 = 16। सोलहवाँ अक्षर P है। I को प्रथम चाल न गिनें।",
  },
  {
    topic: "Reasoning · Coding and decoding",
    en: "In a code, each letter is moved two places forward: CAT becomes ECV. Using the same rule, what is the code for DOG?",
    hi: "एक कूट में हर अक्षर को दो स्थान आगे बढ़ाया जाता है: CAT का ECV बनता है। इसी नियम से DOG का कूट क्या होगा?",
    answer: "FQI",
    method: "D → F, O → Q, G → I. Verify the same +2 letter shift on every position. The resulting code is FQI.",
    methodHi: "D → F, O → Q, G → I। हर अक्षर पर +2 का समान नियम लगाएँ। परिणामी कूट FQI है।",
  },
] as const

export default function PyqSourceGuide() {
  return (
    <section id="verify-pyq" aria-labelledby="verify-pyq-heading" className="mt-10 rounded-2xl border border-border bg-card p-5 sm:p-7">
      <h2 id="verify-pyq-heading" className="text-xl font-bold tracking-tight">Verify previous-year questions and answer keys</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        Use these commission websites to look for the original exam and its final answer key. These links verify the source location, not the accuracy or redistribution rights of every PDF in our catalogue. Individual legacy answers may still need review.
      </p>
      <p lang="hi" className="mt-2 text-sm leading-7 text-muted-foreground">
        मूल परीक्षा और अंतिम उत्तरकुंजी के लिए आयोग की वेबसाइट देखें। यहाँ दिए गए लिंक प्रत्येक PDF या उत्तर की आधिकारिक पुष्टि नहीं हैं।
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <article className="rounded-xl border p-4 text-sm leading-6">
          <h3 className="font-semibold">HSSC · Haryana</h3>
          <p className="mt-2 text-muted-foreground">Find the advertisement, post/category and final answer key in the public notice archive. Match the exam date, session and question set.</p>
          <a href={officialPaperSources.hssc.url} className="mt-2 inline-block font-semibold text-primary underline">{officialPaperSources.hssc.label}</a>
        </article>
        <article className="rounded-xl border p-4 text-sm leading-6">
          <h3 className="font-semibold">UKSSSC · Uttarakhand</h3>
          <p className="mt-2 text-muted-foreground">Check the exam-specific key and paper archive. Older entries may be unavailable. A missing record does not confirm an answer.</p>
          <a href={officialPaperSources.uksssc.url} className="mt-2 inline-block font-semibold text-primary underline">{officialPaperSources.uksssc.label}</a>
          <a href={officialPaperSources.ukssscPapers.url} className="mt-2 block font-semibold text-primary underline">{officialPaperSources.ukssscPapers.label}</a>
        </article>
      </div>
      <h3 className="mt-6 font-semibold">Before accepting a solution</h3>
      <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
        <li>Record the paper title, PDF page, question number and original exam attribution where available.</li>
        <li>Match the exact question wording, answer choices and set with the official paper; option letters may differ between sets.</li>
        <li>Prefer the final or revised key over the provisional key. For arithmetic and reasoning, independently solve the question and check the method.</li>
        <li>If the source cannot be matched, mark the answer as unverified. Use the correction link in the PDF preview or <Link href="/contact" className="font-semibold text-primary underline">contact CET TEST</Link> with the evidence.</li>
      </ol>
      <h3 className="mt-7 text-lg font-semibold">Original bilingual practice with worked solutions</h3>
      <p className="mt-2 text-sm text-muted-foreground">These four teaching examples are written for practice; they are not reproduced previous-year questions or official answer keys.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {workedExamples.map((example) => (
          <article key={example.topic} className="rounded-xl border bg-muted/20 p-4 text-sm leading-6">
            <h4 className="font-semibold">{example.topic}</h4>
            <p className="mt-2" lang="en">{example.en}</p>
            <p className="mt-2" lang="hi">{example.hi}</p>
            <details className="mt-3 rounded-lg border bg-background p-3">
              <summary className="cursor-pointer font-semibold text-primary">Answer and method / उत्तर व विधि</summary>
              <p className="mt-2 font-semibold">{example.answer}</p>
              <p className="mt-2" lang="en">{example.method}</p>
              <p className="mt-2" lang="hi">{example.methodHi}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}
