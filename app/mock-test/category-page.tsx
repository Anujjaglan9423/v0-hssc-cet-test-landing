import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import BatchOneSearchGuide from "@/components/batch-one-search-guide"
import { batchOneSearch } from "@/lib/batch-one-search"
import MockTestClient from "./mock-test-client";
import { categorySeo, categoryMatches, type TabKey } from "./category-seo";
import { withPageMetadata } from "@/lib/seo-metadata";
const origin = "https://cettest.site";
export function metadataFor(key?: TabKey): Metadata {
  const title = key
    ? categorySeo[key].title
    : "Government Exam Mock Tests and Practice Sets";
  const description = key
    ? categorySeo[key].description
    : "Browse available mock tests by exam category. Review each test’s details and account requirements before starting.";
  const path = `/mock-test${key ? `/${key}` : ""}`;
  return withPageMetadata({ title, description }, path);
}
async function load(key: TabKey) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    token = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const empty = { categories: [], exams: [], tests: [] };
  if (!url || !token) return empty;
  try {
    const db = createClient(url, token, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init = {}) =>
          fetch(input, { ...init, signal: AbortSignal.timeout(4500) }),
      },
    });
    const c = await db
      .from("exam_categories")
      .select("id,name,slug,description")
      .eq("is_active", true)
      .order("display_order");
    if (c.error) return empty;
    const categories = c.data ?? [],
      ids = categories.filter((x) => categoryMatches(x, key)).map((x) => x.id);
    if (!ids.length) return { ...empty, categories };
    const e = await db
      .from("exams")
      .select("id,category_id,name,slug,description")
      .in("category_id", ids)
      .order("display_order");
    if (e.error || !e.data?.length) return { ...empty, categories };
    const exams = e.data;
    // Fetch the earliest active tests per exam so the initial catalog represents different exams.
    const previews = await Promise.all(exams.map(async (exam) => await db
      .from("tests")
      .select("id,exam_id,title,duration,total_questions,created_at")
      .eq("exam_id", exam.id)
      .eq("is_active", true)
      .order("created_at")
      .order("id")
      .limit(2)));
    const tests = previews.flatMap(result => result.error ? [] : (result.data ?? []));
    return { categories, exams, tests };
  } catch {
    return empty;
  }
}
export async function CategoryPage({ category }: { category?: TabKey }) {
  const key = category ?? "haryana";
  const data = await load(key);
  const title = category
    ? categorySeo[key].title
    : "Government Exam Mock Tests and Practice Sets";
  const description = category
    ? categorySeo[key].description
    : "Browse available mock tests by exam category. Review each test’s details and account requirements before starting.";
  const url = `${origin}/mock-test${category ? `/${category}` : ""}`;
  const path = new URL(url).pathname;
  const copy = batchOneSearch[path];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url,
        name: copy?.title ?? title,
        description: copy?.description ?? description,
        inLanguage: copy ? ["en-IN", "hi-IN"] : "en-IN",
        isPartOf: { "@type": "WebSite", name: "CET TEST", url: origin },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin },
          {
            "@type": "ListItem",
            position: 2,
            name: "Mock tests",
            item: origin + "/mock-test",
          },
          ...(category
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: categorySeo[key].title,
                  item: url,
                },
              ]
            : []),
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <MockTestClient
        key={key}
        guide={copy ? <BatchOneSearchGuide path={path} /> : null}
        initialKey={key}
        categoryPage={Boolean(category)}
        initialCategories={data.categories}
        initialExams={data.exams}
        initialTests={data.tests}
      />
    </>
  );
}
