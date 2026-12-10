"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useI18n } from "@/components/i18n/LanguageProvider"

// The scripts themselves live in public/install.sh and public/install.ps1.
// One command installs on the first run and updates on every later run.
const UNIX_COMMAND = "curl -fsSL https://openalgo.in/install.sh | bash"

// public/server.sh sets up a VPS with a custom domain (nginx, Let's Encrypt,
// systemd). It asks its questions on the terminal, so the pipe is safe.
const SERVER_COMMAND = "curl -fsSL https://openalgo.in/server.sh | sudo bash"

const PLATFORMS = [
  {
    id: "windows",
    label: "Windows",
    // Run in PowerShell; the prompt says so.
    prompt: "PS>",
    command: "irm https://openalgo.in/install.ps1 | iex",
  },
  { id: "macos", label: "macOS", prompt: "$", command: UNIX_COMMAND },
  { id: "ubuntu", label: "Ubuntu", prompt: "$", command: UNIX_COMMAND },
  // Never detected: a visitor picks it. Its label and note are translated.
  {
    id: "server",
    labelKey: "hero.installServer",
    noteKey: "hero.installServerNote",
    prompt: "$",
    command: SERVER_COMMAND,
  },
]

// The visitor's system never changes while the page is open.
const subscribeNever = () => () => {}

function detectPlatform() {
  const ua = navigator.userAgent || ""
  const platform = (navigator.userAgentData?.platform || navigator.platform || ua).toLowerCase()
  if (platform.includes("win")) return "windows"
  if (platform.includes("mac")) return "macos"
  if (platform.includes("linux") && !/android/i.test(ua)) return "ubuntu"
  return null
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Clipboard API refused (older browser or no permission): fall back.
    const area = document.createElement("textarea")
    area.value = text
    area.setAttribute("readonly", "")
    area.style.position = "fixed"
    area.style.opacity = "0"
    document.body.appendChild(area)
    area.select()
    let copied = false
    try {
      copied = document.execCommand("copy")
    } catch {
      copied = false
    }
    document.body.removeChild(area)
    return copied
  }
}

const focusRing =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export default function InstallCommand({ className = "" }) {
  const { t } = useI18n()
  // The server snapshot is null, so the server render and hydration show
  // Windows; React then re-renders with the visitor's own system. A tab the
  // visitor picks wins over the detected one.
  const detected = useSyncExternalStore(subscribeNever, detectPlatform, () => null)
  const [choice, setChoice] = useState(null)
  const active = choice ?? detected ?? "windows"
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const current = PLATFORMS.find((p) => p.id === active) ?? PLATFORMS[0]

  async function handleCopy() {
    if (await copyText(current.command)) {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    // 44rem lines the bar up with the stats row above it and still holds the
    // longest command (the Server one, about 29rem with the prompt and Copy
    // button) on one line; narrower screens scroll it inside the bar.
    <div className={`mx-auto w-full max-w-[44rem] ${className}`}>
      <div
        role="group"
        aria-label={t("hero.installOs")}
        className="mb-4 flex flex-wrap justify-center gap-2"
      >
        {PLATFORMS.map((p) => {
          const selected = p.id === active
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setChoice(p.id)
                setCopied(false)
              }}
              className={`h-9 rounded-full px-5 text-sm font-semibold transition-colors ${focusRing} ${
                selected
                  ? "bg-primary text-primary-foreground"
                  : "border bg-surface-bright text-on-surface-variant hover:bg-surface-low hover:text-on-surface"
              }`}
            >
              {p.labelKey ? t(p.labelKey) : p.label}
            </button>
          )
        })}
      </div>

      <div
        dir="ltr"
        className="scheme-dark flex items-center gap-3 rounded-2xl border bg-background py-2 pl-5 pr-2 text-left shadow-sm"
      >
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-2 font-mono text-sm text-on-surface">
          <span aria-hidden="true" className="mr-3 select-none text-on-surface-variant">
            {current.prompt}
          </span>
          {current.command}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          className={`h-9 shrink-0 rounded-full border bg-surface-bright px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-low ${focusRing}`}
        >
          {copied ? t("hero.installCopied") : t("hero.installCopy")}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? t("hero.installCopied") : ""}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
        {t(current.noteKey ?? "hero.installNote")}{" "}
        <a
          href="/download"
          className="whitespace-nowrap font-semibold text-on-surface underline underline-offset-4 hover:no-underline"
        >
          {t("hero.installMore")}
        </a>
      </p>
    </div>
  )
}
