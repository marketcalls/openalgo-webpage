import Link from "next/link";
import { ArrowRight, Bot } from "lucide-react";
import LocalizedCourseHome from "@/components/course/LocalizedCourseHome";
import AgenticCourseCrossLink from "@/components/course/AgenticCourseCrossLink";

import { CHAPTERS, PARTS, SERIES_SUB, TAG_CLASS } from "@/lib/agenticAiTradingDeskCurriculum";

const COURSE_LD = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Agentic AI for Finance — Part 2: Your Digital Trading Desk",
  description: SERIES_SUB,
  url: "https://openalgo.in/agentic-ai-trading-desk",
  provider: { "@type": "Organization", name: "OpenAlgo", sameAs: "https://openalgo.in" },
  isAccessibleForFree: true,
  inLanguage: "en",
  numberOfCredits: CHAPTERS.length,
};

export const metadata = {
  title: "Agentic AI for Finance — Part 2: Your Digital Trading Desk | OpenAlgo",
  description: SERIES_SUB,
  alternates: { canonical: "/agentic-ai-trading-desk" },
};

export default function AgenticAiTradingDeskPage() {
  return (
    <>
    <LocalizedCourseHome course="agentic-ai-trading-desk" parts={PARTS} tagClass={TAG_CLASS}>
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSE_LD) }}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 obsidian-grid" aria-hidden="true" />
        <div
          className="glow-orb"
          style={{ width: 420, height: 420, top: -120, right: -60, background: "hsl(221 83% 53% / 0.16)" }}
          aria-hidden="true"
        />
        <div
          className="glow-orb"
          style={{ width: 360, height: 360, bottom: -140, left: -80, background: "hsl(220 100% 84% / 0.14)" }}
          aria-hidden="true"
        />
        <div className="relative px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
          <span className="reveal reveal-1 inline-flex items-center gap-2 rounded-full border border-border surface-low px-4 py-1.5 font-label text-xs tracking-wide text-on-surface-variant">
            <Bot className="h-3.5 w-3.5 text-tertiary" />
            {CHAPTERS.length} chapters &middot; 22 study cards &middot; real NSE data &middot; zero heavy coding
          </span>
          <h1 className="reveal reveal-2 mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-on-surface">
            Agentic AI for Finance &mdash;{" "}
            <span className="text-on-surface">Part 2: Your Digital Trading Desk</span>
          </h1>
          <p className="reveal reveal-3 mt-5 max-w-2xl text-lg text-on-surface-variant">
            {SERIES_SUB}
          </p>
          <div className="reveal reveal-4 mt-8 flex flex-wrap gap-3">
            <Link
              href="/agentic-ai-trading-desk/ai-fundamental-analysis"
              className="inline-flex items-center gap-2 rounded-xl gradient-cta px-6 py-3 font-medium text-primary-foreground hover-lift"
            >
              Start Chapter 1 <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#modules"
              className="inline-flex items-center rounded-xl border border-border surface-low px-6 py-3 font-medium text-on-surface hover:surface-container transition-colors"
            >
              Browse all chapters
            </a>
          </div>
          <div className="reveal reveal-5 mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {[
              [String(CHAPTERS.length), "Chapters"],
              ["11", "Syllabus Modules"],
              ["22", "Study Cards"],
              ["10", "Capstones"],
            ].map(([v, k]) => (
              <div key={k}>
                <div className="text-on-surface text-3xl font-bold">{v}</div>
                <div className="font-label text-xs uppercase tracking-wider text-on-surface-variant/70">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="px-6 sm:px-10 lg:px-14 pt-12">
        <div className="rounded-2xl border border-border surface-low p-6 sm:p-8">
          <h2 className="text-lg font-bold text-on-surface">Who is Part 2 built for?</h2>
          <p className="mt-2 max-w-3xl text-on-surface-variant">
            Part 2 is built for stock, options, and systematic traders who want to turn AI concepts into a safe,
            disciplined digital trading desk without getting buried in software engineering. Every chapter opens with a
            bespoke visual study card, uses verified Indian market data from NSE, and focuses on clear mental models,
            decision checklists, and risk guardrails.
          </p>
        </div>
      </div>

      <div id="modules" className="px-6 sm:px-10 lg:px-14 py-14">
        {PARTS.map((part) => (
          <section key={part.id} className="mt-12 first:mt-0">
            <div className="flex items-baseline gap-3">
              <span className="font-label text-tertiary text-sm tracking-wide">PART {part.id}</span>
              <h2 className="text-xl sm:text-2xl font-bold text-on-surface">{part.name}</h2>
            </div>
            <p className="mt-1 mb-5 text-on-surface-variant">{part.desc}</p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {part.chapters.map((ch) => (
                <Link
                  key={ch.n}
                  href={`/agentic-ai-trading-desk/${ch.slug}`}
                  prefetch={false}
                  className="group obsidian-card hover-lift ghost-border rounded-2xl p-5"
                >
                  <div className="font-label text-xs text-on-surface-variant/70">
                    Chapter {String(ch.n).padStart(2, "0")}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-on-surface group-hover:text-tertiary transition-colors">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-sm text-on-surface-variant line-clamp-3">{ch.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
    </LocalizedCourseHome>
      <AgenticCourseCrossLink to="agentic-ai-foundations" />
    </>
  );
}
