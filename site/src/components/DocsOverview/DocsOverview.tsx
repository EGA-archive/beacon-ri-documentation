import type { SectionId } from "../../content/sections";
import InlineDiagram from "../InlineDiagram/InlineDiagram";
import styles from "./DocsOverview.module.css";

/** Figma's drawing, prepared for the page by docs/prepare-docs-overview.py (2026-12-11). */
const SRC = "/images/home/hero.svg";
const RATIO = "1240 / 790";

/** The cards' sections: each <a> in the SVG has href="{{id}}". */
const SECTIONS: SectionId[] = [
  "pi-api",
  "template-ui",
  "verifier",
  "data-tools",
  "admin-ui",
  "data-models",
  "resources",
  "tutorials",
];

/** Room around each card and its title that still counts as the card (px in the drawing). */
const HIT_MARGIN = 8;

/**
 * Each card's link takes the pointer over the whole of the card and its
 * title, gaps between the letters included, so the card doesn't flicker as
 * the pointer crosses its title: an invisible box under it.
 */
function addHitAreas(svg: SVGSVGElement) {
  for (const link of svg.querySelectorAll<SVGAElement>("a.hero-link")) {
    if (link.querySelector(".hero-hit")) continue;
    const b = link.getBBox();
    const hit = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    hit.setAttribute("class", "hero-hit");
    hit.setAttribute("x", String(b.x - HIT_MARGIN));
    hit.setAttribute("y", String(b.y - HIT_MARGIN));
    hit.setAttribute("width", String(b.width + 2 * HIT_MARGIN));
    hit.setAttribute("height", String(b.height + 2 * HIT_MARGIN));
    hit.setAttribute("fill", "white");
    hit.setAttribute("fill-opacity", "0");
    link.prepend(hit);
  }
}

/**
 * "Documentation overview" (home page, under the hero; Figma, 2026-12-11):
 * the five Beacon products and the supporting materials around the centre.
 * Each card links to its section's first page and grows a little on hover
 * (team, 2026-12-11). Its text is in `alt` for screen readers (the drawing's
 * text is outlined).
 */
export default function DocsOverview({ alt }: { alt: string }) {
  return (
    <figure className={styles.figure}>
      <InlineDiagram src={SRC} ratio={RATIO} sections={SECTIONS} linkClass="hero-link" className={styles.diagram} onReady={addHitAreas} />
      <figcaption className="visually-hidden">{alt}</figcaption>
    </figure>
  );
}
