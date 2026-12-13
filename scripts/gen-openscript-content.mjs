// Build-time generator for the "OpenScript Programming" course (/learn/openscript).
// Renders every chapter's markdown + tested .oscript examples into a single JSON
// module (lib/openscriptContentData.json), using the same {{example: ...}} figure
// as the Python for Traders course. A chart capture saved beside an example as
// <name>.png (from an OpenAlgo chart) is copied to public/learn/openscript/charts.
// Every example is compiled and run by scripts/check-openscript-course.mjs.
//
// Mirrors scripts/gen-fundamentals-content.mjs. Runs via "prebuild" and before deploy.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import hljs from "highlight.js";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Optional --locale=xx flag (or LOCALE=xx env var) generates a translated
// content JSON from content/openscript/md-<locale>/ instead of the English
// content/openscript/md/, writing to lib/content-i18n/openscript/<locale>.js
// instead of lib/openscriptContentData.json. English output/behavior is
// unchanged when no locale is passed.
const LOCALE = (process.argv.find((a) => a.startsWith("--locale=")))?.split("=")[1] || process.env.LOCALE || "en";
const MD_DIR = LOCALE === "en"
  ? path.join(ROOT, "content", "openscript", "md")
  : path.join(ROOT, "content", "openscript", `md-${LOCALE}`);
const EX_DIR = path.join(ROOT, "content", "openscript", "examples");
const CHART_OUT = path.join(ROOT, "public", "learn", "openscript", "charts");
const DATA_OUT = LOCALE === "en"
  ? path.join(ROOT, "lib", "openscriptContentData.json")
  : path.join(ROOT, "lib", "content-i18n", "openscript", `${LOCALE}.js`);
import { CHAPTERS as COURSE_CHAPTERS } from "../lib/openscriptCurriculum.js";
const CHAPTERS = COURSE_CHAPTERS.length;

const TAG_CLASS = { STUDY: "py", LOOP: "idx", TYPES: "idx", VAR: "idx", OPS: "idx", HISTORY: "idx", NONE: "idx", IF: "idx", LOOPS: "idx", FN: "idx", STRINGS: "idx",
  SETTINGS: "nse", INPUTS: "nse", DATA: "nfo", HIGHS: "nfo", STREAKS: "nfo", TIME: "mcx", SESSION: "mcx", ACTION: "nfo", MA: "us",
  COLOUR: "py", PLOTS: "py", FILL: "py", BARS: "py", BACKGROUND: "py", MARKERS: "py", CANDLES: "py",
  LABELS: "afl", LINES: "afl", BOXES: "afl", TABLES: "afl", MTF: "nfo", ARRAYS: "mcx", ALERTS: "live", DEBUG: "live",
  EXAMPLE: "us", FIXED: "live", PITFALLS: "live" };

// OpenScript highlighting for highlight.js: the language's reserved words, its
// library namespaces and calls, numbers, strings, hex colours and // comments.
hljs.registerLanguage("openscript", () => ({
  name: "OpenScript",
  keywords: {
    keyword: "version study strategy if else for to step in while break continue switch case default fn return var live and or not limits",
    literal: "true false none",
    type: "number string bool color series array label line box polyline table",
    built_in: "open high low close volume oi hl2 hlc3 ohlc4 hlcc4 time bar chart session date str math req draw pos order " +
      "aqua black blue brown fuchsia gray green lime maroon navy olive orange pink purple red silver teal white yellow",
  },
  contains: [
    hljs.COMMENT("//", "$"),
    { className: "string", variants: [{ begin: '"', end: '"' }, { begin: "'", end: "'" }] },
    { className: "number", begin: /#[0-9a-fA-F]{6,8}\b/ },
    { className: "number", begin: /\b\d[\d_]*(\.\d+)?([eE][-+]?\d+)?\b/ },
    { className: "title.function", begin: /\b[A-Za-z_][A-Za-z0-9_]*(?=\()/ },
  ],
}));

const marked = new Marked(
  markedHighlight({
    langPrefix: "hljs language-",
    highlight(code, lang) {
      const language = hljs.getLanguage(lang) ? lang : "plaintext";
      return hljs.highlight(code, { language }).value;
    },
  }),
);
marked.setOptions({ gfm: true, breaks: false });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Marked escapes special chars in heading HTML (" -> &quot;, ' -> &#39;, & -> &amp;).
// The table of contents is rendered as plain React text, so decode them back or
// the sidebar shows literal "&quot;" / "&#39;".
const decodeEntities = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const slugify = (s) =>
  s.replace(/<[^>]+>/g, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function tagsHtml(tags) {
  return tags
    .filter(Boolean)
    .map((t) => `<span class="ex-tag tag-${TAG_CLASS[t] || "py"}">${esc(t)}</span>`)
    .join("");
}

function renderExample(idx, spec) {
  const bits = spec.split("|").map((b) => b.trim());
  const relpath = bits[0];
  const title = bits[1] || path.basename(relpath, ".oscript");
  const tags = bits[2] ? bits[2].split(",").map((t) => t.trim()) : [];
  const pyPath = path.join(EX_DIR, relpath);
  if (!fs.existsSync(pyPath)) {
    return `<div class="callout warn"><span class="callout-tag">TODO</span><div><p>Example <code>${esc(relpath)}</code> not built yet.</p></div></div>`;
  }
  const code = fs.readFileSync(pyPath, "utf8").replace(/\s+$/, "");
  const highlighted = hljs.highlight(code, { language: "openscript" }).value;
  let html = `<figure class="ex" id="ex-${idx}">
<figcaption class="ex-head"><span class="ex-badge">EX ${idx}</span><span class="ex-title">${esc(title)}</span>${tagsHtml(tags)}<span class="ex-file">${esc(relpath)}</span></figcaption>
<div class="ex-code"><button class="ex-copy" type="button" aria-label="Copy code">Copy</button><pre><code class="hljs language-openscript">${highlighted}</code></pre></div>`;
  const outPath = pyPath.replace(/\.oscript$/, ".out");
  if (fs.existsSync(outPath)) {
    const out = fs.readFileSync(outPath, "utf8").replace(/\s+$/, "");
    if (out.trim()) {
      html += `<div class="ex-out"><div class="ex-out-label">Live output</div><pre>${esc(out)}</pre></div>`;
    }
  }
  const pngPath = pyPath.replace(/\.oscript$/, ".png");
  if (fs.existsSync(pngPath)) {
    fs.mkdirSync(CHART_OUT, { recursive: true });
    const name = `${relpath.replace(/[\\/]/g, "_").replace(/\.oscript$/, "")}.png`;
    fs.copyFileSync(pngPath, path.join(CHART_OUT, name));
    html += `<div class="ex-chart"><a href="/learn/openscript/charts/${name}" target="_blank" rel="noopener" title="Open the full-size chart"><img src="/learn/openscript/charts/${name}" alt="${esc(title)} chart" width="1818" height="958" loading="lazy"/></a></div>`;
  }
  html += "</figure>";
  return html;
}

function renderCallout(type, innerMd) {
  const labels = { tip: "Tip", warn: "Heads up", info: "Note", key: "Key idea", fact: "Did you know?" };
  const cls = labels[type] ? type : "info";
  marked.parse("");
  const body = marked.parse(innerMd.trim());
  return `<div class="callout ${cls}"><span class="callout-tag">${labels[cls] || "Note"}</span><div>${body}</div></div>`;
}

function renderBody(text) {
  const lines = text.split("\n");
  const segs = [];
  let buf = [];
  let exCount = 0;
  const flush = () => {
    if (buf.length) {
      segs.push(marked.parse(buf.join("\n")));
      buf = [];
    }
  };
  for (let i = 0; i < lines.length; i++) {
    const stripped = lines[i].trim();
    if (stripped.startsWith(":::") && stripped.length > 3) {
      flush();
      const type = stripped.slice(3).trim();
      const inner = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") {
        inner.push(lines[i]);
        i++;
      }
      segs.push(renderCallout(type, inner.join("\n")));
      continue;
    }
    const m = stripped.match(/^\{\{example:\s*(.+?)\}\}$/);
    if (m) {
      flush();
      exCount++;
      segs.push(renderExample(exCount, m[1]));
      continue;
    }
    buf.push(lines[i]);
  }
  flush();
  return { html: segs.join("\n"), exCount };
}

function addIdsAndToc(html) {
  const toc = [];
  let headingIndex = 0;
  const withIds = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_full, lvl, inner) => {
    const txt = decodeEntities(inner.replace(/<[^>]+>/g, "").trim());
    // slugify() strips non-ASCII, so non-Latin-script headings (Hindi, Tamil,
    // Arabic, etc.) would otherwise collide on the same empty id="". Fall back
    // to a positional id, unique per chapter, for those scripts.
    const id = slugify(txt) || `heading-${++headingIndex}`;
    toc.push({ level: Number(lvl), text: txt, id });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  return { html: withIds, toc };
}

const data = {};
let built = 0;
for (let n = 1; n <= CHAPTERS; n++) {
  const file = path.join(MD_DIR, `ch${String(n).padStart(2, "0")}.md`);
  if (!fs.existsSync(file)) {
    data[n] = { html: "", toc: [], exCount: 0, hasContent: false };
    continue;
  }
  const raw = fs.readFileSync(file, "utf8");
  const { html, exCount } = renderBody(raw);
  const withToc = addIdsAndToc(html);
  data[n] = { html: withToc.html, toc: withToc.toc, exCount, hasContent: true };
  built++;
}

fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
const outContent = LOCALE === "en"
  ? JSON.stringify(data)
  : `export default ${JSON.stringify(data)}\n`;
fs.writeFileSync(DATA_OUT, outContent);

// Keep machine-translated chapters in step with the English source for the
// parts that must never be translated: each example's code block, live output
// and chart image. Translated files are snapshots taken when they were made,
// so without this a PNG added later (or a changed script) would only show on
// the English page. The translated figcaption (example title) is kept, and the
// chart alt text reuses that translated title.
if (LOCALE === "en") {
  const I18N_DIR = path.join(ROOT, "lib", "content-i18n", "openscript");
  const FIG = /<figure class="ex" id="(ex-\d+)">([\s\S]*?)<\/figure>/g;
  const BODY_START = '<div class="ex-code">';
  const englishFigs = {};
  for (const [n, ch] of Object.entries(data)) {
    englishFigs[n] = {};
    for (const m of (ch.html || "").matchAll(FIG)) englishFigs[n][m[1]] = m[2];
  }
  const files = fs.existsSync(I18N_DIR) ? fs.readdirSync(I18N_DIR).filter((f) => f.endsWith(".js")) : [];
  let synced = 0;
  for (const f of files) {
    const fp = path.join(I18N_DIR, f);
    const src = fs.readFileSync(fp, "utf8");
    const json = src.replace(/^export default\s*/, "").replace(/;?\s*$/, "");
    let doc;
    try { doc = JSON.parse(json); } catch { console.warn("skip " + f + ": not JSON-shaped"); continue; }
    let changed = false;
    for (const [n, ch] of Object.entries(doc)) {
      if (!ch || !ch.html || !englishFigs[n]) continue;
      const next = ch.html.replace(FIG, (whole, id, inner) => {
        const en = englishFigs[n][id];
        if (!en) return whole;
        const li = inner.indexOf(BODY_START);
        const ei = en.indexOf(BODY_START);
        if (li < 0 || ei < 0) return whole;
        const titleMatch = inner.match(/<span class="ex-title">([\s\S]*?)<\/span>/);
        let body = en.slice(ei);
        if (titleMatch) body = body.replace(/(<div class="ex-chart">(?:<a [^>]*>)?<img [^>]*alt=")[^"]*(")/, "$1" + titleMatch[1].replace(/"/g, "&quot;") + "$2");
        return '<figure class="ex" id="' + id + '">' + inner.slice(0, li) + body + "</figure>";
      });
      if (next !== ch.html) { ch.html = next; changed = true; }
    }
    if (changed) { fs.writeFileSync(fp, "export default " + JSON.stringify(doc) + "\n"); synced++; }
  }
  console.log("Synced example code, output and charts into " + synced + "/" + files.length + " translated files");
}

const kb = Math.round(fs.statSync(DATA_OUT).size / 1024);
const outLabel = path.relative(ROOT, DATA_OUT).replace(/\\/g, "/");
console.log(`Generated ${outLabel} (${kb} KB, ${built}/${CHAPTERS} chapters with content)${LOCALE !== "en" ? ` [${LOCALE}]` : ""}`);
