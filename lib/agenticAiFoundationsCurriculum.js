// Single source of truth for "Agentic AI for Finance (Part 1): Foundations & Engineering"
// 34 chapters across 16 modules (Parts 1–3 of the full syllabus + Live LLM Evaluation).
// Slugs form the /agentic-ai-foundations/<slug> URLs: keep them stable.

export const SERIES_TITLE = "Agentic AI for Finance (Part 1): Foundations & Engineering";
export const SERIES_SUB =
  "Build Your Own Digital Trading Desk (Parts 1–3: Understanding AI, Mastering AI Engineering & Connecting AI with the Real World). A beginner-friendly, concept-first course for stock, F&O and systematic traders: no heavy programming required.";

export const PARTS = [
  {
    id: "M1",
    name: "Module 1: Introduction to Artificial Intelligence",
    desc: "Understanding the evolution of AI, how it differs from fixed trading rules, and what modern LLMs and multimodal models can and cannot do in financial markets.",
    chapters: [
      {
        slug: "what-is-ai-and-machine-learning",
        title: "What Is AI, Machine Learning & Deep Learning?",
        summary: "How artificial intelligence evolved from rigid if-then rules to machine learning and deep neural networks: explained through familiar stock market analogies.",
        learn: ["What Artificial Intelligence really means", "A brief history of AI", "Traditional software vs AI", "Machine learning from market data", "Deep learning and neural layers"],
        tags: ["AI Basics"],
      },
      {
        slug: "llms-and-multimodal-ai-in-finance",
        title: "LLMs, Frontier Models & Multimodal AI in Markets",
        summary: "Predictive vs generative AI, what Large Language Models are, comparing ChatGPT, Claude, Gemini and Grok, multimodal chart/PDF reading, and realistic limits in trading.",
        learn: ["Predictive AI vs generative AI", "What a Large Language Model is", "ChatGPT, Claude, Gemini and Grok compared", "Multimodal AI for charts and filings", "Capabilities and limitations in financial markets"],
        tags: ["AI Basics"],
      },
    ],
  },
  {
    id: "M2",
    name: "Module 2: Understanding the Brain of an LLM",
    desc: "How an LLM breaks financial text into tokens, weighs information through neural parameters, maps meaning with embeddings, predicts the next token, and sometimes hallucinates.",
    chapters: [
      {
        slug: "neurons-parameters-and-tokens",
        title: "Neurons, Parameters & How Tokenization Works",
        summary: "Inside the brain of an LLM: artificial neurons, neural networks, weights, biases, parameters, tokenization, and why input, output and reasoning tokens drive your costs.",
        learn: ["Artificial neurons and perceptrons", "How neural networks layer decisions", "Weights, biases and parameters", "Tokens and tokenization", "Input, output and reasoning tokens"],
        tags: ["LLM Core"],
      },
      {
        slug: "embeddings-next-token-and-hallucinations",
        title: "Embeddings, Next-Token Prediction & Hallucinations",
        summary: "How AI maps financial concepts into vector space, why next-token prediction feels intelligent yet causes hallucinations, and how traders verify every number.",
        learn: ["Embeddings and semantic similarity", "Vectors as financial concept maps", "How AI represents words, numbers and tickers", "Next-token prediction explained simply", "Why LLMs hallucinate and how to catch it"],
        tags: ["LLM Core"],
      },
    ],
  },
  {
    id: "M3",
    name: "Module 3: Understanding Modern AI Architecture",
    desc: "Visual, math-free explanations of Transformers, multi-head self-attention, context windows, Mixture of Experts (MoE), and test-time reasoning models.",
    chapters: [
      {
        slug: "transformers-and-attention",
        title: "From RNNs to Transformers & Multi-Head Attention",
        summary: "Why older sequential RNNs and LSTMs forgot long market reports, and how Transformers, self-attention, multi-head attention and positional encoding changed everything.",
        learn: ["RNNs and LSTMs in plain English", "The Transformer breakthrough", "Attention and self-attention", "Multi-head attention as a research desk", "Positional encoding for word order"],
        tags: ["Architecture"],
      },
      {
        slug: "context-windows-moe-and-reasoning",
        title: "Context Windows, Mixture of Experts & Reasoning Models",
        summary: "Understanding working-memory context windows, dense vs Mixture of Experts (MoE) architectures, total vs active parameters, and how reasoning models spend extra compute to think.",
        learn: ["Context windows as a trading desk", "Dense models vs Mixture of Experts", "Total parameters vs active parameters", "Reasoning models and test-time compute", "Choosing fast vs thinking models"],
        tags: ["Architecture"],
      },
    ],
  },
  {
    id: "M4",
    name: "Module 4: How AI Models Are Trained",
    desc: "How raw web data (Common Crawl & FineWeb) becomes a reasoning assistant through pre-training, SFT, RL and RLHF: plus LLM psychology and why AI is leaping ahead in coding, animation and games.",
    chapters: [
      {
        slug: "pretraining-sft-and-rl",
        title: "Training Data, Pre-Training, Post-Training & RL",
        summary: "Follow the lifecycle of a modern LLM from massive pre-training data to post-training, Supervised Fine-Tuning (SFT) and Reinforcement Learning (RL).",
        learn: ["What goes into training data", "Pre-training a base model", "Post-training for helpful behaviour", "Supervised Fine-Tuning (SFT)", "Reinforcement Learning for reasoning"],
        tags: ["Training"],
      },
      {
        slug: "rlhf-distillation-lora-and-quantization",
        title: "RLHF, Distillation, LoRA & Quantization",
        summary: "How human feedback aligns models, how distillation creates fast smaller models, how LoRA/QLoRA adapt models cheaply, and how quantization fits LLMs onto desk GPUs.",
        learn: ["RLHF and human preference alignment", "Model distillation (teacher to student)", "LoRA and QLoRA adapters", "Quantization (FP16 to 4-bit)", "Training vs fine-tuning vs inference"],
        tags: ["Training"],
      },
      {
        slug: "llm-psychology-hallucinations-memory-tools",
        title: "How LLMs Behave: Hallucinations, Memory, Tools & Jagged Intelligence",
        summary: "A trader's field guide to LLM psychology: fuzzy parametric weights vs crisp context-window memory, why models need tokens to think, tokenization slips, tool grounding, and jagged intelligence.",
        learn: ["Weights vs context-window working memory", "Why models need tokens to think", "Tokenization quirks in spelling and math", "Hallucinations and tool grounding", "Designing workflows around jagged intelligence"],
        tags: ["Training", "Psychology"],
      },
      {
        slug: "ai-coding-animation-games-feedback-loops",
        title: "Why AI Is Getting Better at Coding, Motion Graphics, Animation & Games",
        summary: "How verifiable feedback loops, code-as-visuals (SVG, Canvas, Manim, Remotion, WebGL), and vision-in-the-loop critique accelerate AI in software, animation, games, and trading tools.",
        learn: ["Verifiable ground truth in coding", "Code-as-visuals for motion graphics & animation", "Vision-in-the-loop frame critique", "How AI builds and tests games", "Applying build-run-inspect-fix to trading tools"],
        tags: ["Training", "Agents"],
      },
    ],
  },
  {
    id: "M5",
    name: "Module 5: AI Models, Hardware & Economics",
    desc: "Open-weight vs proprietary models, GPU VRAM realities, running local AI with Ollama and vLLM, latency vs throughput, and token pricing economics for traders.",
    chapters: [
      {
        slug: "open-weight-models-and-hardware",
        title: "Open-Weight vs Proprietary Models & Hardware",
        summary: "Deciding between cloud APIs and private open-weight models (7B to 70B+), understanding CPU vs GPU and RAM vs VRAM, and what inference engines actually do.",
        learn: ["Open-weight vs proprietary models", "7B, 14B, 32B and 70B model sizes", "CPU, GPU, RAM and VRAM explained", "Estimating VRAM requirements", "What inference engines do"],
        tags: ["Economics"],
      },
      {
        slug: "local-ai-pricing-and-model-selection",
        title: "Local AI, Latency, Token Pricing & Choosing Models",
        summary: "Running private models locally with Ollama, llama.cpp, vLLM and SGLang, measuring latency and tokens/sec, using prompt caching, and picking the right model per financial task.",
        learn: ["Local AI with Ollama", "llama.cpp, vLLM and SGLang", "Latency, throughput and TPS", "API pricing, prompt caching and token budgets", "Choosing the right model for financial tasks"],
        tags: ["Economics"],
      },
    ],
  },
  {
    id: "M6",
    name: "Module 6: Prompt Engineering",
    desc: "The first AI engineering discipline: briefing models with clear roles, system instructions, few-shot examples, financial personas, low temperature, and strict structured outputs.",
    chapters: [
      {
        slug: "prompt-engineering-foundations",
        title: "Prompt Engineering: Roles, Instructions & Few-Shot",
        summary: "How to communicate with an LLM like a senior trader briefing a junior analyst using system, developer and user instructions, explicit constraints, and few-shot examples.",
        learn: ["What prompt engineering really is", "Communicating like a desk colleague", "System, developer and user instructions", "Roles, objectives and constraints", "Zero-shot vs few-shot prompting"],
        tags: ["Prompting"],
      },
      {
        slug: "financial-personas-and-structured-outputs",
        title: "Financial Personas, Temperature & Structured Outputs",
        summary: "Building quant and risk personas, breaking down complex analysis, tuning temperature and Top-P for finance, enforcing JSON/tables, and iterating a Supertrend research prompt.",
        learn: ["Designing financial and quant personas", "Breaking complex problems into steps", "Temperature and Top-P for trading", "Structured JSON and table outputs", "Iterative refinement with a Supertrend persona"],
        tags: ["Prompting"],
      },
    ],
  },
  {
    id: "M7",
    name: "Module 7: Context Engineering",
    desc: "The second discipline: curating everything inside the context window (filings, CSVs, rules and memory) while preventing context rot and overload.",
    chapters: [
      {
        slug: "context-engineering-and-context-rot",
        title: "Context Engineering, Window Limits & Context Rot",
        summary: "Why prompt engineering is only half the battle, how context windows actually behave under load, what causes context rot, and how to feed clean market data and trading rules.",
        learn: ["What context engineering means", "Prompt vs full context", "Context window limits in practice", "Context rot and information overload", "Supplying clean market data, reports and rules"],
        tags: ["Context"],
      },
      {
        slug: "documents-memory-and-compaction",
        title: "PDFs, Memory, Compaction & Reusable Research Context",
        summary: "Working effectively with earnings PDFs, chart screenshots and CSVs, separating short-term from long-term memory, compacting long sessions, and building reusable desk context.",
        learn: ["Working with PDFs, charts and CSVs", "Short-term vs long-term memory", "Context compression and compaction", "Selection and retrieval discipline", "Building a reusable financial research pack"],
        tags: ["Context"],
      },
    ],
  },
  {
    id: "M8",
    name: "Module 8: Knowledge Engineering & RAG",
    desc: "The third discipline: overcoming frozen knowledge cutoffs with Retrieval-Augmented Generation (RAG), smart chunking, vector databases, hybrid search and reranking.",
    chapters: [
      {
        slug: "rag-chunking-and-vector-databases",
        title: "RAG, Document Chunking & Vector Databases",
        summary: "How RAG grounds LLMs in your own NSE filings, SEBI circulars and trading journals using document chunking, embedding models and vector databases.",
        learn: ["Why knowledge cutoffs matter in markets", "How RAG works end to end", "Document processing and table-safe chunking", "Choosing embedding models", "What vector databases actually store"],
        tags: ["RAG"],
      },
      {
        slug: "hybrid-search-reranking-and-knowledge-bases",
        title: "Hybrid Search, Reranking & Personal Knowledge Bases",
        summary: "Combining semantic and keyword search so exact NSE tickers never get missed, boosting precision with rerankers, deciding RAG vs fine-tuning, and designing your personal research library.",
        learn: ["Semantic search strengths and blind spots", "Keyword (BM25) and hybrid search", "How reranking improves top-k evidence", "RAG vs fine-tuning for finance", "Architecting a personal financial knowledge base"],
        tags: ["RAG"],
      },
    ],
  },
  {
    id: "M9",
    name: "Module 9: Agentic Engineering",
    desc: "The fourth discipline: moving from passive chatbots to goal-driven agents equipped with planning, tool calling, persistent state and human-in-the-loop oversight.",
    chapters: [
      {
        slug: "chatbots-workflows-and-agent-anatomy",
        title: "Chatbots vs Workflows vs Agents & Agent Anatomy",
        summary: "The crisp difference between chatbots, deterministic workflows and autonomous agents, the four components of agent anatomy, and how agents decompose research goals.",
        learn: ["What agentic engineering covers", "Chatbots vs workflows vs agents", "Anatomy of an AI agent", "Roles, goals and responsibilities", "Planning and task decomposition"],
        tags: ["Agents"],
      },
      {
        slug: "tool-calling-memory-and-autonomy",
        title: "Tool Calling, Agent Memory & Human-in-the-Loop",
        summary: "How tool/function calling connects LLMs to live quotes and calculators, how agents track state, levels of trading autonomy, and designing your first financial research agent.",
        learn: ["Tool and function calling explained", "Agent memory and working state", "How agents make decisions", "Human-in-the-loop and autonomy levels", "Designing your first financial research agent"],
        tags: ["Agents"],
      },
    ],
  },
  {
    id: "M10",
    name: "Module 10: Harness Engineering",
    desc: "The fifth discipline: wrapping raw models in disciplined workspaces with file access, terminal tools, isolated sandboxes, AGENTS.md standing orders, and policy hooks.",
    chapters: [
      {
        slug: "agent-harnesses-and-coding-workspaces",
        title: "Agent Harnesses: Model vs Workspace & Tool Access",
        summary: "Why the harness matters as much as the model, how modern coding/research harnesses like Claude Code and Codex work, and how safe file, folder and terminal access operate.",
        learn: ["What an agent harness is", "Model capability vs harness quality", "How Claude Code and Codex operate", "Controlled file and folder access", "Terminal and application integration"],
        tags: ["Harness"],
      },
      {
        slug: "sandboxes-agents-md-and-hooks",
        title: "Sandboxes, AGENTS.md, Hooks & Reusable Skills",
        summary: "Configuring permissions and isolated sandboxes, encoding desk conventions in AGENTS.md / CLAUDE.md, automating checks with hooks and skills, and setting up your financial workspace.",
        learn: ["Tools, permissions and environments", "Sandboxes and blast-radius isolation", "AGENTS.md and CLAUDE.md rule files", "Hooks, skills and reusable instructions", "Designing a personalised financial AI workspace"],
        tags: ["Harness"],
      },
    ],
  },
  {
    id: "M11",
    name: "Module 11: Loop Engineering",
    desc: "The sixth discipline (part A): building reliable Plan-Act-Observe-Evaluate cycles, ReAct reasoning, self-correction, smart retries, stop rules and hard cost guards.",
    chapters: [
      {
        slug: "execution-loops-and-react",
        title: "Loop Engineering: Plan-Act-Observe & ReAct",
        summary: "How agents iterate through Plan-Act-Observe-Evaluate cycles, why the ReAct pattern pairs reasoning with live tool output, and how closed feedback loops improve research quality.",
        learn: ["What loop engineering is", "The agent execution loop", "Plan-Act-Observe-Evaluate cycle", "The ReAct pattern in finance", "Closed feedback loops"],
        tags: ["Loops"],
      },
      {
        slug: "reflection-retries-and-cost-guards",
        title: "Self-Correction, Retries, Stop Rules & Cost Guards",
        summary: "Teaching agents to reflect and verify their own drafts, handling API errors safely, setting stopping conditions and iteration caps, and preventing runaway token bills.",
        learn: ["Reflection and self-correction passes", "Smart retry and error recovery", "Stopping conditions and iteration limits", "Preventing infinite loops and cost spikes", "Building an iterative financial research loop"],
        tags: ["Loops"],
      },
    ],
  },
  {
    id: "M12",
    name: "Module 12: Graph Engineering",
    desc: "The sixth discipline (part B): orchestrating multi-step workflows as explicit nodes, conditional branches, parallel lanes, cyclic graphs and human checkpoints.",
    chapters: [
      {
        slug: "graph-engineering-nodes-and-branching",
        title: "Graph Engineering: Nodes, Edges, Branching & Parallelism",
        summary: "Modeling trading research as a graph of nodes, edges and shared state, moving from sequential steps to conditional market-regime branching and parallel data gathering.",
        learn: ["What graph engineering solves", "Nodes, edges and shared state", "Sequential workflows", "Conditional branching by market regime", "Parallel execution for faster briefs"],
        tags: ["Graphs"],
      },
      {
        slug: "dags-stateful-graphs-and-six-disciplines",
        title: "DAGs, Cyclic Graphs, Checkpoints & The Six Disciplines",
        summary: "Comparing DAGs with cyclic stateful workflows, adding routing nodes and human approval checkpoints, and uniting all six AI engineering disciplines into one clear reference map.",
        learn: ["DAGs vs cyclic stateful workflows", "Routing and decision nodes", "Checkpoints and human approval gates", "Multi-step financial research graph", "The Six AI Engineering Disciplines compared"],
        tags: ["Graphs"],
      },
    ],
  },
  {
    id: "M13",
    name: "Module 13: APIs, MCP, CLI & Agent Skills",
    desc: "Connecting AI to real market infrastructure through REST APIs, live WebSocket streams, JSON payloads, API security, Model Context Protocol (MCP), CLIs and reusable Skills.",
    chapters: [
      {
        slug: "apis-rest-websockets-and-json",
        title: "APIs, REST, WebSockets, JSON & Authentication",
        summary: "How software systems talk to each other: REST snapshots vs live WebSocket tick streams, reading JSON payloads without being a programmer, and keeping broker API keys safe.",
        learn: ["What an API is in plain English", "REST APIs for on-demand snapshots", "WebSockets for live price streaming", "JSON and structured market data", "API keys, tokens and safe authentication"],
        tags: ["Connectivity"],
      },
      {
        slug: "mcp-cli-and-agent-skills",
        title: "MCP, CLIs & Reusable Financial Agent Skills",
        summary: "How Model Context Protocol (MCP) acts as USB-C for AI apps, how hosts, clients and servers connect, comparing MCP vs CLI vs direct APIs, and packaging financial agent skills.",
        learn: ["What MCP is and why it matters", "MCP hosts, clients and servers", "Command-Line Interfaces (CLIs) for agents", "MCP vs CLI vs direct API trade-offs", "Building reusable financial agent skills"],
        tags: ["Connectivity"],
      },
    ],
  },
  {
    id: "M14",
    name: "Module 14: AI-Assisted Programming & Vibe Coding",
    desc: "Building custom financial tools without prior coding experience, understanding vibe coding, Python's financial ecosystem, clear specifications, debugging, Git and verification.",
    chapters: [
      {
        slug: "vibe-coding-and-python-concepts",
        title: "Vibe Coding, Coding Agents & Python for Traders",
        summary: "How non-programmers build real screeners and dashboards with AI coding agents, navigating files and terminals safely, and understanding Python libraries conceptually through finance.",
        learn: ["What vibe coding really means", "How AI coding agents work", "Files, folders and terminals demystified", "Understanding Python conceptually via finance", "Libraries, packages and environments"],
        tags: ["Vibe Coding"],
      },
      {
        slug: "specs-debugging-git-and-review",
        title: "Trading Specs, Debugging, Git & Reviewing AI Tools",
        summary: "Translating trading ideas into crisp specifications, designing your first financial app, debugging errors alongside AI, protecting work with Git, and auditing every formula.",
        learn: ["Converting trading ideas into specs", "Designing your first financial app", "Reading errors and debugging with AI", "Git and GitHub as a safety net", "Testing and reviewing AI-generated tools"],
        tags: ["Vibe Coding"],
      },
    ],
  },
  {
    id: "M15",
    name: "Module 15: AI Workflow Automation",
    desc: "Putting your digital desk on autopilot with visual builders like n8n, triggers, webhooks, cron schedules, spreadsheet updates, and pre-market alerts to Telegram, Slack and email.",
    chapters: [
      {
        slug: "workflow-automation-n8n-and-triggers",
        title: "Workflow Automation, n8n, Webhooks & Cron Jobs",
        summary: "Visual workflow automation with n8n, connecting triggers and actions, reacting instantly with webhooks, and scheduling repeatable market routines with cron jobs.",
        learn: ["What workflow automation unlocks", "n8n and visual workflow builders", "Triggers, actions and data mapping", "Webhooks for event-driven alerts", "Scheduled tasks and cron jobs"],
        tags: ["Automation"],
      },
      {
        slug: "sheets-alerts-and-premarket-workflows",
        title: "Sheets, Alerts & Event-Driven Pre-Market Workflows",
        summary: "Automating browser research, Excel and Google Sheets logging, structured email reports, and Telegram/Discord/Slack alerts to build a complete pre-market financial routine.",
        learn: ["Browser research automation", "Excel and Google Sheets automation", "Automated email and report generation", "Telegram, Discord and Slack alerts", "Event-driven pre-market financial workflows"],
        tags: ["Automation"],
      },
    ],
  },
  {
    id: "M16",
    name: "Module 16: Evaluating LLMs & Autonomous GUI Agents",
    desc: "How to evaluate LLMs using live Arena and Artificial Analysis metrics, and how to safely deploy Browser Use and Computer Use agents when structured APIs aren't available.",
    chapters: [
      {
        slug: "evaluating-llms-arena-and-artificial-analysis",
        title: "Evaluating LLMs: Arena & Artificial Analysis Metrics",
        summary: "Why static marketing benchmarks mislead, how to read Arena blind Elo rankings, 95% confidence intervals, and pairwise win rates, and how to use Artificial Analysis Intelligence Index, Cost per Task, Pareto frontiers, tokens/sec, and TTFT to pick the right model for trading workflows.",
        learn: [
          "Why static marketing benchmarks mislead builders",
          "Arena blind Elo rankings, 95% confidence intervals & pairwise win rates",
          "Artificial Analysis Intelligence Index vs Cost per Task & Pareto frontiers",
          "Output speed (tokens/sec), Time to First Token (TTFT) & 1M context trade-offs",
          "Matching LLM metrics to real trading desk and OpenAlgo workloads",
        ],
        tags: ["Evaluation"],
      },
      {
        slug: "browser-use-and-computer-use-agents",
        title: "Browser Use & Computer Use Agents",
        summary: "When APIs aren't enough: how DOM-based Browser Use agents and pixel-based Computer Use agents work, the 4-level automation escalation ladder (API/MCP → CLI → Browser Use → Computer Use), and essential trading desk safety guardrails.",
        learn: [
          "Why APIs aren't always enough for portals and legacy tools",
          "Browser Use agents: DOM & accessibility-tree automation",
          "Computer Use agents: vision screenshots & OS cursor loops",
          "The 4-level escalation ladder: API/MCP to Computer Use",
          "Prompt-injection defense, sandboxing & human-in-the-loop guardrails",
        ],
        tags: ["Automation", "Agents"],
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
  "AI Basics": "idx",
  "LLM Core": "nse",
  Architecture: "nfo",
  Training: "py",
  Economics: "mcx",
  Prompting: "idx",
  Context: "nse",
  RAG: "nfo",
  Agents: "py",
  Harness: "afl",
  Loops: "mcx",
  Graphs: "live",
  Connectivity: "idx",
  "Vibe Coding": "py",
  Automation: "live",
  Evaluation: "nse",
};
