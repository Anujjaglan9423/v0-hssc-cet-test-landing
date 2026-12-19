"use client"


import { useCallback, useEffect, useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import AgencyLogo from "@/components/agency-logo"
import Link from "next/link"
import { categorySeo, categoryFaqs, categoryMatches, type TabKey } from "./category-seo"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileQuestion,
  Info,
  LockKeyhole,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react"
import { supabase } from "@/lib/supabase"
import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"
import GuestPractice from "@/components/guest-practice"
import MockTestLearningGuide from "@/components/mock-test-learning-guide"

type Category = {
  id: string
  name: string
  slug: string
  description: string | null
}

type Exam = {
  id: string
  category_id: string
  name: string
  slug: string
  description: string | null
}

type MockTest = {
  id: string
  exam_id: string
  title: string
  duration: number | null
  total_questions: number | null
  created_at: string | null
}

const TABS: {
  key: TabKey
  title: string
  subtitle: string
  shortName: string
  image: string
  heading: string
}[] = [
  {
    key: "haryana",
    title: "Haryana",
    subtitle: "HSSC / CET",
    shortName: "HSSC",
    image: "/exam-logos/hssc.svg",
    heading: "Haryana government exam mock tests",
  },
  {
    key: "uttarakhand",
    title: "Uttarakhand",
    subtitle: "UKSSSC",
    shortName: "UKSSSC",
    image: "/exam-logos/uksssc.svg",
    heading: "Uttarakhand government exam mock tests",
  },
  {
    key: "ssc",
    title: "SSC Exams",
    subtitle: "CGL / CHSL / MTS",
    shortName: "SSC",
    image: "/exam-logos/ssc.svg",
    heading: "SSC government exam mock tests",
  },
  {
    key: "railway",
    title: "Railway Exams",
    subtitle: "RRB / NTPC / Group D",
    shortName: "RRB",
    image: "/exam-logos/railway.svg",
    heading: "Railway RRB mock tests",
  },
  {
    key: "bank",
    title: "Banking",
    subtitle: "IBPS / SBI / RBI",
    shortName: "BANK",
    image: "/exam-logos/bank.svg",
    heading: "Banking exam mock tests",
  },
]

function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="relative block w-full sm:w-72">
      <span className="sr-only">Search mock tests</span>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search tests or exam name"
        className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
      />
    </label>
  )
}

function LoadingCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-busy="true" aria-label="Loading mock tests">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="animate-pulse rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 h-5 w-24 rounded bg-muted" />
          <div className="mb-2 h-6 w-4/5 rounded bg-muted" />
          <div className="h-4 w-3/5 rounded bg-muted" />
          <div className="mt-7 h-11 rounded-lg bg-muted" />
        </div>
      ))}
    </div>
  )
}

function Notice({ title, message, retry }: { title: string; message: string; retry?: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
      <FileQuestion aria-hidden="true" className="mx-auto mb-3 h-9 w-9 text-muted-foreground" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">{message}</p>
      {retry && (
        <button type="button" onClick={retry} className="cursor-pointer mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-muted">
          <RotateCcw aria-hidden="true" className="h-4 w-4" /> Try again
        </button>
      )}
    </div>
  )
}

const faqs = [
  {
    question: "Are CET TEST mock tests free?",
    answer: "Yes. The first mock test in each exam section is available without signing up. You can create a free account to access the remaining tests; no payment is required.",
  },
  {
    question: "How do I find mock tests for my exam?",
    answer: "Switch between Haryana, Uttarakhand, SSC, Railway and Banking at the top of the page. You can then filter by a specific exam or search the available tests.",
  },
  {
    question: "Can I start a test without creating an account?",
    answer: "Yes. Pick a category and start a test labelled Free test. Additional tests require a free CET TEST account.",
  },
  {
    question: "Are these official government examination papers?",
    answer: "No. CET TEST is an independent exam preparation platform. Mock tests are practice materials; consult the relevant recruitment board for official exam notifications and patterns.",
  },
]

export default function MockTestClient({ guide, initialCategories = [], initialKey = "haryana", categoryPage = false, initialExams = [], initialTests = [] }: { guide?: React.ReactNode; initialCategories?: Category[]; initialKey?: TabKey; categoryPage?: boolean; initialExams?: Exam[]; initialTests?: MockTest[] }) {
  const router = useRouter()
  const activeKey = initialKey
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [exams, setExams] = useState<Exam[]>(initialExams)
  const [tests, setTests] = useState<MockTest[]>(initialTests)
  const [selectedExamId, setSelectedExamId] = useState("all")
  const [search, setSearch] = useState("")
  const [visibleCount, setVisibleCount] = useState(12)
  const [loading, setLoading] = useState(initialTests.length === 0)
  const [loadingCategories, setLoadingCategories] = useState(initialCategories.length === 0)
  const [categoryError, setCategoryError] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)
  const [completed, setCompleted] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("mock_tests_taken")
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          setCompleted(Object.fromEntries(Object.entries(parsed).map(([key, value]) => [key, Boolean(value)])))
        }
      }
    } catch { /* Local progress is optional. */ }
  }, [])

  // Keep the existing server-provided Supabase categories. Retry in the client only
  // when server fetching was unavailable, without inventing category IDs.
  useEffect(() => {
    if (initialCategories.length > 0) return
    let active = true
    async function getCategories() {
      setLoadingCategories(true)
      try {
        const { data, error: dbError } = await supabase
          .from("exam_categories")
          .select("id,name,slug,description")
          .eq("is_active", true)
          .order("display_order", { ascending: true })
        if (dbError) throw dbError
        if (active) {
          setCategories((data ?? []) as Category[])
          setCategoryError(null)
        }
      } catch (err) {
        console.error("Unable to load exam categories", err)
        if (active) setCategoryError("Exam categories could not be loaded. Please try again.")
      } finally {
        if (active) setLoadingCategories(false)
      }
    }
    void getCategories()
    return () => { active = false }
  }, [initialCategories, reload])

  const selectedCategories = useMemo(
    () => categories.filter((item) => categoryMatches(item, activeKey)),
    [categories, activeKey],
  )
  const categoryIds = useMemo(() => selectedCategories.map((item) => item.id), [selectedCategories])

  useEffect(() => {
    let active = true
    setError(null)
    setLoading(true)

    if (categoryIds.length === 0) {
      setLoading(false)
      return () => { active = false }
    }

    async function fetchSelectedTests() {
      try {
        const { data: examData, error: examError } = await supabase
          .from("exams")
          .select("id,category_id,name,slug,description")
          .in("category_id", categoryIds)
          .order("display_order", { ascending: true })
        if (examError) throw examError

        const availableExams = (examData ?? []) as Exam[]
        if (!active) return
        setExams(availableExams)
        if (availableExams.length === 0) {
          setTests([])
          return
        }

        const examIds = availableExams.map((item) => item.id)
        const allTests: MockTest[] = []
        // Fetch in pages: Supabase often caps a response at 1,000 rows.
        for (let offset = 0; offset < 10000; offset += 500) {
          const { data, error: testError } = await supabase
            .from("tests")
            .select("id,exam_id,title,duration,total_questions,created_at")
            .in("exam_id", examIds)
            .eq("is_active", true)
            .order("created_at", { ascending: true })
            .order("id", { ascending: true })
            .range(offset, offset + 499)
          if (testError) throw testError
          if (!active) return
          allTests.push(...((data ?? []) as MockTest[]))
          if (!data || data.length < 500) break
        }
        if (active) setTests(allTests)
      } catch (err) {
        console.error("Unable to load mock tests", err)
        if (active) setError("The tests for this category couldn't be loaded. Please try again.")
      } finally {
        if (active) setLoading(false)
      }
    }
    void fetchSelectedTests()
    return () => { active = false }
  }, [categoryIds, reload])

  const switchCategory = (key: TabKey) => router.push(`/mock-test/${key}`)

  const currentTab = TABS.find((tab) => tab.key === activeKey) ?? TABS[0]
  const examLookup = useMemo(() => new Map(exams.map((item) => [item.id, item])), [exams])
  const freeTestIds = useMemo(() => {
    // Tests arrive in oldest-first order. Exactly the first test per exam is public.
    const seenExamIds = new Set<string>()
    const freeIds = new Set<string>()
    for (const item of tests) {
      if (!seenExamIds.has(item.exam_id)) {
        seenExamIds.add(item.exam_id)
        freeIds.add(item.id)
      }
    }
    return freeIds
  }, [tests])
  const displayedTests = useMemo(() => {
    const query = search.toLowerCase().trim()
    return tests.filter((item) => {
      if (selectedExamId !== "all" && item.exam_id !== selectedExamId) return false
      const examName = examLookup.get(item.exam_id)?.name ?? ""
      return !query || `${item.title} ${examName}`.toLowerCase().includes(query)
    })
  }, [tests, search, selectedExamId, examLookup])
  const shownTests = [...displayedTests].sort((a, b) => Number(freeTestIds.has(b.id)) - Number(freeTestIds.has(a.id))).slice(0, visibleCount)
  const retry = useCallback(() => setReload((value) => value + 1), [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <FooterLinkNavbar />
      <main id="main-content">
        <section className="border-b border-border/70 bg-gradient-to-b from-primary/[0.055] via-background to-background px-4 pb-10 pt-28 sm:px-6 md:pb-12 md:pt-36">
          <div className="mx-auto max-w-6xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary">
              <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" /> Free government exam practice
            </span>
            <h1 className="mt-5 max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {categoryPage ? categorySeo[activeKey].title : "Free mock tests for HSSC, UKSSSC, SSC, RRB & Banking"}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
              {categoryPage ? categorySeo[activeKey].description : "Choose your exam board, find an available test and start practicing. Try 10 guest questions without signup, or browse the full test catalog. The first available test per exam is free without signup; other tests require a free account."}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5"><Check aria-hidden="true" className="h-4 w-4 text-emerald-600" /> Guest practice without login</span>
              <span className="inline-flex items-center gap-1.5"><Check aria-hidden="true" className="h-4 w-4 text-emerald-600" /> No paid subscription</span>
              <span className="inline-flex items-center gap-1.5"><Check aria-hidden="true" className="h-4 w-4 text-emerald-600" /> Mobile-friendly practice</span>
            </div>
          </div>
        </section>

        <section id="exam-categories" className="scroll-mt-24 px-4 pb-14 pt-8 sm:px-6 md:pb-20 md:pt-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-5">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-primary">Select your exam category</p>
              <h2 className="text-xl font-bold sm:text-2xl">Which exam are you preparing for?</h2>
            </div>

          <div
  className="w-full min-w-0 overflow-x-auto overscroll-x-contain scroll-smooth px-1 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
  role="group" aria-label="Exam categories"
>
  <div
    role="tablist"
    aria-label="Choose examination category"
    className="flex w-max min-w-full items-stretch gap-4"
  >
    {TABS.map((tab, index) => {
      const isSelected = tab.key === activeKey

      return (
        <Link
          href={`/mock-test/${tab.key}`}
          id={`exam-tab-${tab.key}`}
          key={tab.key}
          role="tab"
          tabIndex={isSelected ? 0 : -1}
          aria-selected={isSelected}
          aria-controls="mock-test-results"
          onKeyDown={(event) => {
            if (
              !["ArrowRight", "ArrowLeft", "Home", "End"].includes(
                event.key
              )
            ) {
              return
            }

            event.preventDefault()

            const nextIndex =
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? TABS.length - 1
                  : (index +
                      (event.key === "ArrowRight"
                        ? 1
                        : TABS.length - 1)) %
                    TABS.length

            const key = TABS[nextIndex].key

            switchCategory(key)

            const nextTab = document.getElementById(
              `exam-tab-${key}`
            )

            nextTab?.focus()

            nextTab?.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
              inline: "nearest",
            })
          }}
          className="cursor-pointer group relative block w-max min-w-[260px] shrink-0 rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-w-[280px]"
        >
          <Card
            className={`h-full w-full gap-0 overflow-hidden rounded-2xl py-0 transition-all duration-200 ${
              isSelected
                ? "border-primary bg-primary/10 ring-1 ring-primary"
                : "border-border bg-card hover:border-primary/40 hover:shadow-md"
            }`}
          >
            <CardContent className="flex min-h-[108px] items-center gap-4 p-5">

              {/* Agency Logo */}
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-sm ring-1 ring-slate-100">
                <AgencyLogo fallback={tab.image} />
              </span>

              {/* Category Details */}
              <span className="flex-1">
                <span
                  className={`block whitespace-nowrap text-base font-bold leading-6 transition-colors ${
                    isSelected
                      ? "text-primary"
                      : "text-foreground group-hover:text-primary"
                  }`}
                >
                  {tab.title}
                </span>

                <span className="mt-1.5 block whitespace-nowrap text-xs font-medium leading-5 text-muted-foreground">
                  {tab.subtitle}
                </span>
              </span>

            </CardContent>
          </Card>

          {/* Selected Tab Indicator */}
          {/* {isSelected && (
            <span
              aria-hidden="true"
              className="absolute inset-x-5 bottom-0 h-[3px] rounded-t-full bg-primary"
            />
          )} */}
        </Link>
      )
    })}
  </div>
</div>

            <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4"><a href="#guest-practice" className="font-semibold text-primary underline">Try 10 guest questions with explanations</a> <span className="text-sm text-muted-foreground">— no login required.</span></div>
            <section id="mock-test-results" role="tabpanel" aria-labelledby={`exam-tab-${activeKey}`} className="mt-7 rounded-2xl border border-border bg-card/60 p-4 sm:p-6">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">Available practice sets</p>
                  <h2 className="text-xl font-bold sm:text-2xl">{currentTab.heading}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Only {currentTab.title} tests appear in this section.</p>
                </div>
                {!loading && !error && (
                  <span className="inline-flex w-fit rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    {displayedTests.length} {displayedTests.length === 1 ? "test" : "tests"}
                  </span>
                )}
              </div>

              {!loadingCategories && !categoryError && categoryIds.length > 0 && !error && (
                <div className="mt-6 flex flex-col gap-4 border-t border-border pt-5">
                  {exams.length > 0 && (
                    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by exam section">
                      <button
                        type="button"
                        aria-pressed={selectedExamId === "all"}
                        onClick={() => { setSelectedExamId("all"); setVisibleCount(12) }}
                        className={`cursor-pointer min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${selectedExamId === "all" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/40"}`}
                      >All {currentTab.title} tests</button>
                      {exams.map((exam) => (
                        <button
                          key={exam.id}
                          type="button"
                          aria-pressed={selectedExamId === exam.id}
                          onClick={() => { setSelectedExamId(exam.id); setVisibleCount(12) }}
                          className={`cursor-pointer min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${selectedExamId === exam.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/40"}`}
                        >{exam.name}</button>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-xs text-muted-foreground sm:text-sm">Choose a test below. Search by title or filter by exam.</p>
                    <SearchInput value={search} onChange={(value) => { setSearch(value); setVisibleCount(12) }} />
                  </div>
                </div>
              )}

              <div className="mt-6" aria-live="polite">
                {loadingCategories ? (
                  <LoadingCards />
                ) : categoryError ? (
                  <Notice title="Unable to load categories" message={categoryError} retry={retry} />
                ) : categoryIds.length === 0 ? (
                  <Notice title={`${currentTab.title} category is not available`} message="No published catalog is available for this category right now. Try the guest practice below or check back later." retry={retry} />
                ) : error ? (
                  <Notice title="Unable to load tests" message={error} retry={retry} />
                ) : loading && shownTests.length === 0 ? (
                  <LoadingCards />
                ) : shownTests.length > 0 ? (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {shownTests.map((test) => {
                        const testExam = examLookup.get(test.exam_id)
                        const isFree = freeTestIds.has(test.id)
                        const isTaken = isFree && Boolean(completed[`${selectedCategories.find((category) => category.id === testExam?.category_id)?.slug ?? ""}-${testExam?.slug ?? ""}`])
                        return (
                          <Card key={test.id} className="h-full gap-0 rounded-2xl bg-background py-0 transition-all hover:border-primary/25 hover:shadow-md"><CardContent className="flex h-full flex-col p-5">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                              <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">{testExam?.name ?? "Practice"}</span>
                              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${isFree ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300"}`}>
                                {isFree ? <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" /> : <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5" />}
                                {isFree ? "Free test" : "Free signup required"}
                              </span>
                            </div>
                            <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-6">{test.title}</h3>
                            <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-4 text-xs text-muted-foreground sm:text-sm">
                              <span className="inline-flex items-center gap-1.5"><FileQuestion aria-hidden="true" className="h-4 w-4" />{test.total_questions ?? "—"} questions</span>
                              <span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden="true" className="h-4 w-4" />{test.duration ?? "—"} min</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => router.push(isFree ? `/mock-test-attempt/${test.id}` : "/signup")}
                              className={`cursor-pointer mt-auto flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${isFree ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border bg-muted/40 hover:bg-muted"}`}
                              style={{ marginTop: "1.25rem" }}
                            >
                              {isFree ? <Play aria-hidden="true" className="h-4 w-4" /> : <LockKeyhole aria-hidden="true" className="h-4 w-4" />}
                              {isFree ? (isTaken ? "Open test again" : "Start free test") : "Create free account"}
                              <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </button>
                          </CardContent></Card>
                        )
                      })}
                    </div>
                    {displayedTests.length > visibleCount && (
                      <div className="mt-6 text-center">
                        <button type="button" onClick={() => setVisibleCount((count) => count + 12)} className="cursor-pointer min-h-11 rounded-xl border border-border bg-background px-6 py-2 text-sm font-semibold hover:bg-muted">
                          Show more tests ({displayedTests.length - visibleCount} remaining)
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <Notice
                    title={search.trim() ? "No matching tests" : "No mock tests available yet"}
                    message={search.trim() ? "Try changing your search or the exam filter." : "There are no published tests for this category in the database. Please choose another category."}
                  />
                )}
              </div>
            </section>

            <nav aria-label="Related exam preparation guides" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-border bg-muted/30 p-4 text-sm">
              <strong className="text-foreground">Exam preparation guides:</strong>
              <Link href="/exams/haryana" className="cursor-pointer text-primary hover:underline">Haryana <ChevronRight aria-hidden="true" className="inline h-3 w-3" /></Link>
              <Link href="/exams/uksssc" className="cursor-pointer text-primary hover:underline">UKSSSC <ChevronRight aria-hidden="true" className="inline h-3 w-3" /></Link>
              <Link href="/exams/ssc" className="cursor-pointer text-primary hover:underline">SSC <ChevronRight aria-hidden="true" className="inline h-3 w-3" /></Link>
              <Link href="/exams/railway" className="cursor-pointer text-primary hover:underline">Railway <ChevronRight aria-hidden="true" className="inline h-3 w-3" /></Link>
            </nav>
            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-muted-foreground"><Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /> CET TEST is an independent exam preparation website, not an official government recruitment portal.</p>
          </div>
        </section>

        <section className="border-y border-border/70 bg-muted/30 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-primary">Simple process</p>
            <h2 className="text-2xl font-bold">How CET TEST works</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                { icon: Target, title: "Choose your category", description: "Switch between Haryana, Uttarakhand, SSC, Railway and Banking." },
                { icon: BookOpen, title: "Find a mock test", description: "Use the exam filters or search to find practice sets." },
                { icon: TrendingUp, title: "Start practicing", description: "Take your first free test; create a free account for additional tests." },
              ].map((step) => (
                <Card key={step.title} className="gap-0 rounded-xl py-0"><CardContent className="p-5">
                  <step.icon aria-hidden="true" className="mb-3 h-5 w-5 text-primary" />
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
                </CardContent></Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 rounded-2xl border border-border p-6 md:flex-row md:items-center">
            <div>
              <ShieldCheck aria-hidden="true" className="mb-2 h-6 w-6 text-primary" />
              <h2 className="text-xl font-bold">More practice, no paid subscription</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Create a free account to access additional tests in your exam section.</p>
            </div>
            <Link href="/signup" className="cursor-pointer inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Sign up for free <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
        </section>

        {categoryPage && <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6"><h2 className="text-xl font-bold">Preparation guide</h2><p className="mt-3 leading-7 text-muted-foreground">{categorySeo[activeKey].focus} Common preparation areas include {categorySeo[activeKey].topics}. Review incorrect answers after each practice session and repeat weak topics.</p><p className="mt-3 text-sm text-muted-foreground">Available tests are shown above; subject and post coverage depends on the current test library.</p></section>}
        {/* Retain the original educational guide: useful for learners and AdSense content depth. */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6"><GuestPractice category={activeKey} /></div>
        <MockTestLearningGuide category={categoryPage ? activeKey : undefined} />

        <section className="border-t border-border bg-muted/20 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-2xl font-bold">Mock test FAQs</h2>
            <div className="space-y-3">
              {(categoryPage ? categoryFaqs(activeKey) : faqs).map((faq) => (
                <details key={faq.question} className="group rounded-xl border border-border bg-card px-5 py-4">
                  <summary className="cursor-pointer text-sm font-semibold">{faq.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="px-4 py-12 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 rounded-xl border border-border p-6 sm:flex-row sm:items-center">
            <div><h2 className="text-xl font-bold">Ready to practice?</h2><p className="mt-1 text-sm text-muted-foreground">Select an exam above and start with a free mock test.</p></div>
            <a href="#exam-categories" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Browse mock tests <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
          </div>
        </section>
        {guide}
      </main>
      <FooterLinkFooter />
    </div>
  )
}

