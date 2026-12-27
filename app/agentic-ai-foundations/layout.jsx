import SyllabusRail from "./SyllabusRail";
import "./agentic-ai-foundations-portal.css";

export const metadata = {
  title: "Agentic AI for Finance — Part 1: Foundations & Engineering | OpenAlgo",
  description:
    "Build Your Own Digital Trading Desk — Part 1 (Modules 1–16, 34 chapters): from understanding how LLMs and Transformers work to mastering the six AI engineering disciplines, MCP, coding agents, workflow automation, live LLM evaluation, and browser/computer use agents. Written for traders with zero programming prerequisites.",
};

export default function AgenticAiFoundationsLayout({ children }) {
  return (
    <div className="mx-auto w-full max-w-[1500px] lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <SyllabusRail />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
