import Link from "next/link";
import { batchOneSearch } from "@/lib/batch-one-search";

/** Visible, accessible reader guidance. No synthetic FAQ or ranking schema. */
export default function BatchOneSearchGuide({ path }: { path: string }) {
  const item = batchOneSearch[path];
  if (!item) return null;
  return (
    <section aria-label="Exam revision and related resources" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
        <h2 className="text-xl font-semibold leading-snug">{item.question}</h2>
        <p className="mt-3 leading-7 text-foreground" lang="en">{item.answer}</p>
        <h3 className="mt-5 text-lg font-semibold leading-snug" lang="hi">{item.questionHi}</h3>
        <p className="mt-2 leading-7 text-foreground" lang="hi">{item.answerHi}</p>
        {item.source && <p className="mt-4 text-sm"><a className="font-medium text-primary underline underline-offset-4" href={item.source} rel="noopener noreferrer" target="_blank">Official reference (आधिकारिक स्रोत)</a></p>}
        <nav aria-label="Related preparation resources" className="mt-5 border-t border-border pt-4">
          <h3 className="text-sm font-semibold">Continue your preparation</h3>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {item.links.map(link => <li key={link.href}><Link className="font-medium text-primary underline underline-offset-4" href={link.href}>{link.label}</Link></li>)}
          </ul>
        </nav>
      </div>
    </section>
  );
}
