import { useEffect, type RefObject } from "react";
import { useLocation } from "react-router-dom";
import { queryWords } from "./query";

const NAME = "search-hit";
/** How long the matches stay fully coloured, then how long they take to fade away. */
const HOLD_MS = 5000;
const FADE_MS = 2000;

/**
 * After choosing a search result (the address has ?q=words), highlights every
 * match on the page in the product's colour and brings the first match in
 * the chosen section into view, opening its example bar if it's closed.
 * The colour stays for a few seconds so the match is easy to spot, then fades
 * away so it doesn't get in the way of reading.
 *
 * It uses the browser's CSS Custom Highlight API, so the page's HTML isn't
 * touched; browsers without it still get the scrolling, without colour.
 */
export function useSearchHighlight(articleRef: RefObject<HTMLElement | null>, path: string) {
  const { search, hash } = useLocation();

  useEffect(() => {
    const highlights = "highlights" in CSS ? CSS.highlights : undefined;
    highlights?.delete(NAME);
    const article = articleRef.current;
    const words = queryWords(new URLSearchParams(search).get("q") ?? "");
    if (!article || words.length === 0) return;

    // Every match, as a range over the page's text.
    const ranges: Range[] = [];
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) =>
        node.parentElement?.closest('[aria-hidden="true"], button, .visually-hidden')
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent!.toLowerCase();
      for (const w of words) {
        for (let i = text.indexOf(w); i >= 0; i = text.indexOf(w, i + w.length)) {
          const range = document.createRange();
          range.setStart(node, i);
          range.setEnd(node, i + w.length);
          ranges.push(range);
        }
      }
    }
    if (ranges.length === 0) return;

    // The colour: the product's (e.g. orange for the Admin UI), from tokens.css.
    const colour = getComputedStyle(article).getPropertyValue("--search-highlight").trim();
    let style = document.getElementById(NAME) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement("style");
      style.id = NAME;
      document.head.append(style);
    }
    const paint = (strength: number) => {
      style!.textContent = `::highlight(${NAME}) { background-color: color-mix(in srgb, ${colour} ${Math.round(strength * 100)}%, transparent); color: inherit; }`;
    };
    paint(1);
    highlights?.set(NAME, new Highlight(...ranges));

    // Hold, then fade (::highlight can't be animated with CSS, so it's done
    // frame by frame). With reduced motion, it simply goes after the hold.
    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      if (reduced) return highlights?.delete(NAME);
      const start = performance.now();
      const step = (now: number) => {
        const strength = 1 - (now - start) / FADE_MS;
        if (strength <= 0) return highlights?.delete(NAME);
        paint(strength);
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, HOLD_MS);

    // The first match at or after the chosen section.
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    const first =
      (target &&
        ranges.find((r) => target.compareDocumentPosition(r.startContainer) & (Node.DOCUMENT_POSITION_FOLLOWING | Node.DOCUMENT_POSITION_CONTAINED_BY))) ||
      ranges[0];
    const bar = first.startContainer.parentElement?.closest("details");
    if (bar && !bar.open) bar.open = true;

    // After the page's own scroll to the section (once fonts are in), make
    // sure the match itself is visible.
    document.fonts.ready.then(() =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const box = first.getBoundingClientRect();
          if (box.top < 0 || box.bottom > window.innerHeight * 0.8) {
            window.scrollTo({ top: window.scrollY + box.top - window.innerHeight / 3 });
          }
        }),
      ),
    );

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      highlights?.delete(NAME);
    };
  }, [articleRef, path, search, hash]);
}
