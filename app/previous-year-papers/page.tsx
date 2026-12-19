import PyqSourceGuide from "@/components/pyq-source-guide";
import BatchOneSearchGuide from "@/components/batch-one-search-guide";
import type { Metadata } from "next";
import { withPageMetadata } from "@/lib/seo-metadata";

import Link from "next/link";
import { paperDisplayTitle, paperYearLabel } from "@/lib/previous-year-paper-labels";
import { BookOpenCheck, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import FooterLinkNavbar from "@/components/footer-link-navbar";
import FooterLinkFooter from "@/components/footer-link-footer";
import { PreviousYearPapersBrowser } from "@/components/previous-year-papers-browser";
import { listActivePreviousYearPapers } from "@/lib/actions/previous-year-papers";

const SITE_URL = "https://cettest.site";
const PAGE_PATH = "/previous-year-papers";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = "HSSC & UKSSSC Previous Year Papers PDF";
const PAGE_DESCRIPTION =
  "Download HSSC and UKSSSC previous year question papers PDF for free. Browse available full, subject-wise and topic-wise papers by year. Preview online; no login needed.";

/**
 * The route remains a Server Component so its metadata, explanatory content,
 * breadcrumbs and collection JSON-LD can be rendered for crawlers.
 * The existing browser retains PDF preview/download actions and provides fast filtering.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = withPageMetadata(
  { title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  PAGE_PATH,
);

/** Avoid emitting unverified document URLs: the actual PDF links are
 * short-lived signed URLs created only when someone previews/downloads.
 */
function getStructuredData(
  papers: Awaited<ReturnType<typeof listActivePreviousYearPapers>>,
) {
  const listId = `${PAGE_URL}#paper-list`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "HSSC & UKSSSC Previous Year Question Papers PDF | CET TEST",
        headline: "HSSC and UKSSSC previous year question papers",
        description: PAGE_DESCRIPTION,
        inLanguage: "en-IN",
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        mainEntity: { "@id": listId },
        about: [
          { "@type": "Thing", name: "Previous year examination question papers" },
          { "@type": "Thing", name: "HSSC previous year question papers" },
          { "@type": "Thing", name: "UKSSSC previous year question papers" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Previous Year Question Papers",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "Available HSSC and UKSSSC previous year question papers",
        numberOfItems: papers.length,
        itemListElement: papers.slice(0, 40).map((paper, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: paperDisplayTitle(paper.title),
            description: [
              paper.exam_name,
              paper.sub_exam_name,
              paperYearLabel(paper),
              paper.paper_type === "full"
                ? "Full exam paper"
                : paper.paper_type === "subject"
                  ? "Subject-wise paper"
                  : "Topic-wise paper",
              paper.subject,
              paper.topic,
            ]
              .filter(Boolean)
              .map((label) => paperDisplayTitle(String(label)))
              .join(" · "),
            fileFormat: "application/pdf",
            isAccessibleForFree: true,
          },
        })),
      },
    ],
  };
}

export default async function PreviousPapersPage() {
  const papers = await listActivePreviousYearPapers();
  const structuredData = getStructuredData(papers);

  return (
    <div className="min-h-screen bg-background">
      <FooterLinkNavbar />
      <main className="mx-auto max-w-6xl px-4 pb-14 pt-24 sm:px-6 sm:pt-28">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-foreground">HSSC &amp; UKSSSC previous papers</span>
        </nav>

        {/* Keep the headline compact: the paper finder must appear immediately. */}
        <header className="mb-5 rounded-2xl border border-primary/15 bg-primary/5 px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-primary">
            <BookOpenCheck aria-hidden="true" className="size-4" />
            FREE PREVIOUS YEAR QUESTION PAPERS
            <span className="rounded-full bg-background px-2.5 py-1 text-foreground">HSSC &amp; UKSSSC only</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            HSSC &amp; UKSSSC Previous Year Papers PDF
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
            Search and download available Haryana HSSC and Uttarakhand UKSSSC papers.
            Choose your exam, paper type, subject or listed year — and start practicing.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck aria-hidden="true" className="size-4 text-primary" /> No sign-in required</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 aria-hidden="true" className="size-4 text-primary" /> Preview or download PDF</span>
            <span className="inline-flex items-center gap-1.5"><FileText aria-hidden="true" className="size-4 text-primary" /> {papers.length.toLocaleString("en-IN")} listed {papers.length === 1 ? "paper" : "papers"}</span>
          </div>
        </header>

        {/* The primary task sits above all long-form educational content. */}
        <section id="browse-papers" aria-label="Find and download HSSC and UKSSSC papers" className="scroll-mt-24">
          <p className="mb-3 text-sm leading-6 text-muted-foreground">
            Subject-wise and topic-wise collections may include questions from several exam years. The listed year is a catalogue label, not proof that the questions were asked in that year. Check the original exam attribution in the PDF.
            {!papers.some((paper) => paper.paper_type === "full") && " No complete shift papers are currently listed."}
          </p>
          <a href="#verify-pyq" className="mb-4 inline-block text-sm font-semibold text-primary underline">Check official answer keys and report corrections</a>
          <PreviousYearPapersBrowser papers={papers} />
        </section>

        <PyqSourceGuide />

        <section aria-labelledby="how-to-find-papers" className="mt-10 rounded-2xl border border-border bg-muted/30 p-5 sm:p-7">
          <h2 id="how-to-find-papers" className="text-xl font-bold tracking-tight">How to find a previous year paper</h2>
          <ol className="mt-4 grid gap-3 text-sm leading-6 text-muted-foreground sm:grid-cols-3">
            <li className="rounded-xl border border-border bg-card p-4">
              <span className="mb-2 inline-flex size-7 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">1</span>
              <p><strong className="text-foreground">Search or choose an exam.</strong> Start with HSSC or UKSSSC and enter a topic, subject or paper name.</p>
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <span className="mb-2 inline-flex size-7 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">2</span>
              <p><strong className="text-foreground">Narrow the results.</strong> Choose full paper, subject-wise or topic-wise; use More filters for a specific year or sub-exam.</p>
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <span className="mb-2 inline-flex size-7 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">3</span>
              <p><strong className="text-foreground">Preview or download.</strong> Open an available PDF in your browser or save it to practise offline.</p>
            </li>
          </ol>
        </section>

        <section aria-labelledby="paper-analysis-heading" className="mt-10 rounded-2xl border border-border bg-card p-5 sm:p-7">
          <h2 id="paper-analysis-heading" className="text-xl font-bold tracking-tight">How to analyse a previous-year paper after solving it</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">Use the paper's original exam and year, where stated, to distinguish full shift papers from topic-wise compilations. Compare answers against a published final answer key where available; a coaching explanation is not an official key.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-border bg-muted/20 p-4">
              <h3 className="font-semibold">Worked revision example: simple interest</h3>
              <p className="mt-2 text-xs font-medium text-muted-foreground">Original teaching question — not an actual PYQ</p>
              <p className="mt-3 text-sm font-medium">Find simple interest on ₹2,400 at 5% per year for 18 months.</p>
              <details className="mt-3 rounded-lg border border-border bg-background p-3 text-sm">
                <summary className="cursor-pointer font-semibold text-primary">Answer and explanation</summary>
                <p className="mt-2 leading-6">Convert 18 months to 1.5 years. Interest = 2,400 × 5 × 1.5 ÷ 100 = ₹180. The total amount is ₹2,580. Do not use 18 as the number of years.</p>
              </details>
            </article>
            <article className="rounded-xl border border-border bg-muted/20 p-4">
              <h3 className="font-semibold">Worked revision example: logical deductions</h3>
              <p className="mt-2 text-xs font-medium text-muted-foreground">Original teaching question — not an actual PYQ</p>
              <p className="mt-3 text-sm font-medium">All clerks in a department are employees. Some employees work remotely. Must some clerks work remotely?</p>
              <details className="mt-3 rounded-lg border border-border bg-background p-3 text-sm">
                <summary className="cursor-pointer font-semibold text-primary">Answer and explanation</summary>
                <p className="mt-2 leading-6">No. The remote employees may all be outside the clerk group. The statements do not establish an overlap between clerks and remote employees.</p>
              </details>
            </article>
          </div>
          <h3 className="mt-6 font-semibold">Record mistakes and plan your next attempt</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            <li><strong>Forgot a formula:</strong> write it from memory and solve two variations.</li>
            <li><strong>Misread the wording:</strong> underline the condition or unit before calculating.</li>
            <li><strong>Ran out of time:</strong> attempt a short timed topic set; record accuracy separately from speed.</li>
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">Use the marking rules and duration for that exact paper. If the applicable answer key is unavailable, record a disputed answer as unverified rather than counting it as correct.</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-primary">
            <Link href="/mock-test/haryana" className="underline">Haryana practice tests</Link>
            <Link href="/mock-test/uttarakhand" className="underline">Uttarakhand practice tests</Link>
            <Link href="/study-materials-hub" className="underline">Study materials</Link>
          </div>
        </section>

        <section className="mt-9" aria-labelledby="paper-questions-heading">
          <h2 id="paper-questions-heading" className="text-lg font-bold tracking-tight sm:text-xl">Frequently asked questions</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <article className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <h3 className="font-semibold">Which exams are available?</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                CET TEST currently lists previous year question papers only for HSSC (Haryana Staff Selection Commission) and UKSSSC (Uttarakhand Subordinate Service Selection Commission). Available subjects and years depend on the PDFs in the library.
              </p>
            </article>
            <article className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <h3 className="font-semibold">Are these PDFs free to download?</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Yes. You can preview and download the listed HSSC and UKSSSC PDFs without creating an account. Use the Preview or Download button on any paper.
              </p>
            </article>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Study note: Topic-wise PDFs can combine questions from several exams and years. Read the attribution beside each question for the original exam and year where available. Use the recruiting authority’s notice to confirm the current syllabus and exam pattern.
          </p>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <BatchOneSearchGuide path="/previous-year-papers" />
      <FooterLinkFooter />
    </div>
  );
}


