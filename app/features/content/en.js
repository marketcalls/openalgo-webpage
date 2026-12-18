// English text of /features (the master copy). Other languages mirror this shape exactly.
// Every feature has a stable id; icons and "New" flags live in ../featuresData.js.
// Describes OpenAlgo 2.0.4.2 (13 December 2026). Keep the wording "complete trading ecosystem".
const content = {
  meta: {
    title: "Features",
    subtitle: "Everything inside OpenAlgo, a complete trading ecosystem",
    intro: "OpenAlgo is a free, open-source, self-hosted complete trading ecosystem for traders and investors. Chart, analyse options, test ideas, run strategies, automate orders across 40 broker plugins, and ask an AI agent, all from your own server. The major features come first; the smaller and power-user features are listed further down.",
    updated: "Covers OpenAlgo 2.0.4.2, released 13 December 2026",
    company: "OpenAlgo is part of the Openflare Technologies Ecosystem, created by Rajandran R and developed and maintained by Openflare Technologies."
  },
  stats: [
    { value: "40", label: "Broker plugins" },
    { value: "20", label: "Options and portfolio tools" },
    { value: "113", label: "Built-in chart indicators" },
    { value: "90", label: "Drawing tools" },
    { value: "12+", label: "SDKs and connectors" },
    { value: "190+", label: "Features on this page" }
  ],
  ui: {
    jumpTo: "Jump to",
    searchLabel: "Search features",
    searchPlaceholder: "Search features, for example straddle, GTT, Telegram",
    clear: "Clear search",
    resultsOne: "1 feature matches",
    resultsMany: "{n} features match",
    noResults: "No features match your search. Try another word, or clear the search.",
    newBadge: "New",
    newNote: "New marks features added or substantially upgraded between mid-October and 13 December 2026.",
    showAll: "Show all features"
  },
  tiers: [
    {
      id: "major",
      title: "Major features for traders and investors",
      intro: "The features traders and investors use most, and the ones that changed most in the last two months.",
      groups: [
        {
          id: "major-all",
          title: "",
          items: [
            { id: "charting-terminal", title: "Charting Terminal", desc: "A full-screen charting terminal at /trading built on OpenAlgo Charts, a from-scratch canvas engine with 19 chart types, 113 built-in indicators and 90 drawing tools. Read the chart, set alerts and trade from it, all on your broker's live feed." },
            { id: "openscript", title: "OpenScript: Custom Indicators and Strategies", desc: "Write your own studies and strategies in OpenScript, the open trading language built into /trading. The editor compiles on every save and names the line, the error and the fix. Backtest a strategy on the chart, then deploy it on the server." },
            { id: "ai-agent", title: "Built-in AI Trading Agent with Bots", desc: "Ask for a chart, an indicator, an option chain or a strategy in plain English at /agent or in the /trading side panel. Every chat belongs to a bot with its own instructions, model, memory, learned skills, journal and limits. Answers can come from any LiteLLM model, your ChatGPT plan, a local Ollama model, or Claude Code, Codex and Grok Build signed in on your server. Every order waits for your approval." },
            { id: "agent-automations", title: "Agent Automations, Watches and Inbox", desc: "A bot runs a routine on a schedule to the minute, on a webhook or on an order event, as Code, AI, or Check then AI. It watches a price or an order and comes back when it happens. The Inbox holds only what needs you, and routine results are reported into the bot's chat and to Telegram, WhatsApp, Slack or Discord." },
            { id: "strategy-builder", title: "Options Strategy Builder", desc: "Build multi-leg option strategies, see live Greeks and the payoff at expiry and today, test what-if scenarios for price, time and volatility, and send the full basket to your broker in one click." },
            { id: "option-chain", title: "Live Option Chain", desc: "A live option chain with Greeks, open interest, volume and bid/ask for every strike. Click any strike to trade it instantly, or open it on the chart." },
            { id: "options-analytics", title: "Options Analytics Suite", desc: "Read positioning and volatility with OI Tracker, OI Range, Max Pain, Straddle Chart, Straddle PnL Simulator, Volatility Surface, GEX Dashboard, Strike Profile, Gamma Density, IV Smile, OI Profile, Option Greeks and the futures Arbitrage scanner." },
            { id: "investor-tools", title: "Portfolio and Investor Tools", desc: "For investors: backtest a weighted portfolio against an index with real costs, measure SIP returns with XIRR, grade the holdings you own, and see which sectors, stocks and indices are leading or lagging on the Sector Rotation map." },
            { id: "sandbox", title: "Analyzer Mode and Sandbox Paper Trading", desc: "Practise with Rs. 1 Crore of virtual capital on live market data: real prices, real margins, and now real brokerage and statutory charges on every fill, with zero risk to your money. Switch any order flow between Live and Analyze from the top bar." },
            { id: "unified-api", title: "One API for 40 Broker Plugins", desc: "One REST API and one WebSocket feed work across 40 broker plugins, with one common symbol format. Write your order logic once and switch brokers without rewriting code." },
            { id: "companion-apps", title: "Desktop, Mobile and TV Apps with Device Sign-in", desc: "OpenAlgo Desktop runs the ecosystem on Windows, macOS and Linux with nothing to set up. OpenAlgo Mobile and OpenAlgo TV sign in with a short code or QR code you approve on the web, never seeing your API key, and your /trading chart setup and watchlists sync to them." },
            { id: "strategy-module", title: "Strategy Engine with Risk Management", desc: "Run option baskets or signal-driven legs at /strategy, deployed from OpenScript or driven by TradingView alerts, with per-leg stop-loss, target and trailing built in, a basket lock-profit floor and a daily loss limit that survives a restart." },
            { id: "python-host", title: "Python Strategy Host", desc: "Upload and run your Python strategies inside OpenAlgo at /python, each in its own isolated process, scheduled on IST start and stop times with live logs in the browser. No extra server, no cron jobs." },
            { id: "sdk-backtesting", title: "Python SDK Backtesting and Live Trading", desc: "The OpenAlgo Python SDK 2.4.1 backtests strategies with Indian brokerage and taxes, produces a full tearsheet, runs walk-forward and robustness checks, and trades live with bt.live. It includes 146 technical indicators in openalgo.ta." },
            { id: "flow", title: "Flow: No-Code Strategy Builder", desc: "Drag and drop a strategy on a canvas at /flow: connect market data, indicators, conditions, order actions and notifications without writing code. Trigger it on a schedule, by webhook, or from price and order updates." },
            { id: "webhooks", title: "TradingView, Chartink, AmiBroker and GoCharting Automation", desc: "Any TradingView alert, Pine Script strategy, Chartink scanner, AmiBroker AFL signal or GoCharting alert can place real orders at your broker through an OpenAlgo webhook." },
            { id: "mcp", title: "MCP for AI Assistants", desc: "Connect Claude, Cursor, Windsurf or ChatGPT to your OpenAlgo and place orders, check positions and pull live prices just by asking. Use the local MCP server, or Remote MCP over HTTPS with OAuth 2.1, which is now safe by default: approval is required and order placement is off until you allow it." },
            { id: "historify", title: "Historify Data Warehouse", desc: "Download broker history into your own local store at /historify, schedule top-ups, export CSV or Parquet, and serve charts, portfolio tools and backtests from it." }
          ]
        }
      ]
    },
    {
      id: "core",
      title: "Core trading, charting, options and strategy features",
      intro: "The day-to-day tools behind the chart, the order ticket, the options desk and your strategies.",
      groups: [
        {
          id: "charting",
          title: "Charting Terminal",
          items: [
            { id: "chart-types", title: "19 Chart Types", desc: "Candles, bars, line, area and more, plus Heikin Ashi, Renko, Range Bars, Line Break, Point & Figure and Kagi, which form live as the price moves, with their own settings." },
            { id: "indicators", title: "113 Built-in Indicators", desc: "Trend, momentum, volume and volatility studies, including Pivot Points Standard with six level sets, plus Open Interest, Open Interest Change and Open Interest Buildup." },
            { id: "drawing-tools", title: "90 Drawing Tools", desc: "Trend lines, channels including regression and pitchfork variants, Fibonacci and Gann fans and arcs, Elliott wave counts with degree labels, shapes, text and measurement tools, with magnet and keep-tool-selected modes." },
            { id: "custom-intervals", title: "Custom Intervals", desc: "Add any interval, such as 7 minutes from 1-minute bars or weeks, months and quarters from daily bars, and star your favourites for quick access." },
            { id: "mtf-studies", title: "Higher-Timeframe Studies", desc: "Show a study from a higher timeframe on a lower one, such as a daily EMA 200 on a five-minute chart, calculated independently of the chart interval." },
            { id: "session-profiles", title: "TPO and Session Volume Profile", desc: "Time Price Opportunity (Market Profile) and Session Volume Profile chart types, with POC, VAH and VAL lines, developing levels, and day, week or month periods." },
            { id: "market-replay", title: "Market Replay", desc: "Replay past bars on one chart or on every chart in the layout with one shared clock, and practise reading price action bar by bar." },
            { id: "chart-alerts", title: "Chart and Study Alerts", desc: "Right-click a price, a study plot or a drawing to set an alert there, including alerts raised by alert() and signal() in OpenScript, and follow every trigger in the alert log." },
            { id: "one-click", title: "One-Click Chart Trading", desc: "Buy and sell from the chart panel or the right-click menu with market, limit and stop rows. With One-Click off, every order is checked and confirmed first." },
            { id: "multi-chart", title: "Multi-Chart Layouts and Sync", desc: "Up to eight chart panes in presets, or sixteen in an imported workspace, with optional sync of symbol, interval, time range and crosshair." },
            { id: "workspaces", title: "Workspaces and Indicator Templates", desc: "Save complete chart grids as named workspaces, and save sets of studies as templates to apply on any symbol." },
            { id: "compare", title: "Compare Symbols", desc: "Overlay several symbols as price, percentage change, indexed to 100 or on their own scale." },
            { id: "bottom-dock", title: "Bottom Dock", desc: "Orders, positions, trades and GTT orders across every symbol under the chart, with running open P&L and working-order counts, and actions to modify, cancel or exit." },
            { id: "watchlist", title: "Watchlists", desc: "Lists of instruments with live prices, change and change % by default, customisable columns, stored on the server so they follow you between devices." },
            { id: "chart-assistant", title: "Chart Assistant", desc: "A chat that reads the chart you are looking at, marks it up with levels, trend lines, zones and markers, and adds or removes indicators. Its drawings stay in their own groups." },
            { id: "custom-indicators", title: "Custom JavaScript Indicators", desc: "Write your own chart indicators in JavaScript, alongside OpenScript studies." },
            { id: "chart-export", title: "Chart Export and Display Options", desc: "Download or copy a chart image as PNG or SVG, export the displayed data as CSV, choose from 30 timezones, switch regular or extended hours, and use full screen." },
            { id: "openscript-strategies", title: "OpenScript Backtests and Server Strategies", desc: "Run a strategy on the chart to see its plots and historical fills, then deploy it on the server. OpenScript 0.9.0 reads any minute timeframe, and intraday reads are counted from the session open." }
          ]
        },
        {
          id: "orders",
          title: "Orders, Execution and Risk",
          items: [
            { id: "smart-orders", title: "Smart Orders", desc: "Tell OpenAlgo the position you want and it works out the order to get there, with guards that refuse when the position cannot be read." },
            { id: "basket-orders", title: "Basket Orders", desc: "Fire multiple orders across symbols in one request, for hedge pairs, spreads or rebalancing." },
            { id: "sequential-basket", title: "Sequential Basket Orders", desc: "Buy legs go first and sell legs follow, so margin is available and legs are not rejected mid-basket." },
            { id: "split-orders", title: "Intelligent Order Splitting", desc: "Large orders are split into smaller chunks within the exchange freeze quantity." },
            { id: "order-types", title: "All Order Types", desc: "Market, Limit, Stop-Loss and Stop-Loss Market orders across CNC, MIS and NRML products." },
            { id: "gtt", title: "GTT Orders", desc: "Place, modify and cancel Good Till Triggered orders, single or OCO, where your broker supports them, and see them in the GTT order book." },
            { id: "options-orders", title: "Options Orders by Offset", desc: "Place single or multi-leg option orders by strike offset such as ATM, ITM5 or OTM10, up to ITM50 and OTM50, without looking up symbols." },
            { id: "action-center", title: "Action Center (Semi-Auto Approval)", desc: "In Semi-Auto mode every signal waits for your review, so you can approve, change or reject it before it reaches the broker. Orders never skip Semi-Auto: if the order mode cannot be read, the order is refused." },
            { id: "modify-waiting-sl", title: "Modify Waiting Stop-Loss Orders", desc: "Stop-loss orders waiting for their trigger can be modified or cancelled from the Order Book." },
            { id: "lost-reply", title: "Lost-Reply Order Safety", desc: "If a broker reply to a sent order is lost, OpenAlgo reports that the order may have been placed, never that it failed, so you do not send it twice." },
            { id: "freeze-limits", title: "Freeze Quantities and Market Protection", desc: "Exchange freeze limits are kept current, including the NSE index changes of October and November 2026, and can be reviewed on the Freeze Quantities page. Market price protection is applied where brokers require it." },
            { id: "books", title: "Positions, Holdings, Order Book and Trade Book", desc: "Live view of open positions, average price, unrealised P&L, long-term holdings, and every order and trade of the day." },
            { id: "margin", title: "Margin and Charges Calculators", desc: "Check the margin an order needs and the brokerage and statutory charges it will pay before you place it." },
            { id: "close-all", title: "Close Position, Cancel All and Close All", desc: "Square off one position, cancel every working order, or exit everything in one step." },
            { id: "scalping", title: "Scalping Terminal", desc: "A keyboard-driven terminal at /scalping for options, futures and equity: one key fires a market order, with automatic stop-loss, target and trailing, F6 to close all and F7 to cancel all, and risk management that keeps working after you leave the page." },
            { id: "leverage", title: "Leverage Settings for Crypto", desc: "Set leverage for crypto brokers such as Delta Exchange and CoinDCX from the Leverage page." }
          ]
        },
        {
          id: "options",
          title: "Options Analytics Tools",
          items: [
            { id: "strategy-portfolio", title: "Strategy Portfolio", desc: "Save favourite option strategies for live tracking or sandbox trading, and reopen any of them in seconds." },
            { id: "option-greeks", title: "Option Greeks Chart", desc: "See how IV, Delta, Theta, Vega and Gamma moved over time for the at-the-money strike." },
            { id: "oi-tracker", title: "OI Tracker", desc: "Call and put open interest side by side, with PCR and a marker for the current spot." },
            { id: "oi-range", title: "OI Range", desc: "Open interest by strike across a custom range, with at-the-money quick selectors and optional one-minute auto-refresh." },
            { id: "max-pain", title: "Max Pain", desc: "The strike where option writers lose the least at expiry, shown across all strikes." },
            { id: "straddle-chart", title: "Straddle Chart", desc: "The combined price of the at-the-money call and put, with automatic strike roll as spot moves, and spot and synthetic futures overlays." },
            { id: "straddle-pnl", title: "Straddle PnL Simulator", desc: "Simulate how a straddle would have played out intraday with automated adjustments and a full trade log." },
            { id: "vol-surface", title: "Volatility Surface", desc: "A live 3D view of implied volatility across every strike and expiry, showing skew and term structure." },
            { id: "gex", title: "GEX Dashboard", desc: "Gamma exposure by strike, with open interest walls and the top gamma strikes that act as support and resistance." },
            { id: "strike-profile", title: "Strike Profile", desc: "GEX and DEX heatmap by strike and expiry, with per-expiry peaks, the gamma flip and call and put walls." },
            { id: "gamma-density", title: "Gamma Density", desc: "Gamma times open interest density and convexity zones, with intraday and to-expiry views, ATM IV, and one and two sigma expected-move bands." },
            { id: "iv-smile", title: "IV Smile", desc: "Call and put implied volatility curves with the at-the-money marker, so you can read skew instantly." },
            { id: "oi-profile", title: "OI Profile", desc: "Futures candles with a call versus put open interest butterfly and daily OI change." },
            { id: "arbitrage", title: "Arbitrage Scanner", desc: "A realtime futures calendar-spread scanner across NFO and MCX, ranked by executable bid/ask spread, with one-click two-leg orders." },
            { id: "options-accuracy", title: "Accurate Options Pricing", desc: "GEX, MCX options, the option chain, the IV smile, the vol surface and the IV chart price off a checked forward and count open interest once, and MCX options are priced against their own contract month's future." },
            { id: "greeks-api", title: "Greeks and Option Chain API", desc: "Option chain, single and multi-option Greeks, option symbols by offset and synthetic futures are available through the REST API." }
          ]
        },
        {
          id: "investing",
          title: "Portfolio and Investing Tools",
          items: [
            { id: "portfolio-backtester", title: "Portfolio Backtester", desc: "Backtest a weighted portfolio against an index with real delivery costs, rebalancing rules, crisis periods and a full tearsheet." },
            { id: "sip-backtester", title: "SIP Backtester", desc: "Monthly, weekly or quarterly SIP returns with XIRR, rupee-cost averaging, start-date sensitivity and a lumpsum comparison." },
            { id: "portfolio-analyzer", title: "Portfolio Analyzer", desc: "Grade the holdings you own: concentration, co-movement, drawdown resilience and behaviour in past crises." },
            { id: "sector-rotation", title: "Sector Rotation", desc: "See which NSE sectors, stocks and indices are leading, weakening, lagging or improving against a benchmark, with daily or weekly trails." }
          ]
        },
        {
          id: "strategy",
          title: "Strategy Building and Hosting",
          items: [
            { id: "python-editor", title: "Python Editor with Run Controls", desc: "A CodeMirror editor with Python highlighting, start, stop and log links right in the editor, and a built-in Python Strategy Guide." },
            { id: "python-schedule", title: "IST Scheduling and 24x7 Crypto", desc: "Schedule strategies by start and stop time and day of week, run crypto strategies around the clock, and keep state across restarts." },
            { id: "python-isolation", title: "Process Isolation and Resource Limits", desc: "Each hosted strategy runs in its own isolated process with resource limits, so one strategy cannot take down another." },
            { id: "python-env", title: "Encrypted Strategy Variables", desc: "Environment variables for hosted strategies are stored encrypted with Fernet." },
            { id: "strategy-templates", title: "Strategy Templates", desc: "Start from ready-made templates instead of a blank file." },
            { id: "flow-nodes", title: "Flow Nodes and Debugging", desc: "Nodes for market data, indicators, conditions, orders and notifications, condition edges, variable interpolation, and execution highlighting for visual debugging." },
            { id: "flow-share", title: "Flow Schedules and Sharing", desc: "Run workflows on a schedule, trigger them from TradingView or other webhooks, and share them as JSON import and export." },
            { id: "strategy-rms", title: "Strategy Risk Controls", desc: "Per-leg stop-loss, target and trailing stop, a basket lock-profit floor, a daily loss limit, schedules and a kill switch, for batch and signal strategies." },
            { id: "strategy-api", title: "Strategy API and Webhooks", desc: "Start, stop, close all, close a leg, and read status, runs, orders and events through /api/v1/strategy, and drive signal strategies from a tokenized webhook." },
            { id: "strategy-binding", title: "Broker-Bound Strategy Runs", desc: "A live strategy run stays bound to the broker account it started on, so an exit is never sent through another account." },
            { id: "chartink", title: "Chartink Strategies", desc: "Turn a Chartink scanner into a strategy with BUY, SELL, SHORT and COVER actions, intraday auto square-off or positional holding, and bulk symbol setup by CSV." },
            { id: "openscript-deploy", title: "OpenScript Deployments", desc: "Deploy OpenScript strategies on the server, where they run on live bars and check the platform mode before an exit." }
          ]
        },
        {
          id: "sandbox-details",
          title: "Analyzer Mode and Sandbox Details",
          items: [
            { id: "sandbox-capital", title: "Virtual Capital and Margins", desc: "Rs. 1 Crore starting capital, a realistic margin system with leverage, and a separate database so sandbox trades never mix with live ones." },
            { id: "sandbox-charges", title: "Brokerage and Statutory Charges", desc: "Every sandbox fill pays brokerage, STT or CTT, exchange fees, SEBI fees, stamp duty and GST, set per segment on the Charges page with a CSV cost report." },
            { id: "sandbox-calculator", title: "Brokerage Calculator", desc: "See charges, breakeven and net P&L for a trade before you place it, one card per segment." },
            { id: "charges-api", title: "Charges API", desc: "POST /api/v1/charges returns the charges of an order, for strategies and reports." },
            { id: "sandbox-gtt", title: "Sandbox GTT and Square-off", desc: "GTT orders work in the sandbox, with configurable square-off schedules and session boundaries, and weekend P&L snapshots for crypto." },
            { id: "sandbox-pnl", title: "Sandbox My P&L and Logs", desc: "Review sandbox profit and loss after charges, and follow sandbox activity in its own logs." },
            { id: "analyzer-api", title: "Analyzer Mode Through the API", desc: "Check or switch Analyzer mode through /api/v1/analyzer, so external strategies can be tested before going live. On a Semi-Auto account, switch it from the top bar." }
          ]
        },
        {
          id: "ai",
          title: "AI Agent Details",
          items: [
            { id: "agent-data", title: "Answers from Your Own Data", desc: "The agent reads quotes, depth, history, option chains and Greeks through OpenAlgo's own services, never a third-party data feed, and computes indicators with openalgo.ta." },
            { id: "agent-charts", title: "Charts, Cards and Live Views", desc: "It draws candles, option analytics and payoff diagrams, marks up your /trading chart, and builds interactive cards that read real data and tick every second." },
            { id: "agent-approval", title: "Order Approval and Risk Limits", desc: "Every order pauses on an approval card that shows the exact arguments and declines after five minutes, and risk limits apply after you approve. Duplicate orders are checked across chats, and a bot can trade on paper." },
            { id: "agent-bots", title: "Bots with Memory and Skills", desc: "Each bot has its own name, look, instructions, model, tools and limits. It remembers what you ask it to, recalls earlier chats, learns the way you do a task as a skill, and keeps a journal of its days." },
            { id: "agent-engines", title: "Engines and Models", desc: "Use any provider LiteLLM supports, sign in with your ChatGPT plan, run local models through Ollama, or use Claude Code, Codex and Grok Build installed on your server, confined to OpenAlgo's tools and checked by a safety test. A backup model answers while an engine cannot." },
            { id: "agent-routines", title: "Routines and Automations Page", desc: "Schedules to the minute in words or cron, in IST, optionally on trading days only; webhook triggers from TradingView or Chartink; order-event triggers; Code, AI, or Check then AI routines; a daily AI-run limit; and a calendar of next runs with Undo." },
            { id: "agent-watches", title: "Price Watches, Order Watches and Check-backs", desc: "A bot watches a price for you without a model running, watches an order and reports fills, rejections or cancellations, or comes back to a chat at a time it set to check on something." },
            { id: "agent-inbox", title: "Inbox and Reports", desc: "The Inbox holds only what waits on you. Routine results report into the bot's chat and reach Telegram, WhatsApp, Slack or Discord." },
            { id: "agent-chat-apps", title: "Talk to Your Bots from Telegram and WhatsApp", desc: "Chat with your bots from Telegram or WhatsApp, and approve orders from the app. Trading from a chat app stays off until you switch it on." },
            { id: "agent-connectors", title: "Agent Connectors", desc: "NSE's public MCP servers are built in, and you can add up to 20 MCP servers of your own. Each connector has a page with Allow, Ask first or Blocked per tool, OAuth sign-in where needed, and images and videos from a connector show in the chat." },
            { id: "agent-cost", title: "Spend Limits and Cost Ledger", desc: "A ledger records what every answer cost, a monthly limit stops API spend, a quick model handles simple questions, and a watchdog ends a reply that went silent." },
            { id: "agent-chat-ux", title: "Attachments, Exports and Chat History", desc: "Attach images, text, Word, Excel, zip and PDF files, save a chart or card as PNG or PDF, search past chats, archive bots, and let long chats keep earlier turns as a summary." },
            { id: "agent-voice", title: "Voice Conversations", desc: "Ask the agent out loud and see its answer, charts included, on screen." },
            { id: "agent-web", title: "Web Search and Page Reading", desc: "The agent can search the web and read pages, with preferred sources for fundamentals, and engines use their own web tools behind an egress guard." },
            { id: "agent-keys", title: "Encrypted AI Keys", desc: "AI provider keys are encrypted in your own database and never written to a configuration file." }
          ]
        }
      ]
    },
    {
      id: "ecosystem",
      title: "Ecosystem apps, SDKs, connectors and brokers",
      intro: "OpenAlgo connects to the apps, languages and platforms you already use.",
      groups: [
        {
          id: "apps",
          title: "Companion Apps",
          items: [
            { id: "desktop", title: "OpenAlgo Desktop", desc: "A single-user desktop version of OpenAlgo for Windows, macOS and Linux, with no server, Python runtime or .env file to set up, the same API and WebSocket as the web, and in-app updates." },
            { id: "desktop-ngrok", title: "Built-in ngrok Tunnel on Desktop", desc: "OpenAlgo Desktop includes an ngrok tunnel, so TradingView, Chartink and GoCharting alerts can reach it without extra setup." },
            { id: "mobile", title: "OpenAlgo Mobile", desc: "A mobile terminal with charts, custom intervals, bar replay, watchlists, market depth, trading including GTT, the option chain and most Tools pages, signed in with device sign-in. Available on Google Play." },
            { id: "tv", title: "OpenAlgo TV", desc: "A charting-only Android TV app driven by the TV remote, showing your web chart layout, indicators, OpenScript studies, watchlists and option chain." },
            { id: "device-signin", title: "Device Sign-in", desc: "Mobile and TV apps show a short code and QR code. You approve it at /device and choose permissions for market data, account, trading and charts. The device never sees your API key." },
            { id: "connected-devices", title: "Connected Devices", desc: "/devices lists every signed-in device with its permissions and last use, and signs out one device or all of them." },
            { id: "chart-sync", title: "Chart Sync to Devices", desc: "/trading saves its chart setup, including studies, settings, drawings, OpenScript studies and workspaces, to the server, and signed-in devices read it." },
            { id: "device-watchlists", title: "Web Watchlists on Devices", desc: "Signed-in devices can read the watchlists you keep on OpenAlgo web." },
            { id: "fastscalper", title: "FastScalper Desktop", desc: "A fast desktop scalping app for Windows, macOS and Linux that trades through OpenAlgo." },
            { id: "chrome", title: "Chrome Extension", desc: "The OpenAlgo Chrome extension works on every website, with live prices and options." },
            { id: "excel-addin", title: "Excel Add-in", desc: "Trade and pull market data from Microsoft Excel with the downloadable add-in." },
            { id: "download-page", title: "Download Page", desc: "The /download page lists OpenAlgo Desktop, FastScalper, the Chrome extension and the Excel add-in with an explainer for each." }
          ]
        },
        {
          id: "sdks",
          title: "SDKs, Connectors and Platforms",
          items: [
            { id: "python-sdk", title: "Python SDK", desc: "Orders, data, streaming, options, GTT, Telegram, WhatsApp, Slack and Discord alerts, 146 technical indicators, and backtesting and live trading." },
            { id: "sdk-backtest-detail", title: "Backtesting in the Python SDK", desc: "Strategy classes or signals, market, limit, stop and trailing orders, GTT, futures with automatic roll, portfolio rebalancing, Indian charges from 2020, optimization, walk-forward, robustness and overfitting checks, and HTML tearsheets." },
            { id: "sdk-live", title: "Live Trading in the Python SDK", desc: "bt.live and bt.record run strategies live, several strategies can share one account, and every live order is kept in an audit record." },
            { id: "other-sdks", title: "Node.js, Go, Rust, Java, .NET, R and MATLAB SDKs", desc: "Official libraries for each language speak the same OpenAlgo API." },
            { id: "mt5-nt8", title: "MetaTrader 5 and NinjaTrader 8 SDKs", desc: "MQL5 and NinjaScript libraries connect MetaTrader 5 and NinjaTrader 8 to OpenAlgo." },
            { id: "amibroker", title: "AmiBroker Plugin", desc: "Send AFL buy and sell signals straight to your broker through OpenAlgo." },
            { id: "tradingview", title: "TradingView Webhooks", desc: "TradingView alerts and Pine Script strategies place orders through a JSON webhook." },
            { id: "gocharting", title: "GoCharting Integration", desc: "GoCharting alerts and indicators trigger orders through OpenAlgo." },
            { id: "sheets-n8n", title: "Google Sheets and n8n", desc: "Call the REST API from Google Sheets or build workflows in n8n." },
            { id: "cli", title: "OpenAlgo CLI", desc: "An agent-first command-line tool for orders, positions, market data, options, strategies and streaming." },
            { id: "charts-lib", title: "OpenAlgo Charts and OpenScript Libraries", desc: "The open-source charting engine and scripting language behind /trading are available on their own under Apache 2.0." },
            { id: "collections", title: "Postman and Bruno Collections", desc: "Ready-made API collections to try every endpoint." }
          ]
        },
        {
          id: "ai-integrations",
          title: "AI Assistants and Skills",
          items: [
            { id: "local-mcp", title: "Local MCP Server", desc: "Connect Claude Desktop, Cursor, Windsurf and other MCP clients on your own machine, with tools for quotes, history, option chains, Greeks, orders, market snapshots and alerts." },
            { id: "remote-mcp", title: "Remote MCP with OAuth 2.1", desc: "Connect ChatGPT, Claude.ai and the Claude mobile app to your own OpenAlgo over HTTPS. It is opt-in, and new installs require approval and keep order placement off until you allow it. Admin, Remote MCP lists, approves and revokes clients and has a kill switch." },
            { id: "ai-skills", title: "AI Skills for Indicators, Charts and Backtesting", desc: "Ready-made skills let an AI assistant chart any indicator, scan stocks, build custom indicators, write OpenScript, build and host Python strategies, and backtest with real brokerage and taxes." },
            { id: "ai-apps", title: "Works With 40+ AI Apps", desc: "Install OpenAlgo skills into Claude Code, Cursor, Codex, Windsurf, Cline, Copilot, Gemini and more; the installer picks the right spot automatically." }
          ]
        },
        {
          id: "alerts",
          title: "Alerts and Notifications",
          items: [
            { id: "alerts-page", title: "One Alerts Page for Four Channels", desc: "/alerts manages Telegram, WhatsApp, Slack and Discord, with an on/off switch, a per-event grid and a test button for each channel." },
            { id: "telegram", title: "Telegram Bot", desc: "Order, trade and P&L alerts on your phone, commands like /positions or /pnl, intraday and daily charts, an interactive menu, and user management and analytics." },
            { id: "whatsapp", title: "WhatsApp Alerts", desc: "Receive order and strategy alerts on WhatsApp, and the connection stays up across restarts." },
            { id: "slack-discord", title: "Slack and Discord Alerts", desc: "Send alerts to Slack or Discord from the Alerts page, from Flow nodes, from MCP tools, or through /api/v1/slack/notify and /api/v1/discord/notify." },
            { id: "strategy-alerts", title: "Strategy Alerts to Your Phone", desc: "Alerts from TradingView, AmiBroker, Chartink and hosted strategies can be forwarded to Telegram." }
          ]
        },
        {
          id: "brokers",
          title: "Brokers",
          items: [
            { id: "broker-setup", title: "Broker Setup in the App", desc: "Choose your broker and enter its keys on the Select Broker and Broker Configuration pages. Save keys for several brokers, connect one at a time, and keep keys encrypted. A fresh install no longer asks for a broker." },
            { id: "new-brokers", title: "New and Upgraded Brokers", desc: "CoinDCX joined as a crypto broker. Rupeezy, Sahi and Nuvama joined in the last two months, Pocketful was rebuilt on its new API, and INDmoney gained MCX, GTT orders, order updates and a live option chain." },
            { id: "order-updates", title: "Live Order Update Streams", desc: "Order updates stream live from the broker for Tradejini, Groww, Sahi and others, and are available to your apps on the order update WebSocket." },
            { id: "broker-plugins", title: "Plugin Architecture", desc: "Each broker is a drop-in plugin built directly on the broker's REST and WebSocket APIs, with no third-party SDK wrappers." },
            { id: "fyers-plans", title: "Broker API Plans", desc: "Fyers Standard and Prime API plans are respected, with streaming limits and request pacing set by the plan." },
            { id: "crypto-broker", title: "Crypto Derivatives", desc: "Delta Exchange and CoinDCX bring crypto spot and derivatives into the same API, charts and strategies." }
          ]
        }
      ]
    },
    {
      id: "utilities",
      title: "Smaller, utility, reliability and infrastructure features",
      intro: "The smaller features that keep OpenAlgo dependable, secure and easy to run.",
      groups: [
        {
          id: "data",
          title: "Market Data and Symbols",
          items: [
            { id: "streaming", title: "Streaming Quotes", desc: "Live LTP and quote updates across every connected broker." },
            { id: "depth", title: "Market Depth", desc: "Level 5 depth in the app, and depth of 5, 20, 30 or 50 levels on the WebSocket where the broker provides it." },
            { id: "ws-layer", title: "Common WebSocket Layer", desc: "One normalized real-time feed for every broker, distributed over ZeroMQ, built directly on broker WebSockets." },
            { id: "reconnect", title: "Auto-Reconnection", desc: "If a broker feed drops, OpenAlgo reconnects and resubscribes, and WebSocket clients reconnect after broker credential changes." },
            { id: "multiquotes", title: "Multi-Symbol Quotes", desc: "Fetch quotes for many symbols in one request." },
            { id: "history", title: "Historical Data Access", desc: "Historical candles for any symbol and timeframe through the REST API, with weekly and monthly charts loading for every broker." },
            { id: "symbols", title: "Common Symbol Format and Search", desc: "The same symbol name works across every broker, and one search finds any stock, F&O contract or index." },
            { id: "master-contract", title: "Master Contracts", desc: "The full instrument list refreshes daily, with a master contract status page, and a market-hours login no longer triggers a re-download." },
            { id: "instruments-api", title: "Faster Instruments API", desc: "/api/v1/instruments is served from the symbol cache." },
            { id: "calendar", title: "Market Timings and Holidays", desc: "Market timings and holidays through the API and admin pages, including special sessions such as Diwali Muhurat and the 15:45 F&O close from 7 December 2026." },
            { id: "feed-quality", title: "Reliable Broker Feeds", desc: "Live data fixes across fifteen broker feeds, exchange trade times on Zerodha quotes, and correct previous close, open interest and index values." }
          ]
        },
        {
          id: "monitoring",
          title: "Monitoring and Logs",
          items: [
            { id: "pnl-tracker", title: "Real-Time PnL Tracker", desc: "Live P&L curve, drawdown, win rate and per-strategy breakdown." },
            { id: "latency", title: "Latency Monitor", desc: "Order round-trip times, split between order calls and data calls, with a By Endpoint table." },
            { id: "traffic", title: "Traffic Logs", desc: "Every API call is logged, with filters by source, status or endpoint and CSV export." },
            { id: "audit", title: "Audit Trail", desc: "A database-backed log of every order, login and config change." },
            { id: "live-logs", title: "Live, Sandbox and Security Logs", desc: "Separate live views of application, sandbox and security logs." },
            { id: "health", title: "Health Monitor", desc: "Health endpoints and a health page with charts, so monitoring tools know when the server is up." },
            { id: "diagnostics", title: "Diagnostics", desc: "Admin diagnostics show device sign-in events and connection details." },
            { id: "playground", title: "API Playground and WebSocket Testers", desc: "Try API calls in the Playground and test streaming on the WebSocket test pages." }
          ]
        },
        {
          id: "security",
          title: "Security and Privacy",
          items: [
            { id: "two-factor", title: "Two-Factor Authentication", desc: "Protect every login with a time-based code from any TOTP app." },
            { id: "password-reset", title: "Password Reset", desc: "Reset with your authenticator app, or optionally by email through your own SMTP. Reset links work once and then expire." },
            { id: "passwords", title: "Strong Password and Token Storage", desc: "Passwords are hashed with Argon2 and tokens are encrypted with Fernet." },
            { id: "api-keys", title: "API Key Authentication", desc: "Simple API key authentication for every endpoint, easy to rotate and revoke. An expired login can no longer read your API key, and order logs never store it." },
            { id: "browser-security", title: "Browser-Level Security", desc: "CSP headers, CORS rules, CSRF protection, secure sessions and SQL injection prevention." },
            { id: "rate-limit", title: "Rate Limiting and IP Bans", desc: "Per-endpoint rate limits and a security dashboard to ban suspicious IP addresses." },
            { id: "login-security", title: "Secure Broker Login and Sessions", desc: "Broker logins can only be started by OpenAlgo, accounts are checked at login, sign-out reaches every copy of a session, and daily fresh login follows exchange rules." },
            { id: "channel-security", title: "Protected Live Channels and Postbacks", desc: "The live Socket.IO channel needs a signed-in session, Telegram /link checks this instance's API key, and broker postbacks need proof of their sender." },
            { id: "no-secrets-logs", title: "Credentials Kept Out of Logs", desc: "API keys, tokens and secrets are kept out of logs." },
            { id: "compliance", title: "Exchange Compliance", desc: "Auth tokens expire at the daily cut-off, so your account stays compliant automatically." },
            { id: "privacy", title: "No Data Collection", desc: "Zero telemetry and zero tracking. Everything runs on your server and your trading data never leaves it." }
          ]
        },
        {
          id: "infra",
          title: "Installation, Deployment and Infrastructure",
          items: [
            { id: "install", title: "Easy Installation", desc: "One-command installers for Windows, macOS and Linux, and a quick start with uv." },
            { id: "docker", title: "Docker and Multi-Instance Deployment", desc: "Docker images, Docker with SSL, a multi-instance installer, nginx and Caddy setups." },
            { id: "web-server", title: "Web Server Choice", desc: "Choose the gthread or eventlet web server, and switch with switch-worker.sh." },
            { id: "upgrades", title: "Upgrades and Migrations", desc: "upgrade/migrate_all.py runs database migrations, and upgrades keep holidays you edited." },
            { id: "pooling", title: "Connection Pooling", desc: "Broker connections are reused across requests for lower latency." },
            { id: "sqlite", title: "Embedded Databases with Caching", desc: "SQLite databases with caching, and no external database to set up." },
            { id: "standardized", title: "Standardized Requests and Responses", desc: "Every broker uses the same request and response shape." },
            { id: "evals", title: "Evals and Benchmarks", desc: "A platform evals framework with math eval suites, and benchmarks for developers." }
          ]
        },
        {
          id: "ui",
          title: "Interface and Quality of Life",
          items: [
            { id: "themes", title: "Themes", desc: "Light and dark themes with 8 accent colours, and Analyzer mode styling." },
            { id: "indian-formats", title: "Indian Number and Date Formats", desc: "Quantities, prices and money use Indian grouping in lakh and crore, and dates read day first." },
            { id: "responsive", title: "Modern, Responsive Interface", desc: "A React 19 interface with real-time updates, mobile-friendly layouts and accessible loading states." },
            { id: "guides", title: "In-App FAQ and Guides", desc: "An FAQ page and guides such as the Python Strategy Guide inside the app." },
            { id: "token-search", title: "Token Search", desc: "Look up the broker token of any symbol." }
          ]
        },
        {
          id: "community",
          title: "Community and Open Source",
          items: [
            { id: "discord", title: "Discord Community", desc: "Active channels for developers, traders and broker-specific help." },
            { id: "gpt", title: "OpenAlgo GPT", desc: "A dedicated GPT trained on OpenAlgo docs for setup, integration and strategy questions." },
            { id: "meetups", title: "Virtual Meetups", desc: "Regular online sessions on the roadmap, new features and live Q&A." },
            { id: "open-dev", title: "Open Development", desc: "Every line of code, pull request and issue is public on GitHub." },
            { id: "license", title: "Open Source under AGPL 3.0", desc: "The core apps are licensed under AGPL 3.0, while strategies and SDK-based work stay yours. See the Licensing page for details." },
            { id: "single-user", title: "Single-User by Design", desc: "Each install serves one trader with one connected broker account at a time, keeping setup simple." }
          ]
        }
      ]
    }
  ],
  brokerList: {
    title: "The 40 broker plugins",
    items: ["5paisa", "5paisa XTS", "AliceBlue", "Angel One", "Arrow", "CoinDCX", "Compositedge", "Definedge", "Delta Exchange", "Dhan", "Dhan Sandbox", "Firstock", "Flattrade", "Fyers", "Groww", "HDFC Securities", "HDFC Sky", "IBulls", "IIFL", "IIFL Capital", "INDmoney", "JainamXTS", "Kotak Neo", "Motilal Oswal", "mStock", "Nubra", "Nuvama", "Paytm Money", "Pocketful", "RMoney", "Rupeezy", "Sahi", "Samco", "Shoonya", "Tradejini", "TradeSmart", "Upstox", "Wisdom Capital", "Zebu", "Zerodha"]
  },
  apiList: {
    title: "REST API coverage",
    intro: "The /api/v1 REST API covers orders, GTT, books and account, market data, symbols, options analytics, portfolio tools, the market calendar, Analyzer mode, notifications and the strategy module.",
    head: ["Area", "Endpoints"],
    rows: [
      ["Orders", "Place, smart, modify, cancel, cancel all, close position, basket, split, options order, options multi-order, order status"],
      ["GTT", "Place, modify, cancel and GTT order book"],
      ["Books and account", "Order book, trade book, position book, holdings, funds, margin, charges, open position, P&L"],
      ["Market data", "Quotes, multi quotes, depth, history, ticker, intervals, instruments, chart"],
      ["Symbols", "Symbol, search, expiry, option symbol, synthetic future"],
      ["Options analytics", "Option chain, option Greeks, multi-option Greeks"],
      ["Portfolio and tools", "Portfolio backtests and tearsheets, SIP backtests, sector rotation"],
      ["Calendar", "Market holidays and market timings"],
      ["Analyzer", "Analyzer status and toggle, ping"],
      ["Notifications", "Telegram, WhatsApp, Slack and Discord notifications"],
      ["Strategy module", "List, status, start, stop, close all, close leg, runs, orders, events"]
    ]
  },
  closing: {
    title: "Start with OpenAlgo",
    body: "Download OpenAlgo, connect your broker and explore every feature on your own server.",
    download: "Download",
    docs: "Documentation",
    licensing: "Licensing"
  }
}

export default content
