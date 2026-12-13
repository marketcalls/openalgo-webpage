import { ArrowRight, Code2 } from "lucide-react";
import Link from "next/link";
import LocalizedCourseHome from "@/components/course/LocalizedCourseHome";

import { CHAPTERS, PARTS, TAG_CLASS } from "@/lib/openscriptCurriculum";

const OG_IMAGE = "https://openalgo.in/assets/images/og-image.png";
const LANDING_DESC = `A free, hands-on OpenScript programming course in ${CHAPTERS.length} short chapters across ten modules: script structure, variables, operators and absent values; study settings and inputs; price, bar, calendar and NSE session data; colours, plot styles, fills, bar colouring and markers; labels, trend lines, boxes and dashboards; multi-timeframe reads, arrays and alerts; complete example indicators and the errors and pitfalls to avoid; the built-in indicator and maths library; other instruments and instrument facts; and strategies, from the first backtest to sandbox and live. Every example compiles and runs on openalgo-script 0.9.0.`;
const TITLE = "OpenScript Programming - A Free, Hands-On Course | OpenAlgo";

export const metadata = {
  title: { absolute: TITLE },
  description: LANDING_DESC,
  keywords: [
    "openscript", "openscript course", "openscript tutorial", "openalgo script", "learn openscript",
    "indicator programming", "trading indicator code", "openalgo charts", "openalgo",
  ],
  alternates: { canonical: "/learn/openscript" },
  openGraph: {
    type: "website",
    url: "https://openalgo.in/learn/openscript",
    title: "OpenScript Programming - A Free, Hands-On Course",
    description: LANDING_DESC,
    siteName: "OpenAlgo",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "OpenScript Programming course by OpenAlgo", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenScript Programming - A Free, Hands-On Course",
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
  name: "OpenScript Programming",
  description: LANDING_DESC,
  url: "https://openalgo.in/learn/openscript",
  inLanguage: "en",
  isAccessibleForFree: true,
  provider: { "@type": "Organization", name: "OpenAlgo", url: "https://openalgo.in" },
  about: ["OpenScript", "Indicator programming", "Technical indicators", "OpenAlgo", "NSE"],
  teaches: PARTS.flatMap((p) => p.chapters.map((c) => c.title)),
  numberOfCredits: CHAPTERS.length,
};

export default function OpenScriptCourseHome() {
  return (
    <LocalizedCourseHome course="openscript" basePath="/learn/openscript" parts={PARTS} tagClass={TAG_CLASS}>
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSE_LD) }} />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 obsidian-grid" aria-hidden="true" />
        <div className="relative px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
          <span className="reveal reveal-1 inline-flex items-center gap-2 rounded-full border border-border surface-low px-4 py-1.5 font-label text-xs tracking-wide text-on-surface-variant">
            <Code2 className="h-3.5 w-3.5 text-tertiary" />
            {CHAPTERS.length} chapters &middot; runnable code &middot; openalgo-script 0.9.0
          </span>
          <h1 className="reveal reveal-2 mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-on-surface">
            OpenScript Programming
          </h1>
          <p className="reveal reveal-3 mt-5 max-w-2xl text-lg text-on-surface-variant">
            Learn to write your own studies and strategies for OpenAlgo charts, one short lesson at a time. Each chapter explains one
            idea and gives you complete, tested scripts to paste into the Scripts panel.
          </p>
          <div className="reveal reveal-4 mt-8 flex flex-wrap gap-3">
            <Link href="/learn/openscript/how-openscript-runs" className="inline-flex items-center gap-2 rounded-xl gradient-cta px-6 py-3 font-medium text-primary-foreground hover-lift">
              Start Chapter 1 <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#modules" className="inline-flex items-center rounded-xl border border-border surface-low px-6 py-3 font-medium text-on-surface hover:surface-container transition-colors">
              Browse all chapters
            </a>
            <Link href="/script/reference/v1" className="inline-flex items-center rounded-xl border border-border surface-low px-6 py-3 font-medium text-on-surface hover:surface-container transition-colors">
              Reference manual
            </Link>
          </div>
          <div className="reveal reveal-5 mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {[[String(CHAPTERS.length), "Chapters"], [String(PARTS.length), "Modules"], ["0.9.0", "Compiler"]].map(([v, k]) => (
              <div key={k}>
                <div className="text-on-surface text-3xl font-bold">{v}</div>
                <div className="font-label text-xs uppercase tracking-wider text-on-surface-variant/70">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="modules" className="px-6 sm:px-10 lg:px-14 py-14">
        {PARTS.map((part) => (
          <section key={part.id} className="mt-12 first:mt-0">
            <div className="flex items-baseline gap-3">
              <span className="font-label text-tertiary text-sm tracking-wide">MODULE {part.id}</span>
              <h2 className="text-xl sm:text-2xl font-bold text-on-surface">{part.name}</h2>
            </div>
            <p className="mt-1 mb-5 text-on-surface-variant">{part.desc}</p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {part.chapters.map((ch) => (
                <Link key={ch.n} href={`/learn/openscript/${ch.slug}`} prefetch={false} className="group obsidian-card hover-lift ghost-border rounded-2xl p-5">
                  <div className="font-label text-xs text-on-surface-variant/70">Chapter {String(ch.n).padStart(2, "0")}</div>
                  <h3 className="mt-1.5 text-base font-semibold text-on-surface group-hover:text-tertiary transition-colors">{ch.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{ch.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">{ch.tags.map((t) => <Tag key={t} t={t} />)}</div>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-14 border-t border-border pt-6 text-center text-sm text-on-surface-variant/70">
          For education only - not investment advice. Test any study in sandbox trading (analyzer mode in OpenAlgo) before relying on it.
        </p>
      </div>
    </div>
    </LocalizedCourseHome>
  );
}
