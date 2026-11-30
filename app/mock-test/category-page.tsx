import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import MockTestClient from "./mock-test-client";
import { categorySeo, categoryMatches, type TabKey } from "./category-seo";
const origin = "https://cettest.site";
export function metadataFor(key?: TabKey): Metadata {
  const title = key
    ? categorySeo[key].title
    : "Free Government Exam Mock Tests – HSSC, UKSSSC, SSC, RRB & Banking";
  const description = key
    ? categorySeo[key].description
    : "Practice available government and banking recruitment mock tests. Choose Haryana, Uttarakhand, SSC, Railway or Banking. First test in each exam is free without signup.";
  const url = `${origin}/mock-test${key ? `/${key}` : ""}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "CET TEST",
    },
    twitter: { card: "summary", title, description },
  };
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
    const t = await db
      .from("tests")
      .select("id,exam_id,title,duration,total_questions,created_at")
      .in(
        "exam_id",
        exams.map((x) => x.id),
      )
      .order("created_at")
      .order("id")
      .limit(12);
    return { categories, exams, tests: t.error ? [] : (t.data ?? []) };
  } catch {
    return empty;
  }
}
export async function CategoryPage({ category }: { category?: TabKey }) {
  const key = category ?? "haryana",
    data = await load(key),
    meta = metadataFor(category),
    url = `${origin}/mock-test${category ? `/${category}` : ""}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: "en-IN",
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
        initialKey={key}
        categoryPage={Boolean(category)}
        initialCategories={data.categories}
        initialExams={data.exams}
        initialTests={data.tests}
      />
    </>
  );
}
