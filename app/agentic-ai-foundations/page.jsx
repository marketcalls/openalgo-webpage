import { ArrowRight, Layers } from "lucide-react";
import Link from "next/link";
import LocalizedCourseHome from "@/components/course/LocalizedCourseHome";
import AgenticCourseCrossLink from "@/components/course/AgenticCourseCrossLink";

import { CHAPTERS, PARTS, TAG_CLASS } from "@/lib/agenticAiFoundationsCurriculum";

const OG_IMAGE = "https://openalgo.in/learn/agentic-ai-foundations/fig-01-what-is-ai.webp";
const LANDING_DESC =
  "Build Your Own Digital Trading Desk — Part 1: Foundations & Engineering. A free, beginner-friendly 34-chapter Open Varsity course covering Understanding AI (Modules 1–5), Mastering the Six AI Engineering Disciplines (Modules 6–12), and Connecting AI with the Real World via APIs, MCP, Coding Agents, Workflow Automation, Live LLM Evaluation & Browser/Computer Use Agents (Modules 13–16).";

export const metadata = {
  title: { absolute: "Agentic AI for Finance — Part 1: Foundations & Engineering | OpenAlgo" },
  description: LANDING_DESC,
  keywords: [
    "agentic ai for finance", "llm for traders", "ai trading desk", "prompt engineering finance",
    "context engineering", "rag for financial filings", "mcp trading", "vibe coding finance",
    "n8n trading automation", "openalgo",
  ],
  alternates: { canonical: "/agentic-ai-foundations" },
  openGraph: {
    type: "website",
    url: "https://openalgo.in/agentic-ai-foundations",
    title: "Agentic AI for Finance — Part 1: Foundations & Engineering",
    description: LANDING_DESC,
    siteName: "OpenAlgo",
    images: [{ url: OG_IMAGE, width: 864, height: 1152, alt: "Agentic AI for Finance Part 1 by OpenAlgo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic AI for Finance — Part 1: Foundations & Engineering",
    description: LANDING_DESC,
    images: [OG_IMAGE],
    creator: "@openalgoHQ",
    site: "@openalgoHQ",
  },
};

function Tag({ t }) {
  return <span className={`ex-tag tag-${TAG_CLASS[t] || "idx"}`}>{t}</span>;
}

const COURSE_LD = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Agentic AI for Finance — Part 1: Foundations & Engineering",
  description: LANDING_DESC,
  url: "https://openalgo.in/agentic-ai-foundations",
  inLanguage: "en",
  isAccessibleForFree: true,
  provider: { "@type": "Organization", name: "OpenAlgo", url: "https://openalgo.in" },
  about: ["Artificial Intelligence", "Large Language Models", "Agentic AI", "RAG", "Model Context Protocol", "Financial Markets"],
  teaches: PARTS.flatMap((p) => p.chapters.map((c) => c.title)),
  numberOfCredits: CHAPTERS.length,
};

export default function AgenticAiFoundationsHome() {
  return (
    <>
    <LocalizedCourseHome course="agentic-ai-foundations" parts={PARTS} tagClass={TAG_CLASS}>
      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSE_LD) }}
        />
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 obsidian-grid" aria-hidden="true" />
          <div
            className="glow-orb"
            style={{ width: 420, height: 420, top: -120, right: -60, background: "hsl(220 90% 56% / 0.16)" }}
            aria-hidden="true"
          />
          <div
            className="glow-orb"
            style={{ width: 360, height: 360, bottom: -140, left: -80, background: "hsl(140 72% 53% / 0.12)" }}
            aria-hidden="true"
          />
          <div className="relative px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
            <span className="reveal reveal-1 inline-flex items-center gap-2 rounded-full border border-border surface-low px-4 py-1.5 font-label text-xs tracking-wide text-on-surface-variant">
              <Layers className="h-3.5 w-3.5 text-tertiary" />
              {CHAPTERS.length} chapters &middot; 59 editorial visuals & live benchmark captures &middot; zero programming prerequisites
            </span>
            <h1 className="reveal reveal-2 mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-on-surface">
              Agentic AI for Finance{" "}
              <span className="text-on-surface-variant font-normal">Part 1: Foundations &amp; Engineering</span>
            </h1>
            <p className="reveal reveal-3 mt-5 max-w-2xl text-lg text-on-surface-variant">
              Build Your Own Digital Trading Desk. Learn how Large Language Models think, master the six core AI
              engineering disciplines (Prompt, Context, RAG, Agent, Harness, Loop &amp; Graph), and connect AI to
              real market data through APIs, MCP, vibe coding and automated pre-market workflows — explained in plain
              language for traders.
            </p>
            <div className="reveal reveal-4 mt-8 flex flex-wrap gap-3">
              <Link
                href={`/agentic-ai-foundations/${CHAPTERS[0].slug}`}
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
                [String(PARTS.length), "Modules"],
                ["160+", "Core Topics"],
              ].map(([v, k]) => (
                <div key={k}>
                  <div className="text-on-surface text-3xl font-bold">{v}</div>
                  <div className="font-label text-xs uppercase tracking-wider text-on-surface-variant/70">{k}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why this course */}
        <div className="px-6 sm:px-10 lg:px-14 pt-12">
          <div className="rounded-2xl border border-border surface-low p-6 sm:p-8">
            <h2 className="text-lg font-bold text-on-surface">Why this course?</h2>
            <p className="mt-2 max-w-3xl text-on-surface-variant">
              Most AI courses assume you are a software engineer; most trading content treats AI as a magic black box.
              Part 1 bridges that gap completely: every concept from tokens and Transformers to RAG, MCP and n8n
              workflows is explained visually using NSE filings, NIFTY/BANKNIFTY research desks and systematic trading
              analogies — preparing you to build autonomous digital traders in Part 2.
            </p>
          </div>
        </div>

        {/* Modules */}
        <div id="modules" className="px-6 sm:px-10 lg:px-14 py-14">
          {PARTS.map((part) => (
            <section key={part.id} className="mt-12 first:mt-0">
              <div className="flex items-baseline gap-3">
                <span className="font-label text-tertiary text-sm tracking-wide">{part.id}</span>
                <h2 className="text-xl sm:text-2xl font-bold text-on-surface">{part.name}</h2>
              </div>
              <p className="mt-1 mb-5 text-on-surface-variant">{part.desc}</p>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {part.chapters.map((ch) => (
                  <Link
                    key={ch.n}
                    href={`/agentic-ai-foundations/${ch.slug}`}
                    prefetch={false}
                    className="group obsidian-card hover-lift ghost-border rounded-2xl p-5"
                  >
                    <div className="font-label text-xs text-on-surface-variant/70">
                      Chapter {String(ch.n).padStart(2, "0")}
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-on-surface group-hover:text-tertiary transition-colors">
                      {ch.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{ch.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {ch.tags.map((t) => (
                        <Tag key={t} t={t} />
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
          <p className="mt-14 border-t border-border pt-6 text-center text-sm text-on-surface-variant/70">
            For education only — not investment advice. {CHAPTERS.length} conceptual chapters with 34+ custom editorial
            study cards for traders.
          </p>
        </div>
      </div>
    </LocalizedCourseHome>
      <AgenticCourseCrossLink to="agentic-ai-trading-desk" />
    </>
  );
}
