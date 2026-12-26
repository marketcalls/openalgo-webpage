"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Activity, ArrowRight, BookOpen, Bot, Check, Copy, ExternalLink, FlaskConical, LifeBuoy, LineChart, MessageCircle,
  ShieldCheck, Sparkles, Tag, Terminal, Workflow,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useI18n } from "@/components/i18n/LanguageProvider"
import { CLIENTS, MCP_URL } from "./clients"

const CAPABILITIES = [BookOpen, Tag, Sparkles, FlaskConical, LineChart, Workflow, Terminal, Bot, LifeBuoy]
const ASK_GROUPS = ["india", "crypto", "build", "code"]

function CopyButton({ text, className = "" }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button type="button" onClick={copy} aria-label={t("asst.copy")} className={`shrink-0 rounded-lg p-2 surface-high transition-colors hover:surface-highest ${className}`}>
      {copied ? <Check className="h-4 w-4 text-on-surface" /> : <Copy className="h-4 w-4 text-on-surface-variant" />}
    </button>
  )
}

// Code always reads left to right, also on an Urdu or Arabic page.
function Code({ text }) {
  return (
    <div dir="ltr" className="scheme-dark relative rounded-xl bg-background text-left">
      <pre className="overflow-x-auto p-4 pe-14 font-mono text-sm text-on-surface">{text}</pre>
      <CopyButton text={text} className="absolute right-2 top-2" />
    </div>
  )
}

// App logos keep their own colours: they are the one exception to the site's grays.
function ClientIcon({ client, size = 32 }) {
  const tile = { clay: "bg-[#D97757]", white: "bg-white ghost-border" }[client.tile]
  const inner = client.tile ? Math.round(size * 0.76) : size
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-lg ${tile || ""}`} style={{ width: size, height: size }}>
      <Image src={client.icon.startsWith("/") ? client.icon : `/assets/mcp-clients/${client.icon}.svg`} alt="" width={inner} height={inner} unoptimized className={client.tile === "clay" ? "brightness-0 invert" : ""} />
    </span>
  )
}

// The dictionaries mark the labels of buttons and menus with **.
function Rich({ text }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-on-surface">{part}</strong> : part))
}

function Bubble({ from = "assist", children }) {
  const user = from === "user"
  return (
    <div className={`flex ${user ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-start leading-relaxed text-on-surface ${user ? "scheme-dark rounded-ee-sm bg-background" : "rounded-es-sm surface-container"}`}>{children}</div>
    </div>
  )
}

function Heading({ title, sub }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className="text-headline-md text-on-surface">{title}</h2>
      {sub && <p className="mt-2 text-on-surface-variant">{sub}</p>}
    </div>
  )
}

function Setup({ client, name }) {
  const { t } = useI18n()
  const steps = Array.from({ length: client.steps }, (_, i) => t(`asst.${client.id}.s${i + 1}`))
  return (
    <div className="space-y-5 text-start text-base">
      <ol className="space-y-3">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 leading-relaxed">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full surface-high text-xs font-semibold text-on-surface">{i + 1}</span>
            <span><Rich text={step} /></span>
          </li>
        ))}
      </ol>
      {client.link && (
        <Button size="sm" asChild>
          <a href={client.link.href} {...(client.link.href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2">
            {t(client.link.key).replace("{name}", name)} <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      )}
      {!client.code && (
        <div className="space-y-2">
          <p className="text-sm">{t("asst.address")}</p>
          <Code text={MCP_URL} />
        </div>
      )}
      {client.code?.map(({ label, file, text }) => (
        <div key={text} className="space-y-2">
          <p className="text-sm">
            {label.startsWith("asst.") ? t(label) : label}
            {file && <code dir="ltr" className="ms-2 rounded surface-high px-1.5 py-0.5 font-mono text-xs text-on-surface">{file}</code>}
          </p>
          <Code text={text} />
          {file && <p className="text-sm">{t("asst.keepOthers")}</p>}
        </div>
      ))}
      {client.note && <p className="text-sm">{t(`asst.${client.id}.note`)}</p>}
      <a href={client.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4 hover:text-on-surface">
        {t("asst.official")} <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  )
}

export default function AssistPage() {
  const { t } = useI18n()
  const [open, setOpen] = useState("")
  const nameOf = (client) => client.name || t("asst.otherName")

  const show = (id) => {
    setOpen(id)
    // After the opening and closing of the other steps (0.2 s), or it would stop at the wrong place.
    setTimeout(() => document.getElementById(`setup-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 250)
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-5xl space-y-24">
        <section className="relative text-center">
          <div className="obsidian-grid absolute inset-0 -z-10 opacity-30" />
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
            {["asst.badge1", "asst.badge2", "asst.badge3"].map((key) => (
              <span key={key} className="rounded-full bg-primary/10 px-3 py-1.5 font-label text-label-md text-primary">{t(key)}</span>
            ))}
          </div>
          <h1 className="mb-6 text-display-lg leading-[1.05] tracking-tight sm:text-[4rem]">
            <span className="block text-on-surface-variant">{t("asst.h1a")}</span>
            <span className="block text-on-surface">{t("asst.h1b")}</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-on-surface-variant">{t("asst.desc")}</p>

          <div className="mx-auto mb-8 max-w-xl">
            <p className="mb-2 font-label text-label-md text-on-surface-variant">{t("asst.urlLabel")}</p>
            <div dir="ltr" className="obsidian-card flex items-center gap-3 rounded-2xl p-2 ps-5">
              <code className="min-w-0 flex-1 truncate text-left font-mono text-base text-on-surface sm:text-lg">{MCP_URL}</code>
              <CopyButton text={MCP_URL} />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild><a href="#setup" className="flex items-center gap-2">{t("asst.ctaSetup")} <ArrowRight className="h-4 w-4 rtl:rotate-180" /></a></Button>
            <Button size="lg" variant="outline" asChild><a href="#can">{t("asst.ctaCan")}</a></Button>
          </div>
        </section>

        <section>
          <Heading title={t("asst.worksWith")} sub={t("asst.worksSub")} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CLIENTS.map((client) => (
              <button key={client.id} type="button" onClick={() => show(client.id)} className="obsidian-card hover-lift flex flex-col items-center justify-start gap-3 rounded-xl px-3 py-5 text-center">
                <ClientIcon client={client} size={40} />
                <span className="text-sm font-semibold text-on-surface">{nameOf(client)}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <Heading title={t("asst.chat.title")} sub={t("asst.chat.sub")} />
          <div className="obsidian-card mx-auto max-w-3xl space-y-4 rounded-2xl p-5 md:p-8">
            <Bubble from="user">{t("asst.chat.u1")}</Bubble>
            <Bubble>{t("asst.chat.a1")}</Bubble>
            <Bubble from="user">{t("asst.chat.u2")}</Bubble>
            <Bubble>
              <p>{t("asst.chat.a2")}</p>
              <ul className="my-3 space-y-2">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0" /> {t(`asst.chat.p${n}`)}</li>
                ))}
              </ul>
              <p>{t("asst.chat.a3")}</p>
            </Bubble>
          </div>
          <p className="mt-4 text-center text-sm text-on-surface-variant">{t("asst.chat.note")}</p>
        </section>

        <section>
          <Heading title={t("asst.how.title")} />
          <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="border-t-2 border-on-surface pt-4">
                <h3 className="mb-1.5 font-semibold text-on-surface">{n}. {t(`asst.how${n}t`)}</h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">{t(`asst.how${n}d`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="can" className="scroll-mt-24">
          <Heading title={t("asst.can.title")} sub={t("asst.can.sub")} />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {CAPABILITIES.map((Icon, i) => (
              <div key={i} className="obsidian-card rounded-xl p-6">
                <Icon className="mb-4 h-6 w-6 text-on-surface" />
                <h3 className="mb-2 font-semibold text-on-surface">{t(`asst.can${i + 1}t`)}</h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">{t(`asst.can${i + 1}d`)}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="setup" className="mx-auto max-w-3xl scroll-mt-24">
          <Heading title={t("asst.setup.title")} sub={t("asst.setup.sub")} />
          <Accordion type="single" collapsible value={open} onValueChange={setOpen}>
            {CLIENTS.map((client) => (
              <AccordionItem key={client.id} id={`setup-${client.id}`} value={client.id} className="scroll-mt-24">
                <AccordionTrigger className="px-4 py-4 sm:px-6">
                  <span className="flex items-center gap-4 text-start"><ClientIcon client={client} /> {nameOf(client)}</span>
                </AccordionTrigger>
                <AccordionContent><Setup client={client} name={nameOf(client)} /></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-4 text-sm text-on-surface-variant">{t("asst.setup.note")}</p>

          <div className="obsidian-card mt-8 rounded-xl p-6">
            <h3 className="mb-2 flex items-center gap-2 font-semibold text-on-surface"><Activity className="h-5 w-5" /> {t("asst.test.title")}</h3>
            <p className="mb-4 text-sm text-on-surface-variant">{t("asst.test.desc")}</p>
            <div className="flex items-start gap-3 rounded-xl p-4 surface-low">
              <p className="flex-1 text-on-surface">{t("asst.test.prompt")}</p>
              <CopyButton text={t("asst.test.prompt")} />
            </div>
            <p className="mt-4 text-sm text-on-surface-variant">{t("asst.test.help")}</p>
          </div>
        </section>

        <section>
          <Heading title={t("asst.ask.title")} />
          <div className="scheme-dark mb-4 flex items-start gap-3 rounded-xl bg-background p-6">
            <div className="flex-1">
              <p className="mb-1 text-sm text-on-surface-variant">{t("asst.ask.start")}</p>
              <p className="text-lg text-on-surface">{t("asst.ask.startp")}</p>
            </div>
            <CopyButton text={t("asst.ask.startp")} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {ASK_GROUPS.map((group) => (
              <div key={group} className="obsidian-card rounded-xl p-6">
                <h3 className="mb-3 font-semibold text-on-surface">{t(`asst.ask.${group}`)}</h3>
                <ul className="divide-y divide-border">
                  {[1, 2, 3].map((n) => (
                    <li key={n} className="flex items-start gap-3 py-3 text-sm leading-relaxed text-on-surface-variant">
                      <span className="flex-1">{t(`asst.ask.${group}${n}`)}</span>
                      <CopyButton text={t(`asst.ask.${group}${n}`)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <Heading title={t("asst.cmp.title")} sub={t("asst.cmp.sub")} />
          <div className="grid gap-4 md:grid-cols-2">
            {["a", "b"].map((side) => (
              <div key={side} className={`rounded-2xl p-6 ${side === "a" ? "scheme-dark bg-background" : "obsidian-card"}`}>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-semibold text-on-surface">{t(`asst.cmp.${side}`)}</h3>
                  {side === "a" && <span className="rounded-full surface-high px-2.5 py-1 text-xs text-on-surface">{t("asst.cmp.here")}</span>}
                </div>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  {[1, 2, 3, 4].map((n) => (
                    <li key={n} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-on-surface" /> {t(`asst.cmp.${side}${n}`)}</li>
                  ))}
                </ul>
                {side === "b" && (
                  <Link href="/mcp" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-on-surface underline underline-offset-4">
                    {t("asst.cmp.link")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl">
          <h2 className="mb-5 flex items-center gap-3 text-headline-md text-on-surface"><ShieldCheck className="h-7 w-7" /> {t("asst.safe.title")}</h2>
          <ul className="divide-y divide-border border-y border-border">
            {[1, 2, 3, 4, 5].map((n) => <li key={n} className="py-4 leading-relaxed text-on-surface-variant">{t(`asst.safe${n}`)}</li>)}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <a href="https://docs.openalgo.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><BookOpen className="h-5 w-5" /> {t("asst.cta.docs")}</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/discord" className="flex items-center gap-2"><MessageCircle className="h-5 w-5" /> {t("asst.cta.discord")}</a>
            </Button>
          </div>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-on-surface-variant">
            <Link href="/assist/terms" className="underline underline-offset-4 hover:text-on-surface">{t("asst.terms")}</Link>
            <Link href="/privacy-policy#openalgo-assist" className="underline underline-offset-4 hover:text-on-surface">{t("footer.privacy")}</Link>
          </p>
        </section>
      </div>
    </div>
  )
}
