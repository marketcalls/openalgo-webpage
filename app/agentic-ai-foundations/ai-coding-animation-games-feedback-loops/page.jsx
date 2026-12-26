import { buildAgenticAiFoundationsChapterMetadata } from "@/lib/agenticAiFoundationsMeta";
import AgenticAiFoundationsChapterView from "@/components/AgenticAiFoundationsChapterView";

const SLUG = "ai-coding-animation-games-feedback-loops";

export const metadata = buildAgenticAiFoundationsChapterMetadata(SLUG);

export default function Page() {
  return <AgenticAiFoundationsChapterView slug={SLUG} />;
}
