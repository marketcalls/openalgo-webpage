"use client";

import LocalizedSyllabusRail from "@/components/course/LocalizedSyllabusRail";
import { PARTS } from "@/lib/openscriptCurriculum";

export default function SyllabusRail() {
  return <LocalizedSyllabusRail course="openscript" basePath="/learn/openscript" parts={PARTS} />;
}
