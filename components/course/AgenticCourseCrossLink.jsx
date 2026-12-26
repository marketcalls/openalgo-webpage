"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { useI18n } from "@/components/i18n/LanguageProvider"

// Sibling link between Agentic AI for Finance Part 1 and Part 2.
// Rendered outside LocalizedCourseHome so every locale sees it, using the
// already-translated course titles from the dictionaries.
export default function AgenticCourseCrossLink({ to }) {
  const { t } = useI18n()
  const key = to === "agentic-ai-trading-desk" ? "course.agenticDesk.title" : "course.agenticAiFoundations.title"
  const title = t(key)
  return (
    <div className="px-6 pb-14 sm:px-10 lg:px-14">
      <Link
        href={`/${to}`}
        className="group flex items-center justify-between gap-4 rounded-2xl border border-border surface-low px-5 py-4 transition-colors hover:surface-container"
      >
        <span className="text-base font-semibold text-on-surface group-hover:text-tertiary">{title}</span>
        <ArrowRight className="h-4 w-4 shrink-0 text-tertiary" />
      </Link>
    </div>
  )
}
