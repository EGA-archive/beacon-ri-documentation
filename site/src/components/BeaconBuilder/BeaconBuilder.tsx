import { useEffect, useState } from "react";
import type { SectionId } from "../../content/sections";
import InlineDiagram from "../InlineDiagram/InlineDiagram";
import styles from "./BeaconBuilder.module.css";

/** Figma's two diagrams, prepared for the page by docs/prepare-beacon-builder.py:
    the horizontal one on wide screens, the vertical one up to 1100px (team, 2026-12-11). */
const WIDE = { src: "/images/home/beacon-builder.svg", ratio: "1147 / 672" };
const NARROW = { src: "/images/home/beacon-builder-vertical.svg", ratio: "703 / 1069" };
const NARROW_SCREEN = "(max-width: 1100px)";

function useNarrow(): boolean {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW_SCREEN).matches);
  useEffect(() => {
    const query = window.matchMedia(NARROW_SCREEN);
    const update = () => setNarrow(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return narrow;
}

/** The parts of the diagram that link to their product: each <a> in the SVG has href="{{id}}". */
const PRODUCTS: SectionId[] = ["admin-ui", "data-tools", "pi-api", "verifier", "template-ui"];

/**
 * "Turn your data into a Beacon" (home page, section 5): from data to a
 * running Beacon. Each product in the diagram links to its Introduction;
 * hovering one lights its background in the product's light colour (only
 * that background: for the Admin UI, the area around the boxes inside it).
 * The horizontal diagram on wide screens, the vertical one on narrower ones.
 * Its text is in `alt` for screen readers (the drawing's text is outlined).
 */
export default function BeaconBuilder({ alt }: { alt: string }) {
  const variant = useNarrow() ? NARROW : WIDE;
  return (
    <figure className={`${styles.figure} ${variant === NARROW ? styles.narrow : ""}`}>
      <InlineDiagram src={variant.src} ratio={variant.ratio} sections={PRODUCTS} linkClass="bb-link" className={styles.diagram} />
      <figcaption className="visually-hidden">{alt}</figcaption>
    </figure>
  );
}
