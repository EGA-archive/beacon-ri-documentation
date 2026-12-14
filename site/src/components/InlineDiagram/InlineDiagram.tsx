import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { pagesInSection } from "../../content/pages";
import type { SectionId } from "../../content/sections";
import styles from "./InlineDiagram.module.css";

/** Each drawing is fetched once, and only if it's shown. */
const loaded = new Map<string, Promise<string>>();
function load(src: string): Promise<string> {
  if (!loaded.has(src)) {
    const text = fetch(src).then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.statusText))));
    text.catch(() => loaded.delete(src));
    loaded.set(src, text);
  }
  return loaded.get(src)!;
}

type InlineDiagramProps = {
  /** A drawing prepared for the page (docs/prepare-*.py): its links have href="{{section}}". */
  src: string;
  /** Its proportions ("width / height"), so the space is kept while it loads. */
  ratio: string;
  /** The sections its links lead to: each {{id}} becomes the section's first page. */
  sections: SectionId[];
  /** The links' class in the drawing. */
  linkClass: string;
  className?: string;
  /** Called with the drawing once it's on the page. */
  onReady?: (svg: SVGSVGElement) => void;
};

/**
 * A Figma drawing put in the page as SVG, so its parts can react to the
 * pointer and link to the site's pages (Beacon builder, Documentation
 * overview). Loaded when the page shows it, so it stays out of the site's
 * script; if it can't be read, it shows as a plain picture.
 */
export default function InlineDiagram({ src, ratio, sections, linkClass, className, onReady }: InlineDiagramProps) {
  const [svg, setSvg] = useState<{ src: string; html: string }>();
  const [failed, setFailed] = useState(false);
  const navigate = useNavigate();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    setFailed(false);
    load(src)
      .then((text) => {
        let html = text;
        for (const id of sections) html = html.split(`{{${id}}}`).join(pagesInSection(id)[0]?.path ?? "/");
        if (live) setSvg({ src, html });
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [src]); // `sections` is a fixed list in each caller

  const html = svg?.src === src ? svg.html : undefined;

  useLayoutEffect(() => {
    const drawing = box.current?.querySelector("svg");
    if (html && drawing && onReady) onReady(drawing);
  }, [html]); // once per drawing

  // Links inside the drawing move within the site, like every other link
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const link = (e.target as Element).closest(`a.${linkClass}`);
    const href = link?.getAttribute("href");
    if (!href || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href);
  };

  return failed ? (
    <img className={`${styles.diagram} ${className ?? ""}`} src={src} alt="" style={{ aspectRatio: ratio }} />
  ) : (
    <div
      ref={box}
      className={`${styles.diagram} ${className ?? ""}`}
      style={{ aspectRatio: ratio }}
      onClick={onClick}
      dangerouslySetInnerHTML={html ? { __html: html } : undefined}
    />
  );
}
