import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { pages } from "../content/pages";
import { mdxComponents } from "../content/mdx-components";
import type { SectionId } from "../content/sections";
import { queryWords } from "./query";

/** One searchable part of a page: the text from one heading to the next. */
export type SearchEntry = {
  path: string;
  pageTitle: string;
  /** The heading's anchor; none for the text before the first heading. */
  sectionId?: string;
  sectionTitle?: string;
  /** The product section (for its colour and name). */
  section: SectionId;
  sectionName: string;
  text: string;
};

const clean = (s: string | null | undefined) => (s ?? "").replace(/\s+/g, " ").trim();

/**
 * Builds the index in the browser, the first time someone uses search: each
 * page is rendered to HTML exactly as it appears (so the text, headings and
 * anchors match what readers see), then cut into its sections. Loaded on
 * demand, so it costs nothing until then.
 */
export function buildIndex(): SearchEntry[] {
  const parser = new DOMParser();
  const entries: SearchEntry[] = [];

  for (const page of pages) {
    const html = renderToStaticMarkup(
      createElement(MemoryRouter, null, createElement(page.Content, { components: mdxComponents })),
    );
    const root = parser.parseFromString(`<article>${html}</article>`, "text/html").body.firstElementChild!;
    // Decorations, icons and copy buttons are not content.
    root.querySelectorAll('[aria-hidden="true"], svg, button, .visually-hidden').forEach((n) => n.remove());
    // Keep words in separate table cells, list items and lines apart.
    root.querySelectorAll("td, th, li, p, br, tr, pre, summary, h2, h3, h4").forEach((n) => n.after(" "));

    const base = { path: page.path, pageTitle: page.heading ?? page.title, section: page.section.id, sectionName: page.section.name };
    let current: Omit<SearchEntry, keyof typeof base | "text"> = {};
    let parts: string[] = [];
    // An introduction page's banner text belongs to its first part.
    if (page.banner) parts.push(page.banner.subtitle ?? "", page.banner.description ?? "", ...page.banner.features.map((f) => f.text));

    const flush = () => {
      const text = clean(parts.join(" "));
      if (text || current.sectionTitle) entries.push({ ...base, ...current, text });
      parts = [];
    };

    for (const child of [...root.children]) {
      const isHeading = /^H[23]$/.test(child.tagName) && child.id;
      const isAnchoredBox = child.id && child.hasAttribute("data-toc");
      if (isHeading || isAnchoredBox) {
        flush();
        current = { sectionId: child.id, sectionTitle: clean(child.getAttribute("data-toc") || child.textContent) };
        if (isAnchoredBox) parts.push(child.textContent ?? "");
        continue;
      }
      parts.push(child.textContent ?? "");
    }
    flush();
  }
  return entries;
}

export type SearchResult = SearchEntry & { snippet: string };


const count = (haystack: string, word: string) => haystack.split(word).length - 1;

/**
 * Sections containing every word of the query, best first: a match in the
 * page title counts most, then in the section title, then how often the words
 * appear in the text.
 */
export function search(index: SearchEntry[], query: string, limit = 8): SearchResult[] {
  const words = queryWords(query);
  if (words.length === 0) return [];
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of index) {
    const title = entry.pageTitle.toLowerCase();
    const heading = (entry.sectionTitle ?? "").toLowerCase();
    const text = entry.text.toLowerCase();
    if (!words.every((w) => title.includes(w) || heading.includes(w) || text.includes(w))) continue;
    let score = 0;
    for (const w of words) score += (title.includes(w) ? 20 : 0) + (heading.includes(w) ? 10 : 0) + Math.min(count(text, w), 10);
    scored.push({ entry, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => ({ ...entry, snippet: snippet(entry.text, words) }));
}

/** About 140 characters of text around the first match. */
function snippet(text: string, words: string[]): string {
  const lower = text.toLowerCase();
  const at = Math.min(...words.map((w) => lower.indexOf(w)).filter((i) => i >= 0), text.length);
  if (at === text.length) return text.slice(0, 140) + (text.length > 140 ? "…" : "");
  const start = Math.max(0, at - 50);
  const end = Math.min(text.length, at + 90);
  return (start > 0 ? "…" : "") + text.slice(start, end).trim() + (end < text.length ? "…" : "");
}
