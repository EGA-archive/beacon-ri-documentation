import type { ReactNode } from "react";
import styles from "./HomeSection.module.css";

type HomeSectionProps = {
  /** Anchor, so the section can be linked to (e.g. "toolbox"). */
  id?: string;
  /** Small label above the title, e.g. "Beacon in one minute". */
  eyebrow?: string;
  /** The section's heading. <strong> words are Bold, the rest Light. */
  title?: ReactNode;
  /** The grey text under the title. */
  text?: string;
  /**
   * plain: on white (section 2 placeholder); centered: centred text, on
   * white (section 3); panel: left-aligned, on light blue across the whole page
   * width (section 4, the toolbox); involved: centred on white, text in
   * #595959, buttons in the lighter blue (section 7, "Are you running a Beacon?").
   */
  tone?: "plain" | "centered" | "panel" | "involved";
  children?: ReactNode;
};

/** One section of the home page (design: Beacon Overview, 2026-12-10). */
export default function HomeSection({ id, eyebrow, title, text, tone = "plain", children }: HomeSectionProps) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`}>
      <div className={styles.inner}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        {title && <h2 className={styles.title}>{title}</h2>}
        {text && <p className={styles.text}>{text}</p>}
        {children}
      </div>
    </section>
  );
}
