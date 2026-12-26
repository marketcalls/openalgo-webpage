// Single source of truth for "Agentic AI for Finance — Part 2: Your Digital Trading Desk"
// 22 chapters across 4 parts (Syllabus Parts 4-7, Modules 16-26, Topics 151-275).
// Slugs form the /agentic-ai-trading-desk/<slug> URLs — keep them stable.

export const SERIES_TITLE = "Agentic AI for Finance — Part 2: Your Digital Trading Desk";
export const SERIES_SUB =
  "Build your own digital trading desk without heavy programming. Across 22 beginner-friendly conceptual chapters, learn how to apply AI to fundamental analysis, technical market intelligence, options chains and Greeks, honest quantitative backtesting, the OpenAlgo trading ecosystem, multi-agent investment committees, AI evaluations, security guardrails, reliable deployment, and 10 real-world capstone blueprints.";

export const PARTS = [
  {
    id: "A",
    name: "Applied AI for Financial Markets",
    desc: "Modules 16–19: Fundamental research, technical intelligence, options analytics, and honest quantitative backtesting.",
    chapters: [
      {
        slug: "ai-fundamental-analysis",
        title: "AI for Fundamental Analysis",
        summary: "Assign a structured fundamental analyst persona to read annual reports, balance sheets, income statements, cash flows, and core financial ratios with clarity and discipline.",
        learn: ["Fundamental Analyst Persona", "Reading Annual Reports with AI", "Balance Sheets & Income Statements", "Cash Flow Quality Checks", "Financial Ratios with AI"],
        tags: ["Fundamentals"],
      },
      {
        slug: "earnings-peer-research-reports",
        title: "Earnings, Peer Comparison & Research Reports",
        summary: "Analyze quarterly results, earnings concall transcripts, subtle management tone shifts, and side-by-side Indian sector peers to assemble structured equity research memos.",
        learn: ["Quarterly Results Analysis", "Earnings Concall Transcripts", "Detecting Management Tone Shifts", "Indian IT Sector Peer Comparison", "Comprehensive Equity Research Memo"],
        tags: ["Fundamentals"],
      },
      {
        slug: "ai-technical-analysis-scanners",
        title: "AI Technical Analysis, Breadth & Sector Rotation",
        summary: "Use multimodal chart analysis, objective price-action rules, indicator scanners, NSE market breadth, and sector rotation tracking to separate broad rallies from narrow index traps.",
        learn: ["Multimodal Chart Analysis", "Price Action Concepts with AI", "Technical Indicator Scanners", "NSE Market Breadth & A/D Ratio", "Sector Rotation Tracking"],
        tags: ["Technicals"],
      },
      {
        slug: "market-intelligence-regimes-briefings",
        title: "Order Flow, Sentiment, Regimes & Daily Briefings",
        summary: "Combine Market Profile and order-flow context, news sentiment scoring, market regime detection, and real-time monitoring into automated pre-market and post-market NIFTY & BANKNIFTY briefings.",
        learn: ["Market Profile & Order Flow with AI", "News & Sentiment Filtering", "Market Regime Detection", "Real-Time Monitoring Assistant", "Pre-Market & Post-Market NIFTY Briefings"],
        tags: ["Technicals"],
      },
      {
        slug: "ai-options-chain-oi-greeks",
        title: "AI for Option Chains, OI, IV & Greeks",
        summary: "Translate dense NSE option chains into plain English by reading Open Interest walls, intraday Change in OI, Implied Volatility regimes, and Delta, Gamma, Theta, and Vega.",
        learn: ["Structuring Options Data for AI", "Reading NSE Option Chains", "OI & Change in OI Signals", "Implied Volatility & IV Crush", "Options Greeks Explained Simply"],
        tags: ["Options"],
      },
      {
        slug: "options-payoffs-hedging-risk-agents",
        title: "Options Payoffs, Spreads & Portfolio Risk Agents",
        summary: "Design conceptual strategy payoff calculators, defined-risk vertical spreads, real-time Greeks monitoring agents, and portfolio-level options risk dashboards.",
        learn: ["Strategy Payoff Calculator Concept", "Vertical Spreads & Hedged Positions", "Greeks Monitoring Agent", "Portfolio-Level Options Risk", "Options Intelligence Dashboard"],
        tags: ["Options"],
      },
      {
        slug: "ai-quantitative-trading-backtesting",
        title: "Quantitative Rules, Backtesting & Realistic Costs",
        summary: "Adopt a quant researcher mindset: convert chart ideas into unambiguous rules across Python, Pine Script, or AmiBroker AFL concepts, verify data quality, and deduct real NSE costs.",
        learn: ["Quant Researcher Persona", "Objective Trading Rules", "Python, Pine Script & AFL Concepts", "CAGR, Drawdown, Sharpe & Sortino", "Brokerage, STT & Slippage Impact", "Overfitting & Curve Fitting"],
        tags: ["Quant"],
      },
      {
        slug: "backtest-validation-sbin-case-study",
        title: "Quant Validation, Monte Carlo & SBIN Case Study",
        summary: "Defend against look-ahead and survivorship bias using walk-forward analysis, parameter stability heatmaps, Monte Carlo drawdowns, and a real 10-year ₹10 lakh SBIN Supertrend case study.",
        learn: ["Look-Ahead & Survivorship Bias", "Out-of-Sample & Walk-Forward Testing", "Parameter Stability Plateaus", "Monte Carlo Drawdown Simulation", "10-Year ₹10L SBIN Supertrend Study"],
        tags: ["Quant"],
      },
    ],
  },
  {
    id: "B",
    name: "Building Digital Traders & Multi-Agent Society",
    desc: "Modules 20–22: OpenAlgo trading ecosystem agents, Sandbox safety, multi-agent orchestration, and a digital investment committee.",
    chapters: [
      {
        slug: "openalgo-ecosystem-live-agents",
        title: "OpenAlgo Ecosystem & Live Monitoring Agents",
        summary: "Understand OpenAlgo as a complete open-source trading ecosystem, its broker-agnostic architecture, APIs, MCP, and CLI interfaces, and how to build read-only live data and portfolio monitors.",
        learn: ["OpenAlgo Trading Ecosystem", "Broker-Agnostic Architecture", "OpenAlgo APIs, MCP & CLI", "Historical & Real-Time Feeds", "Live Market & Portfolio Agents"],
        tags: ["OpenAlgo"],
      },
      {
        slug: "paper-trading-risk-controls-kill-switches",
        title: "Trading Journals, Sandbox & Execution Kill Switches",
        summary: "Build an AI trading journal, test workflows inside OpenAlgo Sandbox paper trading, separate deterministic execution rules from AI reasoning, and enforce human approval plus hard kill switches.",
        learn: ["AI Trading Journal", "Sandbox & Paper Trading", "Deterministic Trading Rules", "Human Approval Before Execution", "Risk Controls & Kill Switches"],
        tags: ["OpenAlgo"],
      },
      {
        slug: "multi-agent-systems-orchestration",
        title: "Multi-Agent Architecture & Orchestration",
        summary: "Move beyond one overloaded prompt by decomposing research into specialized subagents coordinated by a supervisor agent with structured, auditable handoffs.",
        learn: ["Why Multi-Agent Systems Matter", "Subagents & Task Delegation", "Agent Orchestration Patterns", "Supervisor & Worker Agents", "Structured Agent-to-Agent Handoffs"],
        tags: ["Multi-Agent"],
      },
      {
        slug: "parallel-research-debate-consensus",
        title: "Shared Memory, Agent Debate & Consensus",
        summary: "Design shared versus independent agent memory, run parallel research lanes, use structured Bull vs Bear debates to resolve conflicting signals, and manage multi-agent token costs.",
        learn: ["Shared vs Independent Memory", "Parallel Research Agents", "Agent Debate & Consensus", "Resolving Conflicting Signals", "Multi-Agent Cost & Performance"],
        tags: ["Multi-Agent"],
      },
      {
        slug: "specialist-financial-analyst-agents",
        title: "Specialist Research Agents for Your Desk",
        summary: "Design the five core specialist personas on an institutional-style digital research floor: Fundamental, Technical, Quantitative, News & Sentiment, and Macroeconomic Research Agents.",
        learn: ["Fundamental Analyst Agent", "Technical Analyst Agent", "Quantitative Research Agent", "News & Sentiment Agent", "Macroeconomic Research Agent"],
        tags: ["Society"],
      },
      {
        slug: "digital-investment-committee",
        title: "Risk, Devil's Advocate & Digital Investment Committee",
        summary: "Add Options, Portfolio, Risk Management, and Devil's Advocate agents underneath a Chief Investment Officer agent so every trade thesis faces rigorous committee scrutiny.",
        learn: ["Options Research Agent", "Portfolio Management Agent", "Risk Management Agent Veto", "Devil's Advocate Agent", "CIO Agent & Investment Committee"],
        tags: ["Society"],
      },
    ],
  },
  {
    id: "C",
    name: "Evaluation, Security & Reliable Operations",
    desc: "Modules 23–25: Financial AI evals, prompt-injection defense, capital guardrails, local/cloud deployment, and token-budget operations.",
    chapters: [
      {
        slug: "ai-evals-ground-truth-rubrics",
        title: "AI Evals, Ground Truth & Scoring Rubrics",
        summary: "Learn why AI evals differ from trading backtests, how to assemble financial ground-truth datasets, and how to score accuracy, reliability, and consistency using rubrics and LLM-as-a-Judge.",
        learn: ["What Are AI Evals?", "Evals vs Trading Backtesting", "Financial Test Datasets & Ground Truth", "Accuracy, Reliability & Consistency", "Rubrics & LLM-as-a-Judge"],
        tags: ["Evals"],
      },
      {
        slug: "testing-hallucinations-model-tradeoffs",
        title: "Tool Accuracy, Hallucination Checks & Model Trade-offs",
        summary: "Inspect execution traces, catch fabricated financial metrics before they reach your screen, run regression tests after every change, and balance model cost, latency, and quality.",
        learn: ["Evaluating Tool Selection", "Detecting Financial Hallucinations", "Reading Execution Traces", "Regression Testing", "Comparing Models: Cost, Speed & Quality"],
        tags: ["Evals"],
      },
      {
        slug: "ai-security-prompt-injection-privacy",
        title: "AI Security, Prompt Injection & Credential Safety",
        summary: "Protect your trading desk against prompt injection hidden in web pages and filings, prevent sensitive data leakage, isolate broker credentials, and enforce least-privilege tool access.",
        learn: ["Financial AI Security Risks", "Prompt Injection in Finance", "Data Leakage & Privacy", "Protecting API Keys & Credentials", "Least-Privilege Access"],
        tags: ["Security"],
      },
      {
        slug: "sandboxing-capital-limits-governance",
        title: "Sandboxing, Capital Limits & Responsible Governance",
        summary: "Restrict executable tools inside sandboxes, prevent unauthorized trade execution with hard code-level position and capital ceilings, maintain immutable audit logs, and trade responsibly.",
        learn: ["Sandboxing & Tool Restrictions", "Preventing Unauthorized Trades", "Position & Capital Limits", "Immutable Audit Logs", "Responsible AI Governance"],
        tags: ["Security"],
      },
      {
        slug: "deploying-scheduled-agents-observability",
        title: "Local vs Cloud Deployment & Scheduled Agents",
        summary: "Choose between local desk hardware and cloud servers, understand Docker, VMs, and microVMs conceptually, run persistent scheduled market routines, and instrument basic observability.",
        learn: ["Running Agents Locally", "Cloud Server Deployment", "Docker, VMs & MicroVMs Concept", "Persistent & Scheduled Agents", "Agent Observability Basics"],
        tags: ["Operations"],
      },
      {
        slug: "monitoring-recovery-token-budgets",
        title: "Observability, Failure Recovery & Token Budgets",
        summary: "Operate a resilient daily trading desk with structured logs and traces, automatic recovery from broker or feed outages, strict daily token budgets, and controlled prompt and skill updates.",
        learn: ["Logs, Traces & Dashboards", "Agent Failures & Safe Recovery", "Token Budgets & Operating Costs", "Updating Models, Tools & Skills", "Operating a Reliable Trading Desk"],
        tags: ["Operations"],
      },
    ],
  },
  {
    id: "D",
    name: "Capstone Blueprints",
    desc: "Module 26: Ten complete architectural blueprints taking you from a personal research assistant to your own digital society of traders.",
    chapters: [
      {
        slug: "capstones-research-options-quant-lab",
        title: "Capstone Blueprints 1–5: Research, Options & Quant Lab",
        summary: "End-to-end conceptual blueprints for five read-only intelligence systems: Personal Financial Knowledge Assistant, Automated Equity Research, Market Intelligence Dashboard, Options Analytics, and AI Quant Lab.",
        learn: ["Personal Financial Knowledge Assistant", "Automated Equity Research Assistant", "Market Intelligence Dashboard", "Options Analytics Assistant", "AI Quant Research Lab"],
        tags: ["Capstones"],
      },
      {
        slug: "capstones-trading-desk-digital-society",
        title: "Capstone Blueprints 6–10: Your Digital Society of Traders",
        summary: "End-to-end conceptual blueprints for five operational systems: Automated Trading Journal, Digital Portfolio Risk Manager, AI Paper Trading System, Multi-Agent Investment Committee, and Your Digital Society of Traders.",
        learn: ["Automated Trading Journal", "Digital Portfolio Risk Manager", "AI Paper Trading System", "Multi-Agent Investment Committee", "Your Digital Society of Traders"],
        tags: ["Capstones"],
      },
    ],
  },
];

let _n = 0;
for (const _p of PARTS) for (const _c of _p.chapters) _c.n = ++_n;

export const CHAPTERS = PARTS.flatMap((p) =>
  p.chapters.map((c) => ({ ...c, part: p.id, partName: p.name }))
).sort((a, b) => a.n - b.n);

export function chapterBySlug(slug) {
  return CHAPTERS.find((c) => c.slug === slug) || null;
}

export const TAG_CLASS = {
  Fundamentals: "idx",
  Technicals: "nse",
  Options: "nfo",
  Quant: "afl",
  OpenAlgo: "live",
  "Multi-Agent": "py",
  Society: "mcx",
  Evals: "idx",
  Security: "mcx",
  Operations: "nse",
  Capstones: "live",
};
