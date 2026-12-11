import type { ReactNode } from "react";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Pillars.module.css";

/** The three pillars side by side, all as tall as the tallest (design: Beacon Overview, section 3). */
export function Pillars({ children }: { children: ReactNode }) {
  return <ul className={styles.pillars}>{children}</ul>;
}

type PillarProps = {
  title: string;
  /** Until the design's SVG is available, the placeholder icon is shown. */
  icon?: IconName;
  /** The icon's colour and its square's background. */
  tone: "yellow" | "orange" | "blue";
  children: ReactNode;
};

/** One pillar: an icon in a tinted square, a title and a short text. */
export function Pillar({ title, icon = "placeholder", tone, children }: PillarProps) {
  return (
    <li className={`${styles.pillar} ${styles[tone]}`}>
      <span className={styles.icon}>
        {/* Each icon at its size in Figma */}
        <Icon name={icon} size={icon === "placeholder" ? 24 : undefined} />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.text}>{children}</div>
    </li>
  );
}
