// Non-translatable data for /features: icons, "New" flags and tier ids.
// Text lives in ./content/<locale>.js, keyed by the same item ids.
// "New" marks features added or substantially upgraded between mid-October and 13 December 2026
// (OpenAlgo 2.0.2.8 to 2.0.4.2). Unreleased 2.0.4.3 changes are not listed on the page.

export const tierIds = ["major", "core", "ecosystem", "utilities"]

export const newItems = new Set([
  // Tier 1
  "charting-terminal", "openscript", "ai-agent", "agent-automations", "options-analytics",
  "investor-tools", "sandbox", "companion-apps", "sdk-backtesting", "mcp",
  // Charting
  "indicators", "drawing-tools", "custom-intervals", "mtf-studies", "chart-export", "openscript-strategies",
  // Orders
  "options-orders", "action-center", "modify-waiting-sl", "lost-reply", "freeze-limits",
  // Options and investing
  "strike-profile", "options-accuracy", "sector-rotation",
  // Strategy and sandbox
  "python-editor", "python-schedule", "sandbox-charges", "sandbox-calculator", "charges-api",
  // AI agent details
  "agent-charts", "agent-bots", "agent-engines", "agent-routines", "agent-watches", "agent-inbox",
  "agent-chat-apps", "agent-connectors", "agent-cost", "agent-chat-ux", "agent-web",
  // Ecosystem
  "desktop", "desktop-ngrok", "mobile", "tv", "device-signin", "connected-devices", "chart-sync",
  "device-watchlists", "download-page", "python-sdk", "sdk-backtest-detail", "sdk-live", "mt5-nt8",
  "chrome", "remote-mcp", "alerts-page", "slack-discord", "broker-setup", "new-brokers", "crypto-broker",
  "order-updates", "fyers-plans",
  // Utilities
  "history", "master-contract", "instruments-api", "calendar", "feed-quality", "latency",
  "diagnostics", "password-reset", "api-keys", "login-security", "channel-security", "no-secrets-logs",
  "evals", "indian-formats",
])

export const groupIcons = {
  "major-all": "Sparkles",
  charting: "CandlestickChart",
  orders: "ListOrdered",
  options: "Sigma",
  investing: "PieChart",
  strategy: "Workflow",
  "sandbox-details": "FlaskConical",
  ai: "Bot",
  apps: "MonitorSmartphone",
  sdks: "Code2",
  "ai-integrations": "Brain",
  alerts: "BellRing",
  brokers: "Building2",
  data: "Database",
  monitoring: "Activity",
  security: "ShieldCheck",
  infra: "Server",
  ui: "Palette",
  community: "Users",
}

export const itemIcons = {
  "charting-terminal": "CandlestickChart",
  openscript: "FileCode2",
  "ai-agent": "Bot",
  "agent-automations": "CalendarClock",
  "strategy-builder": "Wand2",
  "option-chain": "Layers",
  "options-analytics": "Sigma",
  "investor-tools": "PieChart",
  sandbox: "FlaskConical",
  "unified-api": "Network",
  "companion-apps": "MonitorSmartphone",
  "strategy-module": "ShieldCheck",
  "python-host": "Code2",
  "sdk-backtesting": "History",
  flow: "Workflow",
  webhooks: "Webhook",
  mcp: "MessageCircle",
  historify: "Database",
}
