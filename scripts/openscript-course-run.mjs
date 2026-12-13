#!/usr/bin/env node
// Runs one /learn/openscript example in process with the openalgo-script engine,
// for the shapes the skill's run.mjs cannot run: strategies (a backtest through
// backtest()), reads of another instrument (req.symbol, served from local bar
// files), and studies that need volume or open interest (stock bars).
// Prints the same "plot ...: absent on every bar" lines run.mjs prints.
// Usage: node scripts/openscript-course-run.mjs <file.oscript> --bars <index.json> --volume-bars <stock.json>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (k, d) => { const i = process.argv.indexOf(k); return i === -1 ? d : process.argv[i + 1]; };
const file = process.argv[2];
const engine = await import(pathToFileURL(path.join(ROOT, "node_modules", "openalgo-script", "dist", "core", "index.js")).href);

const loadBars = (p) => {
  const raw = JSON.parse(fs.readFileSync(p, "utf8"));
  const rows = Array.isArray(raw) ? raw : (raw.data ?? []);
  return rows.map((b) => ({
    time: b.timestamp !== undefined ? b.timestamp * 1000 : b.time < 1e12 ? b.time * 1000 : b.time,
    open: b.open, high: b.high, low: b.low, close: b.close,
    volume: b.volume ?? null, oi: b.oi ?? null,
  }));
};
const src = fs.readFileSync(file, "utf8");
const isStrategy = /^strategy\(/m.test(src);
const needsVolume = /\b(volume|vwap|vwapAnchor|obv|relativeVolume|vwma|oi)\b/.test(src);
const indexBars = loadBars(arg("--bars"));
const stockBars = loadBars(arg("--volume-bars"));
// Volume, OI and strategy examples run on a stock (real volume, tick 0.05, lot 1);
// the rest on the index bars. Another instrument is served from the same files:
// NSE_INDEX symbols get the index bars, every other symbol gets the stock bars.
const readsBenchmark = /req\.symbol\(benchName/.test(src);
const onStock = needsVolume || isStrategy || readsBenchmark;
const bars = onStock ? stockBars : indexBars;
const instrument = onStock
  ? { symbol: "RELIANCE", exchange: "NSE", interval: "1D", timezone: "Asia/Kolkata", tickSize: 0.05, lotSize: 1, pointValue: 1, currency: "INR", instrumentType: "equity", hasVolume: true, hasOpenInterest: true }
  : { symbol: "NIFTY", exchange: "NSE_INDEX", interval: "1D", timezone: "Asia/Kolkata", tickSize: 0.05, lotSize: 1, pointValue: 1, currency: "INR", instrumentType: "index", hasVolume: false, hasOpenInterest: false };
const requestBars = (q) => {
  if (q.symbol === instrument.symbol && (q.exchange ?? instrument.exchange) === instrument.exchange) return undefined;
  return { bars: (q.exchange === "NSE_INDEX" ? indexBars : stockBars).map((b) => ({ ...b })) };
};

const source = engine.normaliseSource(src);
const handle = engine.sourceFile(path.basename(file), source);
const bag = new engine.DiagnosticBag();
const emitted = engine.emit(handle, engine.check(handle, engine.parseTokens(handle, engine.lex(handle, bag), bag), bag), bag, {});
const errors = bag.ordered().filter((d) => d.severity === "error");
if (errors.length) { for (const d of errors) console.log(d.code + "  " + d.message); process.exit(1); }
const plots = emitted.program.outputs.plots;
const markers = emitted.program.outputs.markers;
console.log(bars.length + " bars, " + (onStock ? "stock" : "index") + " bars, " + (isStrategy ? "backtest" : "study run"));

if (isStrategy) {
  const { symbol, exchange, currency, tickSize, lotSize, pointValue } = instrument;
  const settings = engine.settingsFor({ symbol, exchange, currency, tickSize, lotSize, pointValue, digits: 2 });
  const { interval, timezone, instrumentType, hasVolume, hasOpenInterest } = instrument;
  const res = engine.backtest(emitted.program, bars, settings, { rows: true, instrument: { interval, timezone, instrumentType, hasVolume, hasOpenInterest }, requestBars });
  if (!res.ok) { console.log("Stopped: " + res.diagnostic.code + "  " + res.diagnostic.message); process.exit(1); }
  const rep = res.record.report;
  const s = rep.summary;
  const fills = (res.record.fills ?? rep.fills ?? []).length;
  console.log("trades " + s.tradeCount + ", open at end " + ((rep.trades || []).length - s.tradeCount) + ", net " + Number(s.netProfit).toFixed(2) + ", charges " + Number(s.charges).toFixed(2) + ", max drawdown " + Number(s.maxDrawdown).toFixed(2));
  if ((rep.trades || []).length === 0) { console.log("Stopped: no trades in the backtest"); process.exit(1); }
  const rows = res.rows || [];
  for (const p of plots) {
    const any = rows.some((row) => typeof row?.[p.channel] === "number");
    console.log("plot   \"" + p.title + "\": " + (any ? "present" : "absent on every bar"));
  }
  if (res.record.diagnostic) { console.log("Stopped: " + res.record.diagnostic.code); process.exit(1); }
  process.exit(0);
}

const loaded = engine.loadText(engine.canonicalise(emitted.program), { host: { instrument, requestBars } });
if (!loaded.ok) { console.log("Refused at load: " + loaded.diagnostic.code + "  " + loaded.diagnostic.message); process.exit(1); }
const result = loaded.engine.run(bars, bars.map(() => ({ isConfirmed: true })));
for (const p of plots) {
  const col = loaded.engine.column(p.channel);
  const first = col.findIndex((v) => typeof v === "number");
  console.log("plot   \"" + p.title + "\": " + (first === -1 ? "absent on every bar" : "first value at bar " + first + ", last " + col.at(-1)));
}
for (const m of markers) {
  const col = loaded.engine.column(m.channel);
  console.log("marker " + m.position + ": " + col.filter((v) => typeof v === "string").length + " time(s)");
}
if (result.diagnostic) { console.log("Stopped: " + result.diagnostic.code + "  " + result.diagnostic.message); process.exit(1); }
