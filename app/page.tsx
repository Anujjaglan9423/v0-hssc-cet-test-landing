// import Navbar from "@/components/navbar"
// import HeroSection from "@/components/hero-section"
// import StatsSection from "@/components/stats-section"
// import FeaturesSection from "@/components/features-section"
// import ExamsSection from "@/components/exams-section"
// import PreviousYearPapersPromo from "@/components/previous-year-papers-promo"
// import DailyQuizSection from "@/components/daily-quiz-section"
// import TestSeriesSection from "@/components/test-series-section"
// import TestimonialsSection from "@/components/testimonials-section"
// import FAQSection from "@/components/faq-section"
// import CTASection from "@/components/cta-section"
// import Footer from "@/components/footer"
// import PreparationGuide, {
//   EditorialNote,
// } from "@/components/preparation-guide"
// import AdPlacement from "@/components/ad-placement"
// import ExamAlertsSection from "@/components/exam-alerts-section"
// import type { DailyTopStudent } from "@/components/daily-top-students-popup"
// import { createAdminClient } from "@/lib/supabase/server"
// import { getPublicSiteStats } from "@/lib/public-site-stats"
// import type { Metadata } from "next"

// export const metadata: Metadata = { alternates: { canonical: "https://cettest.site" } }

// import type { Testimonial } from "@/components/testimonials-section"


// interface RelatedUser {
//   full_name: string | null
// }

// interface RelatedTest {
//   title: string | null
// }

// interface FeedbackReview {
//   id: string
//   rating: number | null
//   comments: string | null
//   created_at: string
//   user: RelatedUser | RelatedUser[] | null
//   test: RelatedTest | RelatedTest[] | null
// }

// // Get first related record safely
// function getRelation<T>(
//   relation: T | T[] | null | undefined
// ): T | null {
//   if (!relation) return null

//   return Array.isArray(relation)
//     ? relation[0] ?? null
//     : relation
// }

// async function getDailyTopStudents(): Promise<DailyTopStudent[]> {
//   try {
//     const supabase = createAdminClient()
//     const todayInIndia = new Intl.DateTimeFormat("en-CA", {
//       timeZone: "Asia/Kolkata",
//       year: "numeric",
//       month: "2-digit",
//       day: "2-digit",
//     }).format(new Date())
//     const startOfDay = new Date(`${todayInIndia}T00:00:00+05:30`)
//     const startOfTomorrow = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000)

//     const { data, error } = await supabase
//       .from("test_results")
//       .select("user_id, correct_answers, created_at, user:users(full_name)")
//       .gte("created_at", startOfDay.toISOString())
//       .lt("created_at", startOfTomorrow.toISOString())
//       .not("user_id", "is", null)

//     if (error || !data) return []

//     const byStudent = new Map<string, DailyTopStudent>()
//     for (const result of data as Array<{ user_id: string; correct_answers: number; user: RelatedUser | RelatedUser[] | null }>) {
//       const user = getRelation(result.user)
//       if (!user?.full_name) continue
//       const existing = byStudent.get(result.user_id)
//       if (existing) {
//         existing.correctAnswers += Number(result.correct_answers) || 0
//         existing.testsAttempted += 1
//       } else {
//         byStudent.set(result.user_id, {
//           name: user.full_name.trim().split(/\\s+/)[0] || "CET TEST student",
//           correctAnswers: Number(result.correct_answers) || 0,
//           testsAttempted: 1,
//         })
//       }
//     }

//     return Array.from(byStudent.values())
//       .sort((a, b) => b.correctAnswers - a.correctAnswers || b.testsAttempted - a.testsAttempted)
//       .slice(0, 3)
//   } catch {
//     return []
//   }
// }

// // Fetch all public testimonials

// interface PublicReviews {
//   testimonials: Testimonial[]
//   totalRatings: number
//   averageRating: number | null
//   ratingCounts: Record<1 | 2 | 3 | 4 | 5, number>
// }

// async function getPublicReviews(): Promise<PublicReviews> {
//   try {
//     const supabase = createAdminClient()

//     const PAGE_SIZE = 1000
//     let offset = 0
//     const allReviews: FeedbackReview[] = []

//     while (true) {
//       const { data, error } = await supabase
//         .from("test_feedback")
//         .select(`
//           id,
//           rating,
//           comments,
//           created_at,
//           user:users(full_name),
//           test:tests(title)
//         `)
//         .order("created_at", { ascending: false })
//         .order("id", { ascending: false })
//         .range(offset, offset + PAGE_SIZE - 1)

//       if (error) {
//         return { testimonials: [], totalRatings: 0, averageRating: null, ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } }
//       }

//       const reviews = (data ?? []) as unknown as FeedbackReview[]

//       allReviews.push(...reviews)

//       // Stop only when all available records are fetched
//       if (reviews.length < PAGE_SIZE) {
//         break
//       }

//       offset += PAGE_SIZE
//     }

//     const ratings = allReviews
//       .map((review) => Number(review.rating))
//       .filter((rating) => Number.isFinite(rating) && rating >= 1 && rating <= 5)
//     const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
//     ratings.forEach((rating) => {
//       ratingCounts[rating as 1 | 2 | 3 | 4 | 5] += 1
//     })
//     const testimonials = allReviews.flatMap((review): Testimonial[] => {
//       const comment =
//         typeof review.comments === "string"
//           ? review.comments.trim()
//           : ""

//       if (comment.length <= 10) return []

//       const user = getRelation(review.user)
//       const test = getRelation(review.test)

//       const fullName = user?.full_name
//       const testTitle = test?.title

//       return [
//         {
//           id: review.id,
//           name: fullName
//             ? fullName.trim().split(/\s+/)[0]
//             : "CET TEST student",
//           role: testTitle
//             ? `Student review · ${testTitle}`
//             : "CET TEST student",
//           content: comment,
//           rating: Math.min(
//             5,
//             Math.max(1, Number(review.rating) || 5)
//           ),
//           datePublished: String(review.created_at).slice(0, 10),
//         },
//       ]
//     })

//     return {
//       testimonials,
//       totalRatings: ratings.length,
//       averageRating: ratings.length ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : null,
//       ratingCounts,
//     }
//   } catch (error) {
//     return { testimonials: [], totalRatings: 0, averageRating: null, ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } }
//   }
// }


// export default async function Home() {
//   const [publicReviews, dailyTopStudents] = await Promise.all([
//     getPublicReviews(),
//     getDailyTopStudents(),
//   ])
//   const { testimonials, totalRatings, averageRating, ratingCounts } = publicReviews

//   const stats = await getPublicSiteStats()
//   return (
//     <main className="min-h-screen">
//       <Navbar />

//       {/* Daily top performers are shown in the hero panel instead of a popup. */}

//       <HeroSection stats={stats} topStudents={dailyTopStudents} />

//       <ExamsSection />

//       <PreviousYearPapersPromo />

//   <AdPlacement className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />
//       <DailyQuizSection />

//       <ExamAlertsSection />

//       <StatsSection />

//       <FeaturesSection />

//       <PreparationGuide />

//       <TestSeriesSection />

//       {testimonials.length > 0 && (
//         <TestimonialsSection testimonials={testimonials} totalRatings={totalRatings} averageRating={averageRating} ratingCounts={ratingCounts} />
//       )}

//       <FAQSection />

//       <EditorialNote />

//       <CTASection stats={stats} />

//       <Footer />
//     </main>
//   )
// }


import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import StatsSection from "@/components/stats-section";
import FeaturesSection from "@/components/features-section";
import ExamsSection from "@/components/exams-section";
import PreviousYearPapersPromo from "@/components/previous-year-papers-promo";
import DailyQuizSection from "@/components/daily-quiz-section";
import TestSeriesSection from "@/components/test-series-section";
import TestimonialsSection from "@/components/testimonials-section";
import FAQSection from "@/components/faq-section";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import PreparationGuide, {
  EditorialNote,
} from "@/components/preparation-guide";
import AdPlacement from "@/components/ad-placement";
import ExamAlertsSection from "@/components/exam-alerts-section";
import type { DailyTopStudent } from "@/components/daily-top-students-popup";
import { createAdminClient } from "@/lib/supabase/server";
import { getPublicSiteStats } from "@/lib/public-site-stats";
import type { Metadata } from "next";
import type { Testimonial } from "@/components/testimonials-section";

const SITE_URL = "https://cettest.site";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  title: { absolute: "Free Mock Tests for HSSC, UKSSSC, SSC & RRB | CET TEST" },
  description:
    "Practice free mock tests for Haryana CET, HSSC, UKSSSC, SSC CGL, RRB NTPC and more. Answer reviews, previous year papers and performance analytics for government exam preparation.",
  openGraph: {
    url: SITE_URL,
    title:
      "CET TEST - Free Mock Tests for HSSC, UKSSSC, SSC & RRB Government Exams",
    description:
      "Free mock tests and study resources for Haryana CET, HSSC, SSC, Railway and Uttarakhand exams, with instant results and performance analytics.",
    type: "website",
  },
};

interface RelatedUser {
  full_name: string | null;
}

interface RelatedTest {
  title: string | null;
}

interface FeedbackReview {
  id: string;
  rating: number | null;
  comments: string | null;
  created_at: string;
  user: RelatedUser | RelatedUser[] | null;
  test: RelatedTest | RelatedTest[] | null;
}

// Get first related record safely
function getRelation<T>(relation: T | T[] | null | undefined): T | null {
  if (!relation) return null;
  return Array.isArray(relation) ? relation[0] ?? null : relation;
}

async function getDailyTopStudents(): Promise<DailyTopStudent[]> {
  try {
    const supabase = createAdminClient();
    const todayInIndia = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    const startOfDay = new Date(`${todayInIndia}T00:00:00+05:30`);
    const startOfTomorrow = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000);

    const { data, error } = await supabase
      .from("test_results")
      .select("user_id, correct_answers, created_at, user:users(full_name)")
      .gte("created_at", startOfDay.toISOString())
      .lt("created_at", startOfTomorrow.toISOString())
      .not("user_id", "is", null);

    if (error || !data) return [];

    const byStudent = new Map<string, DailyTopStudent>();
    for (const result of data as Array<{
      user_id: string;
      correct_answers: number;
      user: RelatedUser | RelatedUser[] | null;
    }>) {
      const user = getRelation(result.user);
      if (!user?.full_name) continue;
      const existing = byStudent.get(result.user_id);
      if (existing) {
        existing.correctAnswers += Number(result.correct_answers) || 0;
        existing.testsAttempted += 1;
      } else {
        byStudent.set(result.user_id, {
          name: user.full_name.trim().split(/\s+/)[0] || "CET TEST student",
          correctAnswers: Number(result.correct_answers) || 0,
          testsAttempted: 1,
        });
      }
    }

    return Array.from(byStudent.values())
      .sort(
        (a, b) =>
          b.correctAnswers - a.correctAnswers ||
          b.testsAttempted - a.testsAttempted
      )
      .slice(0, 3);
  } catch {
    return [];
  }
}

interface PublicReviews {
  testimonials: Testimonial[];
  totalRatings: number;
  averageRating: number | null;
  ratingCounts: Record<1 | 2 | 3 | 4 | 5, number>;
}

async function getPublicReviews(): Promise<PublicReviews> {
  try {
    const supabase = createAdminClient();

    const PAGE_SIZE = 1000;
    let offset = 0;
    const allReviews: FeedbackReview[] = [];

    while (true) {
      const { data, error } = await supabase
        .from("test_feedback")
        .select(
          `
          id,
          rating,
          comments,
          created_at,
          user:users(full_name),
          test:tests(title)
        `
        )
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .range(offset, offset + PAGE_SIZE - 1);

      if (error) {
        return {
          testimonials: [],
          totalRatings: 0,
          averageRating: null,
          ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        };
      }

      const reviews = (data ?? []) as unknown as FeedbackReview[];
      allReviews.push(...reviews);

      if (reviews.length < PAGE_SIZE) break;
      offset += PAGE_SIZE;
    }

    const ratings = allReviews
      .map((review) => Number(review.rating))
      .filter((rating) => Number.isFinite(rating) && rating >= 1 && rating <= 5);
    const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    ratings.forEach((rating) => {
      ratingCounts[rating as 1 | 2 | 3 | 4 | 5] += 1;
    });

    const testimonials = allReviews.flatMap((review): Testimonial[] => {
      const comment =
        typeof review.comments === "string" ? review.comments.trim() : "";
      if (comment.length <= 10) return [];

      const user = getRelation(review.user);
      const test = getRelation(review.test);
      const fullName = user?.full_name;
      const testTitle = test?.title;

      return [
        {
          id: review.id,
          name: fullName ? fullName.trim().split(/\s+/)[0] : "CET TEST student",
          role: testTitle ? `Student review · ${testTitle}` : "CET TEST student",
          content: comment,
          rating: Math.min(5, Math.max(1, Number(review.rating) || 5)),
          datePublished: String(review.created_at).slice(0, 10),
        },
      ];
    });

    return {
      testimonials,
      totalRatings: ratings.length,
      averageRating: ratings.length
        ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
        : null,
      ratingCounts,
    };
  } catch {
    return {
      testimonials: [],
      totalRatings: 0,
      averageRating: null,
      ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    };
  }
}

// ============================================
// STATIC FAQ CONTENT (must match visible FAQSection)
// Update both together to keep schema valid.
// ============================================
const HOMEPAGE_FAQS = [
  {
    q: "What exams does CET TEST cover?",
    a: "CET TEST offers government-exam preparation resources, including topic guides, mock tests, answer reviews, and study materials for Haryana CET, HSSC, SSC, Railway and Uttarakhand exams.",
  },
  {
    q: "How do the mock tests work?",
    a: "Our mock tests are grouped by exam and show their questions and time limits before you start. After submitting a free test, you can review which answers were correct, which were incorrect, and any available explanations. Always verify exam rules against the latest official notification.",
  },
  {
    q: "Is CET TEST mobile friendly?",
    a: "Yes! Our platform is fully responsive and optimized for all devices. You can practice tests, review solutions, and track your progress seamlessly on your smartphone, tablet, or computer.",
  },
  {
    q: "Which exam categories are available?",
    a: "We cover multiple exam categories including Haryana Exams (CET, Police, Group D), SSC Exams (CGL, CHSL, MTS, GD), Railway Exams (NTPC, Group D, ALP), and Uttarakhand Exams (UKPSC, UKSSSC).",
  },
  {
    q: "Are the tests really free?",
    a: "Free mock tests and study resources are available; some tests require a free account. You can preview available tests and their duration before starting.",
  },
] as const;

// ============================================
// HOMEPAGE
// ============================================
export default async function Home() {
  const [publicReviews, dailyTopStudents] = await Promise.all([
    getPublicReviews(),
    getDailyTopStudents(),
  ]);
  const { testimonials, totalRatings, averageRating, ratingCounts } =
    publicReviews;

  const stats = await getPublicSiteStats();

  // ============================================
  // PAGE-LEVEL STRUCTURED DATA
  // Kept in <body> to mirror layout approach and avoid
  // hydration disruption from head-injected scripts.
  // ============================================

  // 1) FAQPage — for AEO / "People Also Ask"
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  // 2) AggregateRating — star rich snippet
  // Only emitted when we actually have ratings displayed.
  const ratingSchema =
    totalRatings > 0 && averageRating
      ? {
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "@id": `${SITE_URL}/#organization`,
          name: "CET TEST",
          url: SITE_URL,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(averageRating.toFixed(2)),
            ratingCount: totalRatings,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : null;

  // 3) Review schema (top 10 testimonials only, to keep payload small)
  const reviewSchema =
    testimonials.length > 0 && averageRating
      ? {
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "@id": `${SITE_URL}/#organization-reviews`,
          name: "CET TEST",
          url: SITE_URL,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(averageRating.toFixed(2)),
            ratingCount: totalRatings,
            bestRating: 5,
            worstRating: 1,
          },
          review: testimonials.slice(0, 10).map((t) => ({
            "@type": "Review",
            author: { "@type": "Person", name: t.name },
            datePublished: t.datePublished,
            reviewBody: t.content,
            reviewRating: {
              "@type": "Rating",
              ratingValue: t.rating,
              bestRating: 5,
              worstRating: 1,
            },
            itemReviewed: {
              "@type": "EducationalOrganization",
              name: "CET TEST",
            },
          })),
        }
      : null;

  // 4) HowTo schema — mirrors the visible "practice cycle"
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to prepare for HSSC, UKSSSC, SSC and RRB exams on CET TEST",
    description:
      "A four-step practice cycle to prepare for government competitive exams: choose a test, attempt carefully, review performance, and repeat with purpose.",
    totalTime: "PT30M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Choose a test",
        text: "Select an exam or topic that matches your current study goal from the live mock-test directory.",
        url: `${SITE_URL}/exams`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Attempt carefully",
        text: "Practise with timed questions and read the explanation after submitting.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Review performance",
        text: "Use accuracy and time indicators to find topics that need attention.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Repeat with purpose",
        text: "Return to difficult topics and measure progress through another attempt.",
      },
    ],
  };

  // 5) Quiz schema — describes the daily AI-powered quiz entry point.
  // Question text is intentionally generic here because the actual
  // question is randomized client-side; the schema signals intent only.
  const quizSchema = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: "AI-Powered Daily Quiz for Government Exams",
    description:
      "India-focused daily quiz on Current Affairs, Reasoning, Mathematics and General Knowledge for HSSC, UKSSSC, SSC and RRB aspirants.",
    educationalLevel: "Competitive exam preparation",
    learningResourceType: "Quiz",
    inLanguage: ["en-IN", "hi-IN"],
    about: [
      "Current Affairs",
      "Reasoning",
      "Mathematics",
      "General Knowledge",
    ],
    isPartOf: { "@id": `${SITE_URL}/#website` },
    provider: { "@id": `${SITE_URL}/#organization` },
    hasPart: {
      "@type": "Question",
      eduQuestionType: "Multiple choice",
      learningResourceType: "Practice problem",
      name: "Daily practice question",
      text: "Attempt the daily quiz to test current affairs, reasoning, mathematics and general knowledge.",
      suggestedAnswer: {
        "@type": "Answer",
        text: "Visit the daily quiz section to attempt the current question.",
      },
    },
  };

  return (
    <main className="min-h-screen">
      {/* ===== PAGE-LEVEL STRUCTURED DATA ===== */}
      <script
        id="structured-data-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      {ratingSchema && (
        <script
          id="structured-data-rating"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ratingSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}
      {reviewSchema && (
        <script
          id="structured-data-review"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(reviewSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <script
        id="structured-data-howto"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        id="structured-data-quiz"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(quizSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* Daily top performers are shown in the hero panel instead of a popup. */}
      <HeroSection stats={stats} topStudents={dailyTopStudents} />

      <ExamsSection />

      <PreviousYearPapersPromo />

      <AdPlacement className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />
      <DailyQuizSection />

      <ExamAlertsSection />

      <StatsSection />

      <FeaturesSection />

      <PreparationGuide />

      <TestSeriesSection />

      {testimonials.length > 0 && (
        <TestimonialsSection
          testimonials={testimonials}
          totalRatings={totalRatings}
          averageRating={averageRating}
          ratingCounts={ratingCounts}
        />
      )}

      <FAQSection />

      <EditorialNote />

      <CTASection stats={stats} />

      <Footer />
    </main>
  );
}