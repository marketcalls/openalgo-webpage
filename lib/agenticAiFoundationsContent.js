// Runtime loader for "Agentic AI for Finance — Part 1: Foundations & Engineering".
// Reads pre-rendered chapter HTML from a bundled JSON module generated at build time.
import data from "./agenticAiFoundationsContentData.json";

const EMPTY = { html: "", toc: [], imgCount: 0, hasContent: false };

export function loadChapter(n) {
  return data[String(n)] || data[n] || EMPTY;
}

export function chapterHasContent(n) {
  return loadChapter(n).hasContent;
}
