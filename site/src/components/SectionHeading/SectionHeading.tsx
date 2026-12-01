import Icon, { type IconName } from "../Icon/Icon";
import { icons } from "../Icon/icons";
import type { ReactNode } from "react";
import { slugify, textOf } from "../Heading/Heading";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  /** Until the design's SVG is available, the placeholder icon is shown. */
  icon?: IconName;
  /** Anchor; defaults to the text as a slug. Set it to keep an old link working. */
  id?: string;
  /** Shorter label for "On this page" (e.g. "Add FT Manually"). */
  toc?: string;
  /** "warning": the icon circle in the warning colours (security sections). */
  tone?: "warning";
  children: ReactNode;
};

/** Icons wider than this are scaled down to fit the circle. */
const MAX_ICON = 24;

/** A ## section heading with an icon in a circle (designs: PI Configuration, Filtering Terms). */
export default function SectionHeading({ icon = "placeholder", id, toc, tone, children }: SectionHeadingProps) {
  return (
    <h2 className={styles.heading} id={id ?? slugify(textOf(children))} data-toc={toc}>
      <span className={`${styles.icon} ${tone === "warning" ? styles.warning : ""}`}>
        <Icon name={icon} size={icon === "placeholder" ? 18 : Math.min(icons[icon].width, MAX_ICON)} />
      </span>
      <span>{children}</span>
    </h2>
  );
}
