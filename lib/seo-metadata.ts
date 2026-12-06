import type { Metadata } from "next";
import catalog from "./resource-catalog-data.json";
import { batchOneSearch } from "./batch-one-search";
import batchTwoData from "./batch-two-search.json";
import { batchThreeStudy } from "./batch-three-study";
const batchTwoSearch: Record<string, {title: string; description: string}> = Object.fromEntries(Object.entries(batchTwoData).map(([slug, copy]) => [`/haryana-gk/${slug}`, copy]));

export const SITE_URL = "https://cettest.site";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const EDITORIAL_ID = `${SITE_URL}/#editorial-team`;

export function canonicalUrl(path: string): string {
  const url = new URL(path, SITE_URL);
  if (url.origin !== SITE_URL)
    throw new Error("Canonical URL must belong to CET TEST");
  if (
    url.pathname === "/study-materials" ||
    url.pathname.startsWith("/study-materials/")
  )
    throw new Error("Removed route cannot be canonical");
  return `${SITE_URL}${url.pathname.replace(/\/+$/, "")}`;
}

export function cleanTitle(title: string): string {
  return title.replace(/(?:\s*[|–—-]\s*CET\s*TEST)+\s*$/gi, "").trim();
}

const batchThreeSeoCopy: Record<string, { title: string; description: string }> = {
  "/haryana-gk/welfare-schemes": batchThreeStudy["welfare-schemes"],
  "/current-affairs": batchThreeStudy["current-affairs"],
  "/current-affairs/by-topic/abraham-accords": batchThreeStudy["abraham-accords"],
  "/current-affairs/by-topic/adi-shankaracharya": batchThreeStudy["adi-shankaracharya"],
  "/current-affairs/by-topic/artemis-ii": batchThreeStudy["artemis-ii"],
  "/current-affairs/by-topic/awards-honours-2026": batchThreeStudy["awards-honours-2026"],
  "/current-affairs/by-topic/biodiversity-project": batchThreeStudy["biodiversity-project"],
  "/current-affairs/by-topic/brics-summit-2026": batchThreeStudy["brics-summit-2026"],
  "/current-affairs/by-topic/capf-act-2026": batchThreeStudy["capf-act-2026"],
  "/current-affairs/by-topic/coal-gasification": batchThreeStudy["coal-gasification"],
  "/current-affairs/by-topic/commonwealth-games-2026": batchThreeStudy["commonwealth-games-2026"],
  "/current-affairs/by-topic/constitution-131st-amendment": batchThreeStudy["constitution-131st-amendment"],
  "/current-affairs/by-topic/defence": batchThreeStudy["defence"],
};

const routeCopy: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Haryana CET, UKSSSC and SSC Exam Practice",
    description:
      "Explore mock tests, exam guides, study materials and previous-year papers for Haryana CET, HSSC, UKSSSC, SSC and railway recruitment.",
  },
  "/blog": {
    title: "Government Exam Preparation Guides",
    description:
      "Browse practical study plans, revision methods and exam-day guidance for Haryana CET, UKSSSC, SSC and railway recruitment exams.",
  },
  "/current-affairs/september-2026": {
    title: "September 2026 Current Affairs: Topic Notes and Revision",
    description:
      "Review September 2026 developments by topic, with key facts and practice questions for exam revision. Follow the linked sources for updates.",
  },
  "/exams": {
    title: "Government Exam Preparation Resources",
    description:
      "Find exam guides and available practice resources for Haryana, Uttarakhand, SSC and railway recruitment. Verify current rules with the recruiting authority.",
  },
  "/exams/haryana": {
    title: "Haryana CET and HSSC Exam Preparation",
    description:
      "Browse available Haryana CET, HSSC and police practice sets, Haryana GK resources and previous-year papers. Check HSSC notices for current stages and eligibility.",
  },
  "/exams/hssc-cet": {
    title: "HSSC CET Mock Tests and Haryana GK Practice",
    description:
      "Explore available HSSC CET practice sets, Haryana GK study resources and previous-year papers. Confirm the current exam pattern and eligibility in the latest HSSC notice.",
  },
  "/exams/railway": {
    title: "Railway Exam Mock Tests and Preparation Guides",
    description:
      "Browse available RRB NTPC, Group D, ALP and Railway practice sets, exam guides and listed papers. Confirm current stages and patterns in official RRB notices.",
  },
  "/exams/railway-rrb-ntpc": {
    title: "RRB NTPC Mock Tests and Railway Exam Practice",
    description:
      "Browse available RRB NTPC practice sets and related railway preparation resources. Verify current stages, eligibility and marking rules in the official RRB notice.",
  },
  "/exams/ssc": {
    title: "SSC Exam Preparation: CGL, CHSL, MTS and GD",
    description:
      "Explore SSC exam guides and currently available practice sets for CGL, CHSL, MTS and GD. Use official SSC notices for current eligibility and exam patterns.",
  },
  "/exams/ssc-cgl": {
    title: "SSC Exam Guides and Practice Resources",
    description:
      "Review guides for SSC CGL, CHSL, MTS, GD, CPO and other listed exams. Confirm current eligibility, stages and syllabus in the official SSC notification.",
  },
  "/exams/uksssc": {
    title: "UKSSSC Mock Tests and Uttarakhand GK Resources",
    description:
      "Browse UKSSSC mock tests, Uttarakhand GK resources and syllabus guides currently listed on CET TEST. Verify post-specific subjects and rules in the latest official notice.",
  },
  "/exam-alerts": {
    title: "Government Exam Notices, Results and Admit Cards",
    description:
      "Browse recruitment notices, results and admit-card updates with source links when available. Confirm dates and eligibility with the recruiting authority.",
  },
  "/haryana-gk": {
    title: "Haryana GK Notes and Revision Resources",
    description:
      "Study Haryana history, geography, polity, economy and culture through topic-based notes and practice questions for state recruitment exams.",
  },
  "/haryana-cet-group-c-syllabus": {
    title: "Haryana CET Group C Syllabus and Preparation Guide",
    description:
      "Review Haryana CET Group C syllabus topics and preparation resources. Confirm the current subjects, marks and exam rules in the latest HSSC notification.",
  },
  "/haryana-cet-group-d-syllabus": {
    title: "Haryana CET Group D Syllabus Reference",
    description:
      "Review the historical Haryana CET Group D syllabus reference and its subject coverage. Use the latest HSSC notice for current pattern, eligibility and corrections.",
  },
  "/haryana-exam-syllabus": {
    title: "Haryana Recruitment Exam Syllabus Guides",
    description:
      "Browse syllabus references for Haryana recruitment exams, including Group C, Group D and listed posts. Verify each subject list and exam rule in the current notice.",
  },
  "/haryana-police-constable-syllabus": {
    title: "Haryana Police Constable Syllabus and Selection Guide",
    description:
      "Review Haryana Police Constable syllabus and selection-stage guidance. Check the latest official notice for current subjects, marks and physical standards.",
  },
  "/mock-test": {
    title: "Government Exam Mock Tests and Practice Sets",
    description:
      "Browse available practice tests by exam category. Review each test’s details and account requirements before starting.",
  },
  "/previous-year-papers": {
    title: "Previous-Year Question Papers and Practice Resources",
    description:
      "Browse available previous-year papers by exam and topic, then preview or download listed files. Check the paper details and source before relying on them.",
  },
  "/study-materials-hub": {
    title: "Government Exam Study Materials and Syllabus Guides",
    description:
      "Find syllabus guides, current-affairs notes, Haryana GK chapters and exam preparation resources in one place. Use official notices for current recruitment rules.",
  },
  "/study-materials-hub/asian-games-2026": {
    title: "Asian Games 2026: India Results and Revision Notes",
    description:
      "Review the Asian Games 2026 results with source-linked medal data, sport breakdowns and explained practice questions.",
  },
  "/syllabus": {
    title: "Haryana and Uttarakhand Exam Syllabus Guides",
    description:
      "Browse syllabus and exam-stage guides for HSSC and UKSSSC recruitment. Confirm post-specific subjects, eligibility and marking rules in official notices.",
  },
  "/uksssc-exam-syllabus": {
    title: "UKSSSC Exam Syllabus and Recruitment Guides",
    description:
      "Review syllabus references for UKSSSC recruitment. Verify post-wise subjects, eligibility, stages and marking rules in the latest official notification.",
  },
  "/uksssc-police-constable-syllabus": {
    title: "UKSSSC Police Constable Syllabus Guide",
    description:
      "Review UKSSSC Police Constable syllabus and selection guidance. Check the latest official notice for current subjects, physical standards and marking rules.",
  },
  "/uksssc-vdo-syllabus": {
    title: "UKSSSC VDO Syllabus and Selection Guide",
    description:
      "Review the UKSSSC VDO syllabus and selection-process reference. Confirm current subjects, eligibility and exam rules in the official recruitment notice.",
  },
};

function currentAffairsDescription(value: string): string {
  const cleaned = value
    .replace(/\s*Read important facts, quick revision takeaway and exam practice question on CET TEST\.?$/i, "")
    .replace(/\s*(?:Free )?(?:Hindi[-–]English|Hindi and English|bilingual)(?: notes)? and (?:free )?MCQs? for [^.]*\.?$/i, "")
    .replace(/\s*(?:Free )?(?:Hindi[-–]English|bilingual) notes and MCQs?\.?$/i, "")
    .replace(/\s+for (?:UKPSC|UKSSSC|UPSC|SSC|HSSC|Haryana CET|competitive exams)[^.]*\.?$/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\s,;:]+$/, "");

  return cleaned.length >= 70
    ? /[.!?]$/.test(cleaned)
      ? cleaned
      : `${cleaned}.`
    : `${cleaned}${cleaned ? ". " : ""}Includes key facts and practice questions for revision.`;
}

function chapterLabel(path: string, title?: string): string {
  const fromTitle = title?.split("|")[0]?.trim();
  if (fromTitle) return cleanTitle(fromTitle).replace(/^Haryana GK\s*:?[\s]*/i, "");
  return path
    .split("/")
    .at(-1)
    ?.split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ") || "Haryana GK";
}

function pageDescription(
  path: string,
  fallbackDescription?: string | null,
  item?: (typeof catalog)[number],
): string {
  const override = batchThreeSeoCopy[path] || batchTwoSearch[path] || batchOneSearch[path] || routeCopy[path];
  if (override) return override.description;
  if (item?.group === "Haryana GK chapters") {
    const topic = chapterLabel(path, item.title);
    return `Review ${topic.toLowerCase()} in Haryana GK with chapter notes and practice questions for state exam preparation. Check official sources for changing data.`;
  }
  const source = item?.description || fallbackDescription;
  if (item?.group === "Current affairs topics" && source) {
    return currentAffairsDescription(source);
  }
  if (item?.group === "Monthly current affairs") {
    const month = item.title.split("|")[0].trim();
    return `Review ${month} current affairs with topic-wise notes and practice questions for exam revision. Check linked sources for details that may change.`;
  }
  if (item?.group === "Syllabus guides") {
    return "Review syllabus topics and recruitment-stage guidance. Confirm current subjects, eligibility and exam rules in the latest official notification.";
  }
  return (
    source ||
    "Explore exam preparation resources, study notes and practice materials from CET TEST."
  );
}

export function resolveSeoCopy(
  path: string,
  fallbackTitle = "CET TEST resources",
  fallbackDescription?: string | null,
): { title: string; description: string } {
  const pathname = new URL(canonicalUrl(path)).pathname;
  const item = catalog.find((resource) => resource.path === pathname);
  const override = batchThreeSeoCopy[pathname] || batchTwoSearch[pathname] || batchOneSearch[pathname] || routeCopy[pathname];
  const title = cleanTitle(
    override?.title ||
      (item?.group === "Haryana GK chapters"
        ? `Haryana GK: ${chapterLabel(pathname, item.title)} Notes`
        : item?.title || fallbackTitle),
  );
  return {
    title,
    description: pageDescription(pathname, fallbackDescription, item),
  };
}

/** Emits accurate page metadata without search-engine-only keyword or GEO tags. */
export function withPageMetadata(existing: Metadata, path: string): Metadata {
  const url = canonicalUrl(path);
  const pathname = new URL(url).pathname;
  const rawTitle =
    typeof existing.title === "string"
      ? existing.title
      : existing.title && "absolute" in existing.title
        ? existing.title.absolute
        : existing.title && "default" in existing.title
          ? existing.title.default
          : undefined;
  const { title, description } = resolveSeoCopy(
    pathname,
    rawTitle || "CET TEST resources",
    existing.description,
  );
  const image = {
    url: `${SITE_URL}/og-image.png`,
    width: 1200,
    height: 630,
    alt: `${title} — CET TEST`,
  };
  return {
    ...existing,
    title: { absolute: `${title} | CET TEST` },
    description,
    keywords: undefined,
    other: undefined,
    alternates: {
      ...existing.alternates,
      canonical: url,
      languages: undefined,
      types: undefined,
    },
    authors: existing.authors || [
      { name: "CET TEST Editorial Team", url: `${SITE_URL}/editorial-policy` },
    ],
    openGraph: {
      ...existing.openGraph,
      type:
        existing.openGraph && "type" in existing.openGraph
          ? existing.openGraph.type
          : "website",
      title,
      description,
      url,
      siteName: "CET TEST",
      locale: "en_IN",
      images: existing.openGraph?.images || [image],
    },
    twitter: {
      ...existing.twitter,
      card: "summary_large_image",
      title,
      description,
      images: existing.twitter?.images || [image.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return withPageMetadata({ title, description }, path);
}

export function jsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
