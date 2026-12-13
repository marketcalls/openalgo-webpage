// Single source of truth for the "OpenScript Programming" course at /learn/openscript.
// Slugs form the /learn/openscript/<slug> URLs - keep them stable. Chapter numbers are
// assigned by position. Every openscript code block in content/openscript/md is compiled
// and run on NIFTY 50 daily bars by scripts/check-openscript-course.mjs.

export const SERIES_TITLE = "OpenScript Programming";
export const SERIES_SUB = "Learn to write OpenScript studies from the first line: the language, inputs, price and time data, colours, plots, drawings, tables, multi-timeframe reads, arrays and alerts, in short lessons with runnable code.";

export const PARTS = [
  {
    id: "A",
    name: "Fundamentals & Operators",
    desc: "How a script runs once per bar, and the building blocks every script is made of.",
    chapters: [
      { n: 1, slug: "how-openscript-runs", title: "Your First Script and the Bar Loop",
        summary: "A script is a file the engine runs once per bar, oldest first. Write and read your first study in five lines.",
        learn: ["The version line and the declaration","The once-per-bar execution model","Plotting your first line","Where scripts run in OpenAlgo"], tags: ["Basics"] },
      { n: 2, slug: "variables-and-types", title: "Variables, Types and var",
        summary: "Names, the value types, and var: the keyword that keeps a value from one bar to the next.",
        learn: ["Assignment and reassignment","number, bool, string and color","Series versus fixed values","Persisting values with var"], tags: ["Basics"] },
      { n: 3, slug: "operators", title: "Operators: Arithmetic, Comparison, Logic and ?:",
        summary: "Every operator OpenScript has, its precedence, and the three-valued logic that keeps absent values safe.",
        learn: ["Arithmetic and string joining","Comparison and equality","and, or, not","The conditional operator ? :"], tags: ["Basics"] },
      { n: 4, slug: "history-operator", title: "The History Operator and Series",
        summary: "Read any value as it stood n bars ago with [n], and learn what the first bars return when there is no past.",
        learn: ["close[1] and src[n]","History of your own names","history() as the explicit form","What the first bars return"], tags: ["Basics"] },
      { n: 5, slug: "absent-values", title: "Absent Values: none, isNone and orElse",
        summary: "none is not zero. Where absent values come from, how they propagate, and how to fill or carry them safely.",
        learn: ["Where none comes from","How absence propagates","isNone() and orElse()","Carrying the last valid value"], tags: ["Basics"] },
      { n: 6, slug: "control-flow", title: "If, Switch and Loops",
        summary: "if/else, switch, for and while: control flow that runs inside a single bar.",
        learn: ["Branching with if, else if and else","Value and condition switch","for ranges and for-in","while, break and continue"], tags: ["Basics"] },
      { n: 7, slug: "user-functions", title: "Writing Your Own Functions",
        summary: "fn declares a function in one line or as a block, with defaults and its own per-call state.",
        learn: ["One-line and block functions","Parameters and defaults","Returning several values","State inside a function"], tags: ["Basics"] },
      { n: 8, slug: "strings", title: "Strings and Text Formatting",
        summary: "Build readable text for labels, tables and alerts with text(), joining and the str namespace.",
        learn: ["text() with decimals","Joining strings with +","contains, startsWith, endsWith","Case, padding and repeat"], tags: ["Basics"] },
    ],
  },
  {
    id: "B",
    name: "Study Settings & Inputs",
    desc: "The declaration options and the settings dialog a trader sees.",
    chapters: [
      { n: 9, slug: "study-settings", title: "Study Settings: overlay, precision, format and range",
        summary: "Everything study() controls: where a study draws, how its numbers read, and a fixed scale.",
        learn: ["overlay on price or its own pane","precision and format","A fixed range for oscillators","Short titles"], tags: ["Settings"] },
      { n: 10, slug: "number-and-switch-inputs", title: "Number and Switch Inputs",
        summary: "Turn hard-coded numbers into settings with input(): min, max, step and true/false switches.",
        learn: ["Whole and fractional numbers","min, max and step","On/off switches","Inputs in declaration options"], tags: ["Inputs"] },
      { n: 11, slug: "menu-colour-source-inputs", title: "Menus, Colours, Sources, Timeframes, Groups and Tooltips",
        summary: "Every other kind of input, and how to organise a settings dialog with groups, inline rows and tooltips.",
        learn: ["Menus with options","Colour inputs","Price source inputs","Timeframe and time inputs","group, inline and tooltip"], tags: ["Inputs"] },
    ],
  },
  {
    id: "C",
    name: "Bar, Price, Time & Session Data",
    desc: "Reading prices, bar state, calendar time and NSE sessions.",
    chapters: [
      { n: 12, slug: "price-and-bar-data", title: "Price, Volume and Bar State",
        summary: "OHLCV, the derived prices hl2, hlc3, ohlc4 and hlcc4, and the bar namespace.",
        learn: ["open, high, low, close, volume","Derived prices","Bar position: bar.index, bar.isFirst and bar.isLast","Confirmed versus forming bars"], tags: ["Data"] },
      { n: 13, slug: "highs-lows-and-streaks", title: "Highs, Lows, Streaks and Since-Conditions",
        summary: "Recent and all-time highs and lows, streak counters, barsSince and valueWhen.",
        learn: ["highest() and lowest(), and the [1] trap","All-time high and low with var","Counting streaks","barsSince() and valueWhen()"], tags: ["Data"] },
      { n: 14, slug: "time-and-calendar", title: "Time and the Calendar",
        summary: "Bar time in milliseconds, the date namespace, and detecting new weeks, months and years.",
        learn: ["time and chart.timezone","date.dayOfWeek, month, year","New week and new month bars","Highlighting a date range"], tags: ["Time"] },
      { n: 15, slug: "sessions-and-nse-timings", title: "Sessions and NSE Market Timings",
        summary: "Session windows with session.isIn, the first bar of a session, and the current NSE timings.",
        learn: ["NSE cash and F&O timings","session.isIn window strings","The first bar of a session with session.isFirstBar","Intraday versus daily charts"], tags: ["Time"] },
      { n: 16, slug: "volume-and-price-action", title: "Volume and Price Action Conditions",
        summary: "Express candle shapes, gaps and volume spikes as conditions you can colour, count and mark.",
        learn: ["Up, down and inside bars","Gaps up and down","Volume spikes with relativeVolume","Body and wick ratios"], tags: ["Data"] },
      { n: 17, slug: "moving-averages", title: "Moving Averages in Code",
        summary: "sma, ema, wma, rma, hma, vwma and ma(): pick an average with a menu, and know each warmup.",
        learn: ["The averages and their warmups","How ema and rma differ","ma() with a menu","Ribbons from several lengths"], tags: ["Indicators"] },
    ],
  },
  {
    id: "D",
    name: "Visual Output",
    desc: "Colours, plot styles, fills, bar colouring, backgrounds and markers.",
    chapters: [
      { n: 18, slug: "colours", title: "Colours: Named, Hex, rgb, fade and Gradients",
        summary: "The nineteen names, hex with alpha, rgb, fade, withAlpha and mix for gradient colours.",
        learn: ["Named and hex colours","rgb() and rgba()","fade() and withAlpha()","Gradients with mix()"], tags: ["Visuals"] },
      { n: 19, slug: "plot-styles", title: "Plot Styles, Width, Offset and Levels",
        summary: "The six plot styles, readable line widths, offsets and fixed reference levels.",
        learn: ["line, step, area, histogram, column","width and offset","Conditional plot colour","level() reference lines"], tags: ["Visuals"] },
      { n: 20, slug: "fills-and-bands", title: "Fills Between Plots",
        summary: "Shade bands with fill(): plot handles, opacity, and colours that flip with the lines.",
        learn: ["Plot handles","Opacity","colorUp and colorDown","Hiding a fill with none"], tags: ["Visuals"] },
      { n: 21, slug: "bar-colours-and-backgrounds", title: "Bar Colouring and Background Shading",
        summary: "Recolour candles with barColor and shade columns with background: conditions, gradients and heat maps.",
        learn: ["barColor() per bar","Gradient bar colour","Conditional backgrounds","Heat-map backgrounds"], tags: ["Visuals"] },
      { n: 22, slug: "markers-and-candles", title: "Markers and Custom Candles",
        summary: "signal() markers with ten shapes, and plotCandles for candles you compute yourself.",
        learn: ["signal() shapes and sides","Marker text","Custom candles with plotCandles()","Colouring custom candles"], tags: ["Visuals"] },
    ],
  },
  {
    id: "E",
    name: "Drawings & Tables",
    desc: "Labels, trend lines, boxes, polylines and live dashboards.",
    chapters: [
      { n: 23, slug: "labels", title: "Labels",
        summary: "draw.label at a time and price, updating it in place, and keeping a capped list of labels.",
        learn: ["draw.label coordinates","One label moved with setAt","Capped label lists","Tooltips and alignment"], tags: ["Drawings"] },
      { n: 24, slug: "trend-lines", title: "Trend Lines and Polylines",
        summary: "draw.line between two points, extending it, moving its ends, and drawing paths with draw.polyline.",
        learn: ["draw.line anchors","Extending a line","setFrom and setTo","draw.polyline paths"], tags: ["Drawings"] },
      { n: 25, slug: "boxes", title: "Boxes and Zones",
        summary: "draw.box for ranges and zones, with fills, captions and borders you update as price moves.",
        learn: ["draw.box anchors and fill","Growing a box","Box captions","Range boxes"], tags: ["Drawings"] },
      { n: 26, slug: "tables-and-dashboards", title: "Tables and Live Dashboards",
        summary: "table() and cell(): multi-cell metric panels pinned to a chart corner.",
        learn: ["Declaring a grid","Writing cells on the last bar","Coloured cells","A multi-metric dashboard"], tags: ["Tables"] },
    ],
  },
  {
    id: "F",
    name: "Multi-Timeframe, Arrays & Alerts",
    desc: "Reading other timeframes, working with arrays, and raising alerts.",
    chapters: [
      { n: 27, slug: "higher-timeframes", title: "Multi-Timeframe Reads with req.timeframe",
        summary: "Read weekly and monthly values on a daily chart, put the calculation inside the read, and avoid lookahead.",
        learn: ["req.timeframe basics","The calculation goes inside","confirmed versus developing","Timeframe inputs"], tags: ["Timeframes"] },
      { n: 28, slug: "arrays", title: "Arrays and Rolling Calculations",
        summary: "Array literals, push, shift, element and the array statistics for rolling windows you control.",
        learn: ["Literals and indexing","push, shift and size","avg, stdev, max, min on arrays","A rolling window with var"], tags: ["Arrays"] },
      { n: 29, slug: "alerts-and-logging", title: "Alerts and Logging",
        summary: "alert() with a stable id and title, one alert per event, and print() for debugging.",
        learn: ["alert() arguments","Stable ids","Firing once per event","print() to the log"], tags: ["Alerts"] },
    ],
  },
  {
    id: "G",
    name: "Practical Indicators & Common Errors",
    desc: "Complete example indicators, the errors you will meet, and the pitfalls that compile.",
    chapters: [
      { n: 30, slug: "example-gap-tracker", title: "Example: Opening Gap Tracker",
        summary: "A complete study that finds opening gaps, boxes them, tracks whether they filled and reports a fill rate.",
        learn: ["Detecting gaps","Boxes that stop when filled","Counting the fill rate","A summary table"], tags: ["Example"] },
      { n: 31, slug: "example-trend-dashboard", title: "Example: Trend Regime Dashboard",
        summary: "Combine averages, a gradient ribbon and a dashboard that grades trend, momentum and volatility.",
        learn: ["A regime score","Gradient ribbon fill","Bar colouring by regime","A graded dashboard"], tags: ["Example"] },
      { n: 32, slug: "example-weekly-levels", title: "Example: Previous Week and Month Levels",
        summary: "Draw the previous week's and month's high, low and close on a daily chart, with labels at the edge.",
        learn: ["Weekly and monthly reads","Step plots for levels","Edge labels","Distance in percent"], tags: ["Example"] },
      { n: 33, slug: "common-errors", title: "Common Compiler Errors and Fixes",
        summary: "The OS codes beginners meet most, OS2020 included, each with the wrong line and the fix.",
        learn: ["Reading a diagnostic","Name and type errors","Top-level-only calls","Planned names: OS2020"], tags: ["Errors"] },
      { n: 34, slug: "pitfalls-and-repainting", title: "Pitfalls That Compile: Warmup, Absence and Repainting",
        summary: "Mistakes the compiler cannot catch: warmup filled with numbers, the highest() trap, stateful calls in branches and repainting.",
        learn: ["Warmup done wrong","Stateful calls in branches","Lookahead and repainting","A pre-publish checklist"], tags: ["Errors"] },
    ],
  },
];

export const CHAPTERS = PARTS.flatMap((p) =>
  p.chapters.map((c) => ({ ...c, part: p.id, partName: p.name }))
).sort((a, b) => a.n - b.n);

export function chapterBySlug(slug) {
  return CHAPTERS.find((c) => c.slug === slug) || null;
}

export const TAG_CLASS = {
  Basics: "idx", Settings: "nse", Inputs: "nse", Data: "nfo", Time: "mcx", Indicators: "us",
  Visuals: "py", Drawings: "afl", Tables: "afl", Timeframes: "nfo", Arrays: "mcx", Alerts: "live",
  Example: "us", Errors: "live",
};
