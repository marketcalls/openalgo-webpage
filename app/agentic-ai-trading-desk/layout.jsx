import SyllabusRail from "./SyllabusRail";
import "./agentic-ai-trading-desk-portal.css";

export const metadata = {
  title: "Agentic AI for Finance — Part 2: Your Digital Trading Desk | OpenAlgo",
  description:
    "Build your own digital trading desk in 22 conceptual, beginner-friendly chapters covering fundamental and technical AI agents, options intelligence, honest quant backtesting, OpenAlgo trading ecosystem workflows, multi-agent investment committees, AI evals, security, deployment, and 10 capstone blueprints.",
};

export default function AgenticAiTradingDeskLayout({ children }) {
  return (
    <div className="mx-auto w-full max-w-[1500px] lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <SyllabusRail />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
