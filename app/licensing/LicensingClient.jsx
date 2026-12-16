"use client"

import { useEffect, useState } from 'react'
import { Scale, BookOpen, ShieldCheck, Users, Lightbulb, Coins, BadgeCheck, Building2, HelpCircle, Mail, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useI18n } from '@/components/i18n/LanguageProvider'
import en from './content/en'
import { repos } from './licenseData'

// The page text is long, so each language lives in its own module under ./content and
// loads on demand (like the UI dictionaries). English is bundled for the server render.
const loaders = {
  hi: () => import('./content/hi'),
  ta: () => import('./content/ta'),
  te: () => import('./content/te'),
  ml: () => import('./content/ml'),
  mr: () => import('./content/mr'),
  kn: () => import('./content/kn'),
  gu: () => import('./content/gu'),
  bn: () => import('./content/bn'),
  ur: () => import('./content/ur'),
  or: () => import('./content/or'),
  es: () => import('./content/es'),
  ar: () => import('./content/ar'),
  fr: () => import('./content/fr'),
  ru: () => import('./content/ru'),
  pt: () => import('./content/pt'),
}

// Inline markup used in the content files: **bold** and [label](href).
function rich(text) {
  const parts = []
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    if (m[1]) parts.push(<strong key={i++} className="font-semibold text-on-surface">{m[1]}</strong>)
    else {
      const ext = /^https?:/.test(m[3])
      parts.push(
        <a key={i++} href={m[3]} className="text-primary underline underline-offset-2 hover:no-underline" {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{m[2]}</a>
      )
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function Section({ id, icon: Icon, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-headline-sm mb-5 flex items-center text-on-surface">
        {Icon ? <Icon className="h-5 w-5 mr-3 text-primary shrink-0" /> : null}
        {title}
      </h2>
      {children}
    </section>
  )
}

function P({ children }) {
  return <p className="text-on-surface-variant mb-4 leading-relaxed">{rich(children)}</p>
}

function Table({ head, rows, verdict }) {
  return (
    <div className="overflow-x-auto mb-5 rounded-lg ghost-border">
      <table className="w-full text-left text-sm">
        <thead className="surface-low">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold text-on-surface align-top">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-t border-outline-variant">
              {row.map((cell, ci) => {
                if (verdict && ci === 1) {
                  return (
                    <td key={ci} className="px-4 py-3 align-top whitespace-nowrap">
                      <span className={'inline-block rounded-full border px-2.5 py-0.5 font-label text-label-md ' + (cell === 'no' ? 'text-on-surface-variant line-through decoration-1' : 'text-on-surface')}>
                        {verdict[cell] || cell}
                      </span>
                    </td>
                  )
                }
                return (
                  <td key={ci} className={'px-4 py-3 align-top leading-relaxed ' + (ci === 0 ? 'text-on-surface font-medium' : 'text-on-surface-variant')}>
                    {rich(String(cell))}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Bullets({ items }) {
  return (
    <ul className="space-y-3 mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-tertiary mt-0.5 shrink-0" />
          <span className="text-on-surface-variant leading-relaxed">{rich(item)}</span>
        </li>
      ))}
    </ul>
  )
}

function Defs({ items }) {
  return (
    <dl className="space-y-4 mb-4">
      {items.map(([h, p], i) => (
        <div key={i} className="rounded-lg ghost-border p-4">
          <dt className="font-semibold text-on-surface mb-1">{rich(h)}</dt>
          <dd className="text-on-surface-variant leading-relaxed">{rich(p)}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function LicensingClient() {
  const { lang } = useI18n()
  const [c, setC] = useState(en)

  useEffect(() => {
    let cancelled = false
    if (!loaders[lang]) {
      setC(en)
      return
    }
    loaders[lang]()
      .then((mod) => { if (!cancelled) setC(mod.default) })
      .catch(() => { if (!cancelled) setC(en) })
    return () => { cancelled = true }
  }, [lang])

  const toc = [
    ['summary', c.summary.title],
    ['why-agpl', c.why.title],
    ['license-map', c.map.title],
    ['agpl', c.agpl.title],
    ['who-can-do-what', c.aud.title],
    ['your-ip', c.ip.title],
    ['monetization', c.mon.title],
    ['trademarks', c.tm.title],
    ['about', c.about.title],
    ['faq', c.faq.title],
    ['contact', c.contact.title],
  ]

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-12">
        <div className="inline-flex p-4 rounded-2xl surface-low ghost-border glow-tertiary mb-6">
          <Scale className="h-10 w-10 text-tertiary" />
        </div>
        <h1 className="text-display-md mb-4 text-on-surface">{c.meta.title}</h1>
        <p className="text-lg text-on-surface-variant">{c.meta.subtitle}</p>
        <p className="font-label text-label-md text-on-surface-variant mt-3">{c.meta.updated}</p>
        <p className="text-on-surface-variant mt-3 max-w-2xl mx-auto leading-relaxed">
          {c.meta.company}{' '}
          <a href="https://openflare.in" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">openflare.in</a>
        </p>
      </div>

      <div className="rounded-xl p-7 mb-10 ghost-border" style={{ background: 'hsl(var(--tertiary-container))' }}>
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-tertiary mt-0.5 shrink-0" />
          <div>
            <h2 className="text-lg font-semibold text-on-surface mb-2">{c.disclaimer.title}</h2>
            <p className="text-on-surface-variant leading-relaxed">{rich(c.disclaimer.body)}</p>
          </div>
        </div>
      </div>

      <nav aria-label={c.tocTitle} className="mb-12 rounded-xl surface-low ghost-border p-6">
        <p className="font-label text-label-md uppercase tracking-widest text-on-surface-variant mb-3">{c.tocTitle}</p>
        <ol className="grid gap-2 sm:grid-cols-2 list-decimal list-inside text-on-surface">
          {toc.map(([id, label]) => (
            <li key={id}><a href={'#' + id} className="hover:underline">{label}</a></li>
          ))}
        </ol>
      </nav>

      <div className="space-y-14">
        <Section id="summary" icon={BookOpen} title={c.summary.title}>
          <Bullets items={c.summary.items} />
        </Section>

        <Section id="why-agpl" icon={Users} title={c.why.title}>
          <P>{c.why.intro}</P>
          <Defs items={c.why.items} />
        </Section>

        <Section id="license-map" icon={Scale} title={c.map.title}>
          <P>{c.map.intro}</P>
          <Table head={c.map.head} rows={c.map.rows} />
          <h3 className="text-lg font-semibold text-on-surface mt-8 mb-3">{c.map.repoTitle}</h3>
          <P>{c.map.repoIntro}</P>
          <Table
            head={c.map.repoHead}
            rows={repos.map((r) => [
              '[' + r.name + '](https://github.com/marketcalls/' + r.repo + ')',
              r.license,
              r.file ? r.file : c.map.noFile,
            ])}
          />
          <p className="font-label text-label-md text-on-surface-variant">{rich(c.map.note)}</p>
        </Section>

        <Section id="agpl" icon={ShieldCheck} title={c.agpl.title}>
          <P>{c.agpl.intro}</P>
          <Defs items={c.agpl.items} />
        </Section>

        <Section id="who-can-do-what" icon={Users} title={c.aud.title}>
          <P>{c.aud.intro}</P>
          <div className="space-y-10">
            {c.aud.groups.map((g) => (
              <div key={g.id} id={g.id} className="scroll-mt-24">
                <h3 className="text-lg font-semibold text-on-surface mb-3">{g.title}</h3>
                <P>{g.intro}</P>
                <Table head={c.aud.head} rows={g.rows} verdict={c.aud.verdict} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="your-ip" icon={Lightbulb} title={c.ip.title}>
          {c.ip.paras.map((p, i) => <P key={i}>{p}</P>)}
          <Table head={c.ip.head} rows={c.ip.rows} />
          <P>{c.ip.note}</P>
        </Section>

        <Section id="monetization" icon={Coins} title={c.mon.title}>
          <P>{c.mon.intro}</P>
          <h3 className="text-lg font-semibold text-on-surface mb-3">{c.mon.canTitle}</h3>
          <Defs items={c.mon.can} />
          <h3 className="text-lg font-semibold text-on-surface mt-6 mb-3">{c.mon.avoidTitle}</h3>
          <Defs items={c.mon.avoid} />
          <P>{c.mon.note}</P>
        </Section>

        <Section id="trademarks" icon={BadgeCheck} title={c.tm.title}>
          {c.tm.paras.map((p, i) => <P key={i}>{p}</P>)}
        </Section>

        <Section id="about" icon={Building2} title={c.about.title}>
          <p className="text-on-surface-variant mb-4 leading-relaxed">
            {rich(c.about.body)}{' '}
            <a href="https://openflare.in" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">openflare.in</a>
          </p>
        </Section>

        <Section id="faq" icon={HelpCircle} title={c.faq.title}>
          <div className="space-y-3">
            {c.faq.items.map(([q, a], i) => (
              <details key={i} className="group rounded-lg ghost-border p-4">
                <summary className="cursor-pointer list-none font-semibold text-on-surface flex items-start gap-3">
                  <span className="font-label text-label-md text-on-surface-variant mt-0.5 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span>{q}</span>
                </summary>
                <div className="mt-3 pl-9 text-on-surface-variant leading-relaxed">{rich(a)}</div>
              </details>
            ))}
          </div>
        </Section>

        <Section id="contact" icon={Mail} title={c.contact.title}>
          <P>{c.contact.intro}</P>
          <ul className="space-y-2 text-on-surface-variant">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>{c.contact.company} <a href="https://openflare.in" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Openflare Technologies</a></span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>{c.contact.email} <a href="mailto:rajandran@openalgo.in" className="text-primary hover:underline">rajandran@openalgo.in</a></span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>GitHub: <a href="https://github.com/marketcalls/openalgo" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">github.com/marketcalls/openalgo</a></span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>Discord: <a href="/discord" className="text-primary hover:underline">{c.contact.discord}</a></span>
            </li>
          </ul>
        </Section>
      </div>

      <div className="mt-14 p-8 rounded-xl surface-low ghost-border text-center">
        <p className="text-lg font-semibold mb-2 text-on-surface">{c.closing.title}</p>
        <p className="text-on-surface-variant">{c.closing.body}</p>
      </div>
    </div>
  )
}
