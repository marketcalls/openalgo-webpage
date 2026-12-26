"use client";

import LocalizedSyllabusRail from "@/components/course/LocalizedSyllabusRail";
import { PARTS } from "@/lib/agenticAiFoundationsCurriculum";

export default function SyllabusRail() {
  return <LocalizedSyllabusRail course="agentic-ai-foundations" basePath="/agentic-ai-foundations" parts={PARTS} />;
}
