import { buildAgenticAiFoundationsChapterMetadata } from "@/lib/agenticAiFoundationsMeta";
import AgenticAiFoundationsChapterView from "@/components/AgenticAiFoundationsChapterView";

const SLUG = "llm-psychology-hallucinations-memory-tools";

export const metadata = buildAgenticAiFoundationsChapterMetadata(SLUG);

export default function Page() {
  return <AgenticAiFoundationsChapterView slug={SLUG} />;
}
