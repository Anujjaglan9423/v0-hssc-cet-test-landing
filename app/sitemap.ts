import { ukSitemapEntries } from "@/lib/data/uttarakhand-current-affairs-seo";
import { MetadataRoute } from "next";
import { staticBlogs } from "@/lib/blog-data";

const currentAffairsTopicSlugs = [
  "brics-summit-2026",
  "sco-summit-2026",
  "nepal-flash-flood-2026",
  "nfhs-6",
  "capf-act-2026",
  "artemis-ii",
  "nato-withdrawal",
  "ircc-india",
  "fcra-amendment-2026",
  "constitution-131st-amendment",
  "posh-act",
  "adi-shankaracharya",
  "super-el-nino",
  "uae-exit-opec",
  "ncrb-2024",
  "biodiversity-project",
  "ganga-expressway",
  "india-ndc-2035",
  "abraham-accords",
  "ebola-outbreak-2026",
  "semiconductor-roadmap",
  "srs-2024",
  "india-uae-agreements",
  "india-nz-fta",
  "seat-mission",
  "vb-ram-g",
  "somnath-amrut-parv",
  "coal-gasification",
  "unpaid-domestic-labour",
  "g7-summit-2026",
  "relos",
  "kishau-dam",
  "project-ganga",
  "india-japan-summit",
  "sd-report-2026",
  "isp-index",
  "india-unsc-2028",
  "national-honour-amendment-2026",
  "sarnath-unesco",
  "public-exams-amendment-2026",
  "tribunals-reforms-bill-2026",
  "ramsar-sites-2026",
  "commonwealth-games-2026",
  "padma-awards-2026",
  "national-international-current-affairs-2026",
  "scheme-2026",
  "science-technology",
  "defence",
  "awards-honours-2026",
  "sports",
  "indexes-rankings-reports-2026",
  "important-days-themes-2026",
  "persons-in-news-2026",
  "one-liner-current-affairs-2026",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cettest.site";
  // Only include lastModified when an actual content update date is known.

  const entries: MetadataRoute.Sitemap = [
    ...ukSitemapEntries(),
    // 🔥 Homepage
    {
      url: baseUrl,
    },

    // 🎯 Core Pages
    // 🎯 Mock Test Pages
    {
      url: `${baseUrl}/mock-test`,
    },

    // Haryana Mock Tests
    {
      url: `${baseUrl}/mock-test/haryana`,
    },

    // Uttarakhand Mock Tests
    {
      url: `${baseUrl}/mock-test/uttarakhand`,
    },

    // SSC Mock Tests
    {
      url: `${baseUrl}/mock-test/ssc`,
    },

    // Railway Mock Tests
    {
      url: `${baseUrl}/mock-test/railway`,
    },

    // Banking Mock Tests
    {
      url: `${baseUrl}/mock-test/bank`,
    },
    {
      url: `${baseUrl}/study-materials-hub`,
    },

    { url: `${baseUrl}/exam-alerts` },

    // 📄 Informational
    {
      url: `${baseUrl}/about`,
    },
    {
      url: `${baseUrl}/contact`,
    },

    // 📝 Blog index
    {
      url: `${baseUrl}/blog`,
    },
    {
      url: `${baseUrl}/editorial-policy`,
    },
    // ⚖️ Legal
    {
      url: `${baseUrl}/privacy-policy`,
    },
    {
      url: `${baseUrl}/terms-of-service`,
    },
    // {
    //   url: `${baseUrl}/refund-policy`,
    //   lastModified: now,
    //   changeFrequency: 'yearly',
    //   priority: 0.4,
    // },

    // Exam guides
    { url: `${baseUrl}/exams` },
    {
      url: `${baseUrl}/exams/ssc`,
    },
    {
      url: `${baseUrl}/exams/ssc-cgl`,
    },
    {
      url: `${baseUrl}/exams/railway`,
    },
    {
      url: `${baseUrl}/exams/railway-rrb-ntpc`,
    },
    {
      url: `${baseUrl}/exams/haryana`,
    },
    {
      url: `${baseUrl}/exams/hssc-cet`,
    },
    {
      url: `${baseUrl}/exams/uksssc`,
    },

    // 🧪 Demo index
    // {
    //   url: `${baseUrl}/demo`,
    //   lastModified: now,
    //   changeFrequency: 'weekly',
    //   priority: 0.7,
    // },

    // 📖 Public resource pages
    // {
    //   url: `${baseUrl}/careers`,
    //   lastModified: now,
    //   changeFrequency: 'monthly',
    //   priority: 0.6,
    // },
    {
      url: `${baseUrl}/study-materials-hub/asian-games-2026`,
    },
    {
      url: `${baseUrl}/previous-year-papers`,
    },

    // Haryana Exam Syllabus Pages
    {
      url: `${baseUrl}/haryana-exam-syllabus`,
    },
    {
      url: `${baseUrl}/haryana-cet-group-c-syllabus`,
    },
    {
      url: `${baseUrl}/haryana-cet-group-d-syllabus`,
    },
    {
      url: `${baseUrl}/haryana-police-constable-syllabus`,
    },

    // Haryana GK Study Material Pages
    {
      url: `${baseUrl}/haryana-gk`,
    },
    {
      url: `${baseUrl}/haryana-gk/haryana-basic-info`,
    },
    {
      url: `${baseUrl}/haryana-gk/ancient-history`,
    },
    {
      url: `${baseUrl}/haryana-gk/medieval-history`,
    },
    {
      url: `${baseUrl}/haryana-gk/modern-history`,
    },
    {
      url: `${baseUrl}/haryana-gk/climate`,
    },
    {
      url: `${baseUrl}/haryana-gk/formation-of-haryana`,
    },
    {
      url: `${baseUrl}/haryana-gk/geographical-structure`,
    },
    {
      url: `${baseUrl}/haryana-gk/soil-resources`,
    },
    {
      url: `${baseUrl}/haryana-gk/drainage-system`,
    },
    {
      url: `${baseUrl}/haryana-gk/forest-resources`,
    },
    {
      url: `${baseUrl}/haryana-gk/national-parks`,
    },
    {
      url: `${baseUrl}/haryana-gk/irrigation`,
    },
    {
      url: `${baseUrl}/haryana-gk/agriculture`,
    },
    {
      url: `${baseUrl}/haryana-gk/industries`,
    },
    {
      url: `${baseUrl}/haryana-gk/minerals-energy`,
    },
    {
      url: `${baseUrl}/haryana-gk/judiciary`,
    },
    {
      url: `${baseUrl}/haryana-gk/transport`,
    },
    {
      url: `${baseUrl}/haryana-gk/administration`,
    },
    {
      url: `${baseUrl}/haryana-gk/panchayati-raj`,
    },
    {
      url: `${baseUrl}/haryana-gk/district-profile`,
    },
    {
      url: `${baseUrl}/haryana-gk/archaeological-sites`,
    },
    {
      url: `${baseUrl}/haryana-gk/tourism`,
    },
    {
      url: `${baseUrl}/haryana-gk/art-crafts`,
    },
    {
      url: `${baseUrl}/haryana-gk/famous-personalities`,
    },
    {
      url: `${baseUrl}/haryana-gk/welfare-schemes`,
    },
    {
      url: `${baseUrl}/haryana-gk/sports-awards`,
    },
    {
      url: `${baseUrl}/haryana-gk/demographics`,
    },
    {
      url: `${baseUrl}/haryana-gk/education-health`,
    },
    {
      url: `${baseUrl}/haryana-gk/languages-literature`,
    },
    {
      url: `${baseUrl}/haryana-gk/cultural-heritage`,
    },
    {
      url: `${baseUrl}/haryana-gk/fairs-festivals`,
    },
    {
      url: `${baseUrl}/haryana-gk/music-dance`,
    },

    // UKSSSC Exam Syllabus Pages
    {
      url: `${baseUrl}/syllabus`,
    },
    {
      url: `${baseUrl}/uksssc-exam-syllabus`,
    },
    {
      url: `${baseUrl}/uksssc-vdo-syllabus`,
    },
    {
      url: `${baseUrl}/uksssc-police-constable-syllabus`,
    },

    // Current Affairs Pages
    {
      url: `${baseUrl}/current-affairs`,
    },
    {
      url: `${baseUrl}/current-affairs/september-2026`,
    },
    // Topic-wise Current Affairs: 54 individual pages
    ...currentAffairsTopicSlugs.map((slug) => ({
      url: `${baseUrl}/current-affairs/by-topic/${slug}`,
    })),

    ...staticBlogs.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.date,
    })),
  ];

  // Keep one canonical URL per entry. Google ignores priority and changefreq.
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
