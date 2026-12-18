import { batchOneSearch } from "@/lib/batch-one-search";
import type { MetadataRoute } from "next";
import { staticBlogs } from "@/lib/blog-data";
import { resources } from "@/lib/resource-catalog";
import { canonicalUrl } from "@/lib/seo-metadata";
import { getExamAlerts } from "@/lib/exam-alerts";
import { examAlertPath } from "@/lib/exam-alert-details";

// Include newly reviewed alerts without waiting for another code deployment.
export const dynamic = "force-dynamic";
import { ukSitemapEntries } from "@/lib/data/uttarakhand-current-affairs-seo";

const corePublicPaths = [
  "/",
  "/about",
  "/careers",
  "/contact",
  "/current-affairs",
  "/demo",
  "/haryana-exam-syllabus",
  "/editorial-policy",
  "/exam-alerts",
  "/exams",
  "/exams/haryana",
  "/exams/hssc-cet",
  "/exams/railway",
  "/exams/railway-rrb-ntpc",
  "/exams/ssc",
  "/exams/ssc-cgl",
  "/exams/uksssc",
  "/mock-test",
  "/mock-test/bank",
  "/mock-test/haryana",
  "/mock-test/railway",
  "/mock-test/ssc",
  "/mock-test/uttarakhand",
  "/privacy-policy",
  "/refund-policy",
  "/terms-of-service",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const publicPaths = new Set([
    ...corePublicPaths,
    ...Object.keys(batchOneSearch),
    ...resources.map((resource) => resource.path),
    ...staticBlogs.map((post) => `/blog/${post.slug}`),
    ...ukSitemapEntries().map((entry) => new URL(entry.url).pathname),
  ]);

  // Mirror detail-page indexability: source-only notices remain available to
  // students, but must not be submitted as indexable search landing pages.
  const alerts = await getExamAlerts(1000);
  for (const alert of alerts) {
    if (alert.details && alert.sourceUrl) publicPaths.add(examAlertPath(alert.slug));
  }
  return Array.from(publicPaths, (path) => ({ url: canonicalUrl(path) }));
}
