import BatchThreeStudyNotes from "@/components/batch-three-study-notes"

import FooterLinkNavbar from "@/components/footer-link-navbar"
import FooterLinkFooter from "@/components/footer-link-footer"
import Link from "next/link"
import CurrentAffairsTopics from "@/components/current-affairs-topics"
import {
    BookOpen,
    Calendar,
    ChevronRight,
    Layers,
    Newspaper,
    Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"

/** The only published month represented on this landing page. */
const septemberDigest = {
    title: "September 2026",
    url: "/current-affairs/september-2026",
    description: "September 2026 current affairs study notes, topic-wise revision and MCQs for HSSC CET, SSC, UKSSSC and other government exams.",
    topics: ["Polity", "Nation & States", "Economic Scenario", "International Relations", "Environment", "Science & Technology"],
}

export default function CurrentAffairsPage() {
    return (
        <div className="min-h-screen bg-background">
            <FooterLinkNavbar />
            <main id="main-content" lang="en">

            {/* Current affairs collections and state-wise study resources. */}
            <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background px-4 pb-16 pt-28 sm:px-6 lg:px-8 md:pb-20 md:pt-36">
                <div className="pointer-events-none absolute hidden md:block left-10 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
                <div className="pointer-events-none absolute hidden md:block bottom-10 right-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative z-10 mx-auto max-w-5xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                        <Sparkles className="h-4 w-4" />
                        Current Affairs Study Hub
                    </div>
                    <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                        Current Affairs <span className="text-primary">2026</span> for Competitive Exams
                    </h1>
                    <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                        Explore bilingual, exam-oriented current affairs <strong className="text-foreground">by topic</strong> or
                        read the <strong className="text-foreground">September 2026</strong> monthly digest.
                        Study notes and practice MCQs for HSSC CET, UKSSSC, SSC and other competitive exams.
                    </p>
                    <p lang="hi" className="mx-auto mb-6 max-w-3xl text-muted-foreground">HSSC CET, UKSSSC और SSC के लिए विषयवार द्विभाषी नोट्स, सितंबर का राष्ट्रीय संकलन और उत्तराखंड के महीनेवार अभ्यास प्रश्न पढ़ें।</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button asChild size="lg" className="cursor-pointer gap-2">
                            <a href="#by-topic"><Layers className="h-4 w-4" aria-hidden="true" /> Browse by Topic
                                <ChevronRight className="h-4 w-4" aria-hidden="true" /></a>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="cursor-pointer gap-2">
                            <a href="#september-2026"><Calendar className="h-4 w-4" aria-hidden="true" /> September 2026</a>
                        </Button>
                    </div>
                </div>
            </section>

            <section id="uttarakhand-current-affairs" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <Link href="/current-affairs/uttarakhand-current-affairs-2026" className="block rounded-2xl border bg-card p-6 transition-colors hover:bg-muted/40">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-primary">State-wise exam preparation / राज्यवार परीक्षा तैयारी</p>
                            <h2 className="mt-2 text-xl font-bold sm:text-2xl">Uttarakhand Current Affairs 2026</h2>
                            <p lang="hi" className="mt-1 font-medium">उत्तराखंड करेंट अफेयर्स 2026</p>
                            <p className="mt-2 text-sm text-muted-foreground">January–October · 300 bilingual MCQs · Answers and explanations</p>
                        </div>
                        <ChevronRight className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                    </div>
                </Link>
            </section>

            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <BatchThreeStudyNotes studyKey="current-affairs" />
            </div>

            <CurrentAffairsTopics />

            {/* September 2026 is the only monthly digest shown. */}
            <section id="september-2026" className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 flex flex-wrap items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2">
                            <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold">September 2026 Current Affairs</h2>
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            Available
                        </span>
                    </div>
                    <Link
                        href={septemberDigest.url}
                        className="group block max-w-3xl rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        <div className="overflow-hidden rounded-2xl border bg-card shadow-lg transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-xl">
                            <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-primary to-primary/80 p-5 text-white">
                                <div>
                                    <h3 className="text-2xl font-bold">{septemberDigest.title}</h3>
                                    <p className="mt-1 text-sm text-white/80">Monthly Current Affairs Digest</p>
                                </div>
                                <Newspaper className="h-8 w-8 shrink-0 text-white/80" />
                            </div>
                            <div className="p-6">
                                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                                    {septemberDigest.description}
                                </p>
                                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Topics covered</h4>
                                <div className="mb-6 flex flex-wrap gap-2">
                                    {septemberDigest.topics.map((topic) => (
                                        <span key={topic} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-blue-700 dark:text-blue-300">
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between gap-3 border-t pt-4">
                                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <BookOpen className="h-4 w-4" /> Notes and practice questions
                                    </span>
                                    <span className="flex items-center gap-1 text-sm font-semibold text-primary group-hover:underline">
                                        Read September Digest <ChevronRight className="h-4 w-4" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            </section>

            </main>
            <FooterLinkFooter />
        </div>
    )
}

