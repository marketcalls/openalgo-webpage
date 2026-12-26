// Build-time generator for "Agentic AI for Finance — Part 1: Foundations & Engineering".
// Renders every chapter's markdown into lib/agenticAiFoundationsContentData.json so Next.js
// pages need NO filesystem access at runtime on Cloudflare Workers.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import hljs from "highlight.js";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";

import { CHAPTERS } from "../lib/agenticAiFoundationsCurriculum.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const LOCALE = (process.argv.find((a) => a.startsWith("--locale=")))?.split("=")[1] || process.env.LOCALE || "en";
const MD_DIR = LOCALE === "en"
  ? path.join(ROOT, "content", "agentic-ai-foundations", "md")
  : path.join(ROOT, "content", "agentic-ai-foundations", `md-${LOCALE}`);
const IMG_DIR = path.join(ROOT, "public", "learn", "agentic-ai-foundations");
const DATA_OUT = LOCALE === "en"
  ? path.join(ROOT, "lib", "agenticAiFoundationsContentData.json")
  : path.join(ROOT, "lib", "content-i18n", "agentic-ai-foundations", `${LOCALE}.js`);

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

let missingImages = [];

function renderImage(spec, chapterN) {
  const bits = spec.split("|").map((b) => b.trim());
  const file = bits[0];
  const caption = bits[1] || "";
  const kind = (bits[2] || "card").toLowerCase();
  const label = KIND_LABEL[kind] || "Study Card";
  const src = `/learn/agentic-ai-foundations/${file}`;
  const exists = file && fs.existsSync(path.join(IMG_DIR, file));
  const cap = caption
    ? `<figcaption class="shot-cap"><span class="shot-kind">${esc(label)}</span>${esc(caption)}</figcaption>`
    : "";
  if (exists) {
    return `<figure class="lesson-shot">
<img src="${src}" alt="${esc(caption || label)}" loading="lazy"/>
${cap}</figure>`;
  }
  missingImages.push({ chapterN, file });
  return `<figure class="lesson-shot placeholder">
<div class="shot-ph">
<span class="shot-kind">${esc(label)}</span>
<span class="shot-ph-cap">${esc(caption || "Image goes here")}</span>
<code class="shot-ph-path">public/learn/agentic-ai-foundations/${esc(file)}</code>
</div>
${cap}</figure>`;
}

function renderCallout(type, innerMd) {
  const labels = { tip: "Tip", warn: "Heads up", info: "Note", key: "Key idea", fact: "Did you know", example: "Real example" };
  const cls = labels[type] ? type : "info";
  const body = marked.parse(innerMd.trim());
  return `<div class="callout ${cls}"><span class="callout-tag">${labels[cls] || "Note"}</span><div>${body}</div></div>`;
}

function renderBody(text, chapterN) {
  // Strip optional YAML frontmatter
  const cleaned = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  const lines = cleaned.split("\n");
  const segs = [];
  let buf = [];
  let imgCount = 0;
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
    const m = stripped.match(/^\{\{image:\s*(.+?)\}\}$/);
    if (m) {
      flush();
      imgCount++;
      segs.push(renderImage(m[1], chapterN));
      continue;
    }
    buf.push(lines[i]);
  }
  flush();
  return { html: segs.join("\n"), imgCount };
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
  const pad = String(ch.n).padStart(2, "0");
  const candidates = [
    path.join(MD_DIR, `${pad}-${ch.slug}.md`),
    path.join(MD_DIR, `ch${pad}.md`),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  if (fs.existsSync(MD_DIR)) {
    const prefix = `${pad}-`;
    const match = fs.readdirSync(MD_DIR).find((f) => f.startsWith(prefix) && f.endsWith(".md"));
    if (match) return path.join(MD_DIR, match);
  }
  return null;
}

const MAX = CHAPTERS.length;
const data = {};
let built = 0;
let totalImages = 0;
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
  totalImages += imgCount;
}

fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
const outContent = LOCALE === "en"
  ? JSON.stringify(data)
  : `export default ${JSON.stringify(data)}\n`;
fs.writeFileSync(DATA_OUT, outContent);
const kb = Math.round(fs.statSync(DATA_OUT).size / 1024);
const outLabel = path.relative(ROOT, DATA_OUT).replace(/\\/g, "/");
console.log(`Generated ${outLabel} (${kb} KB, ${built}/${MAX} chapters, ${totalImages} images, ${missingImages.length} missing)${LOCALE !== "en" ? ` [${LOCALE}]` : ""}`);
if (missingImages.length) {
  console.error("Missing images:", missingImages);
  process.exitCode = 1;
}
