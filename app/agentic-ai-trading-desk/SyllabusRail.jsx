"use client";

import LocalizedSyllabusRail from "@/components/course/LocalizedSyllabusRail";
import { PARTS } from "@/lib/agenticAiTradingDeskCurriculum";

export default function SyllabusRail() {
  return (
    <LocalizedSyllabusRail
      course="agentic-ai-trading-desk"
      basePath="/agentic-ai-trading-desk"
      parts={PARTS}
    />
  );
}
