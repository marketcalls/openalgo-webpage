#!/usr/bin/env node
// Compiles content/agentic-ai-trading-desk/md/01-*.md .. 22-*.md (or chNN.md)
// into lib/agenticAiTradingDeskContentData.json for runtime consumption.
//
// Run:
//   node scripts/gen-agentic-ai-trading-desk-content.mjs
//   node scripts/gen-agentic-ai-trading-desk-content.mjs --locale hi
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js";
import { CHAPTERS } from "../lib/agenticAiTradingDeskCurriculum.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const localeIdx = process.argv.indexOf("--locale");
const LOCALE = localeIdx !== -1 && process.argv[localeIdx + 1] ? process.argv[localeIdx + 1] : "en";

const MD_DIR = LOCALE === "en"
  ? path.join(ROOT, "content", "agentic-ai-trading-desk", "md")
  : path.join(ROOT, "content", "agentic-ai-trading-desk", `md-${LOCALE}`);
const IMG_DIR = path.join(ROOT, "public", "learn", "agentic-ai-trading-desk");
const DATA_OUT = LOCALE === "en"
  ? path.join(ROOT, "lib", "agenticAiTradingDeskContentData.json")
  : path.join(ROOT, "lib", "content-i18n", "agentic-ai-trading-desk", `${LOCALE}.js`);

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
const decodeEntities = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const slugify = (s) =>
  s.replace(/<[^>]+>/g, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const KIND_LABEL = {
  diagram: "Diagram", flow: "Flow chart", chart: "Chart", data: "Data viz",
  photo: "Image", table: "Table", infographic: "Study Card", card: "Study Card",
};

let brokenImages = [];

function renderImage(spec, chapterNum) {
  const bits = spec.split("|").map((b) => b.trim());
  const file = bits[0];
  const caption = bits[1] || "";
  const kind = (bits[2] || "infographic").toLowerCase();
  const label = KIND_LABEL[kind] || "Image";
  const src = `/learn/agentic-ai-trading-desk/${file}`;
  const exists = file && fs.existsSync(path.join(IMG_DIR, file));
  const cap = caption
    ? `<figcaption class="shot-cap"><span class="shot-kind">${esc(label)}</span>${esc(caption)}</figcaption>`
    : "";
  if (exists) {
    return `<figure class="lesson-shot">
<img src="${src}" alt="${esc(caption || file)}" loading="lazy" decoding="async" />
${cap}
</figure>`;
  }
  brokenImages.push({ chapter: chapterNum, file });
  return `<figure class="lesson-shot shot-missing">
<div class="shot-ph"><span class="shot-kind">${esc(label)}</span><code>${esc(file || "(no filename)")}</code></div>
${cap}
</figure>`;
}

const CALLOUT_LABELS = { tip: "Tip", note: "Note", warning: "Warning", quote: "Key principle", example: "Walkthrough" };

function renderBody(raw, chapterNum) {
  const clean = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
  const tokens = [];
  const hold = (html) => {
    const k = `@@TOK${tokens.length}@@`;
    tokens.push(html);
    return k;
  };
  let imgCount = 0;

  let text = clean.replace(/^\{\{image:\s*([^}]+?)\s*\}\}\s*$/gm, (_m, spec) => {
    imgCount++;
    return `\n\n${hold(renderImage(spec, chapterNum))}\n\n`;
  });

  text = text.replace(
    /^:::(tip|note|warning|quote|example)(?:\s+([^\r\n]+))?\r?\n([\s\S]*?)^:::\s*$/gm,
    (_m, kind, title, body) => {
      const label = (title && title.trim()) || CALLOUT_LABELS[kind] || kind;
      const inner = marked.parse(body.trim());
      return `\n\n${hold(`<aside class="callout callout-${kind}"><div class="callout-title">${esc(label)}</div>${inner}</aside>`)}\n\n`;
    },
  );

  let html = marked.parse(text);
  html = html.replace(/<p>\s*(@@TOK\d+@@)\s*<\/p>/g, "$1");
  html = html.replace(/@@TOK(\d+)@@/g, (_m, i) => tokens[Number(i)]);
  return { html, imgCount };
}

function addCopyButtons(html) {
  return html.replace(
    /<pre><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g,
    (_full, attrs, code) =>
      `<div class="code-wrap"><button class="ex-copy" type="button" aria-label="Copy code">Copy</button><pre><code${attrs}>${code}</code></pre></div>`,
  );
}

function addIdsAndToc(html) {
  const toc = [];
  let headingIndex = 0;
  const withIds = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_full, lvl, inner) => {
    const txt = decodeEntities(inner.replace(/<[^>]+>/g, "").trim());
    const id = slugify(txt) || `heading-${++headingIndex}`;
    toc.push({ level: Number(lvl), text: txt, id });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  return { html: withIds, toc };
}

function findChapterFile(ch) {
  const nn = String(ch.n).padStart(2, "0");
  const candidates = [
    path.join(MD_DIR, `${nn}-${ch.slug}.md`),
    path.join(MD_DIR, `ch${nn}.md`),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  if (fs.existsSync(MD_DIR)) {
    const prefix = `${nn}-`;
    const match = fs.readdirSync(MD_DIR).find((f) => f.startsWith(prefix) && f.endsWith(".md"));
    if (match) return path.join(MD_DIR, match);
  }
  return null;
}

const MAX = CHAPTERS.reduce((m, c) => Math.max(m, c.n), 0);
const data = {};
let built = 0;
let totalImgs = 0;
for (const ch of CHAPTERS) {
  const file = findChapterFile(ch);
  if (!file) {
    data[ch.n] = { html: "", toc: [], imgCount: 0, hasContent: false };
    continue;
  }
  const raw = fs.readFileSync(file, "utf8");
  const { html, imgCount } = renderBody(raw, ch.n);
  const withButtons = addCopyButtons(html);
  const withToc = addIdsAndToc(withButtons);
  data[ch.n] = { html: withToc.html, toc: withToc.toc, imgCount, hasContent: true };
  built++;
  totalImgs += imgCount;
}

fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
const outContent = LOCALE === "en"
  ? JSON.stringify(data)
  : `export default ${JSON.stringify(data)}\n`;
fs.writeFileSync(DATA_OUT, outContent);
const kb = Math.round(fs.statSync(DATA_OUT).size / 1024);
const outLabel = path.relative(ROOT, DATA_OUT).replace(/\\/g, "/");
console.log(`Generated ${outLabel} (${kb} KB, ${built}/${MAX} chapters, ${totalImgs} images, ${brokenImages.length} broken images)${LOCALE !== "en" ? ` [${LOCALE}]` : ""}`);
if (brokenImages.length > 0) {
  console.error("BROKEN IMAGES:", brokenImages);
  process.exit(1);
}
