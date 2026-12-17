"use client"

import { useEffect, useMemo, useState } from "react"
import {
  Activity, BellRing, Bot, Brain, Building2, CalendarClock, CandlestickChart, CheckCircle2, Code2,
  Database, Download, FileCode2, FlaskConical, History, Layers, ListOrdered, MessageCircle,
  MonitorSmartphone, Network, Palette, PieChart, Search, Server, ShieldCheck, Sigma, Sparkles,
  Users, Webhook, Workflow, X, BookOpen, Scale,
} from "lucide-react"
import { useI18n } from "@/components/i18n/LanguageProvider"
import en from "./content/en"
import { newItems, groupIcons, itemIcons } from "./featuresData"

// The page text is long, so each language lives in its own module under ./content and
// loads on demand (like /licensing). English is bundled for the server render.
const loaders = {
  hi: () => import("./content/hi"),
  ta: () => import("./content/ta"),
  te: () => import("./content/te"),
  ml: () => import("./content/ml"),
  mr: () => import("./content/mr"),
  kn: () => import("./content/kn"),
  gu: () => import("./content/gu"),
  bn: () => import("./content/bn"),
  ur: () => import("./content/ur"),
  or: () => import("./content/or"),
  es: () => import("./content/es"),
  ar: () => import("./content/ar"),
  fr: () => import("./content/fr"),
  ru: () => import("./content/ru"),
  pt: () => import("./content/pt"),
}

const icons = {
  Activity, BellRing, Bot, Brain, Building2, CalendarClock, CandlestickChart, Code2, Database,
  FileCode2, FlaskConical, History, Layers, ListOrdered, MessageCircle, MonitorSmartphone, Network,
  Palette, PieChart, Server, ShieldCheck, Sigma, Sparkles, Users, Webhook, Workflow,
}

function Icon({ name, className }) {
  const Cmp = icons[name] || Sparkles
  return <Cmp className={className} />
}

// Lowercase and strip Latin accents so "stratégie" matches "strategie".
function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}

function NewBadge({ label }) {
  return (
    <span className="inline-flex items-center rounded-full bg-tertiary/15 px-2 py-0.5 font-label text-label-sm text-tertiary">
      {label}
    </span>
  )
}

function MajorCard({ item, ui }) {
    return (
    <article id={item.id} className="relative obsidian-card rounded-xl p-6 hover-lift ghost-border scroll-mt-24">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="inline-flex p-2.5 rounded-lg text-primary bg-primary/10">
          <Icon name={itemIcons[item.id]} className="h-6 w-6" />
        </div>
        {newItems.has(item.id) ? <NewBadge label={ui.newBadge} /> : null}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-on-surface">{item.title}</h3>
      <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
    </article>
  )
}

function CoreCard({ item, ui }) {
  return (
    <article id={item.id} className="rounded-lg ghost-border p-4 scroll-mt-24">
      <h4 className="text-sm font-semibold mb-1.5 text-on-surface flex flex-wrap items-center gap-2">
        {item.title}
        {newItems.has(item.id) ? <NewBadge label={ui.newBadge} /> : null}
      </h4>
      <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
    </article>
  )
}

function CompactItem({ item, ui }) {
  return (
    <li id={item.id} className="flex items-start gap-3 scroll-mt-24">
      <CheckCircle2 className="h-4 w-4 text-tertiary mt-1 shrink-0" />
      <div>
        <span className="text-sm font-semibold text-on-surface">{item.title}</span>
        {newItems.has(item.id) ? <span className="ms-2 inline-block align-middle"><NewBadge label={ui.newBadge} /></span> : null}
        <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
      </div>
    </li>
  )
}

export default function FeaturesClient() {
  const { lang, dir } = useI18n()
  const [loaded, setLoaded] = useState({})
  const [query, setQuery] = useState("")
  const c = loaded[lang] || en

  useEffect(() => {
    let cancelled = false
    if (!loaders[lang] || loaded[lang]) return
    loaders[lang]()
      .then((mod) => { if (!cancelled) setLoaded((prev) => ({ ...prev, [lang]: mod.default })) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [lang, loaded])

  const q = norm(query.trim())
  const searching = q.length > 0

  // Keep an item when its own text, or its group's or tier's title, matches.
  const tiers = useMemo(() => {
    if (!searching) return c.tiers
    return c.tiers
      .map((tier) => ({
        ...tier,
        groups: tier.groups
          .map((g) => ({
            ...g,
            items: g.items.filter((it) =>
              norm(it.title).includes(q) || norm(it.desc).includes(q) || norm(g.title).includes(q) || norm(tier.title).includes(q)
            ),
          }))
          .filter((g) => g.items.length > 0),
      }))
      .filter((t) => t.groups.length > 0)
  }, [c, q, searching])

  const matchCount = tiers.reduce((n, t) => n + t.groups.reduce((m, g) => m + g.items.length, 0), 0)
  const showExtras = !searching || norm(c.brokerList.items.join(" ")).includes(q) || norm(c.brokerList.title).includes(q)

  return (
    <main dir={dir} className="min-h-screen">
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        {/* Hero */}
        <header className="text-center mb-10">
          <div className="inline-flex p-4 rounded-2xl surface-low ghost-border glow-tertiary mb-6">
            <Sparkles className="h-10 w-10 text-tertiary" />
          </div>
          <h1 className="text-display-md mb-4 text-on-surface">{c.meta.title}</h1>
          <p className="text-xl text-on-surface mb-4">{c.meta.subtitle}</p>
          <p className="text-base text-on-surface-variant max-w-3xl mx-auto leading-relaxed">{c.meta.intro}</p>
          <p className="font-label text-label-md text-on-surface-variant mt-4">{c.meta.updated}</p>
          <p className="text-sm text-on-surface-variant mt-3 max-w-2xl mx-auto leading-relaxed">
            {c.meta.company}{" "}
            <a href="https://openflare.in" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">openflare.in</a>
          </p>
        </header>

        {/* Stats */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {c.stats.map((s, i) => (
            <div key={i} className="rounded-xl surface-low ghost-border p-4 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-semibold text-primary">{s.value}</dd>
              <dd className="text-xs text-on-surface-variant mt-1">{s.label}</dd>
            </div>
          ))}
        </dl>

        {/* Jump navigation and search */}
        <div className="rounded-xl surface-low ghost-border p-4 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <nav aria-label={c.ui.jumpTo} className="flex flex-wrap items-center gap-2 flex-1">
              <span className="font-label text-label-md uppercase tracking-widest text-on-surface-variant me-1">{c.ui.jumpTo}</span>
              {c.tiers.map((t) => (
                <a key={t.id} href={"#tier-" + t.id} className="px-3 py-1.5 rounded-full font-label text-label-md text-primary bg-primary/10 hover:bg-primary/20">
                  {t.title}
                </a>
              ))}
            </nav>
            <div className="relative lg:w-80">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={c.ui.searchPlaceholder}
                aria-label={c.ui.searchLabel}
                className="w-full rounded-lg ghost-border bg-transparent ps-9 pe-9 py-2 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} aria-label={c.ui.clear} className="absolute end-2 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-on-surface">
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mt-3 flex items-center gap-2">
            <NewBadge label={c.ui.newBadge} /> {c.ui.newNote}
          </p>
          {searching ? (
            <p className="text-sm text-on-surface mt-3" role="status" aria-live="polite">
              {matchCount === 1 ? c.ui.resultsOne : c.ui.resultsMany.replace("{n}", String(matchCount))}
            </p>
          ) : null}
        </div>

        {searching && matchCount === 0 ? (
          <p className="text-center text-on-surface-variant mb-12">{c.ui.noResults}</p>
        ) : null}

        {/* Tiers */}
        <div className="space-y-20">
          {tiers.map((tier) => (
            <section key={tier.id} id={"tier-" + tier.id} className="scroll-mt-24">
              <div className="mb-8">
                <h2 className="text-headline-sm text-on-surface mb-2">{tier.title}</h2>
                <p className="text-on-surface-variant leading-relaxed max-w-3xl">{tier.intro}</p>
              </div>

              {tier.id === "major" ? (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {tier.groups.flatMap((g) => g.items).map((item) => (
                    <MajorCard key={item.id} item={item} ui={c.ui} />
                  ))}
                </div>
              ) : (
                <div className="space-y-10">
                  {tier.groups.map((g) => {
                                        return (
                      <div key={g.id} id={"group-" + g.id} className="scroll-mt-24">
                        <h3 className="text-lg font-semibold text-on-surface mb-4 flex items-center gap-2">
                          <Icon name={groupIcons[g.id]} className="h-5 w-5 text-primary shrink-0" />
                          {g.title}
                          <span className="font-label text-label-sm text-on-surface-variant">({g.items.length})</span>
                        </h3>
                        {tier.id === "utilities" ? (
                          <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                            {g.items.map((item) => <CompactItem key={item.id} item={item} ui={c.ui} />)}
                          </ul>
                        ) : (
                          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {g.items.map((item) => <CoreCard key={item.id} item={item} ui={c.ui} />)}
                          </div>
                        )}

                        {/* Broker list and API coverage sit inside the Brokers group of the ecosystem tier */}
                        {g.id === "brokers" && showExtras ? (
                          <div className="mt-6 space-y-6">
                            <div className="rounded-xl surface-low ghost-border p-5">
                              <h4 className="text-sm font-semibold text-on-surface mb-3">{c.brokerList.title}</h4>
                              <ul className="flex flex-wrap gap-2">
                                {c.brokerList.items.map((b) => (
                                  <li key={b} className="rounded-full ghost-border px-3 py-1 text-xs text-on-surface">{b}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-on-surface mb-2">{c.apiList.title}</h4>
                              <p className="text-on-surface-variant text-sm leading-relaxed mb-3">{c.apiList.intro}</p>
                              <div className="overflow-x-auto rounded-lg ghost-border">
                                <table className="w-full text-start text-sm">
                                  <thead className="surface-low">
                                    <tr>
                                      {c.apiList.head.map((h) => (
                                        <th key={h} className="px-4 py-3 font-semibold text-on-surface text-start align-top">{h}</th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {c.apiList.rows.map((row, ri) => (
                                      <tr key={ri} className="border-t border-outline-variant">
                                        <td className="px-4 py-3 align-top text-on-surface font-medium whitespace-nowrap">{row[0]}</td>
                                        <td className="px-4 py-3 align-top text-on-surface-variant leading-relaxed">{row[1]}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Closing */}
        <div className="mt-20 p-8 rounded-xl surface-low ghost-border text-center">
          <p className="text-lg font-semibold mb-2 text-on-surface">{c.closing.title}</p>
          <p className="text-on-surface-variant mb-6">{c.closing.body}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="/download" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
              <Download className="h-4 w-4" /> {c.closing.download}
            </a>
            <a href="https://docs.openalgo.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg ghost-border px-4 py-2 text-sm font-semibold text-on-surface hover:bg-primary/10">
              <BookOpen className="h-4 w-4" /> {c.closing.docs}
            </a>
            <a href="/licensing" className="inline-flex items-center gap-2 rounded-lg ghost-border px-4 py-2 text-sm font-semibold text-on-surface hover:bg-primary/10">
              <Scale className="h-4 w-4" /> {c.closing.licensing}
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
