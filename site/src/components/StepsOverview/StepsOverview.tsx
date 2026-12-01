import type { ReactNode } from "react";
import styles from "./StepsOverview.module.css";

type StepsOverviewProps = {
  /** Small title above the row, e.g. "Process Overview" (not listed in "On this page"). */
  title: string;
  children: ReactNode;
};

/** A row of small numbered step cards with arrows between them, each a link to its section. Use with <Step>s. */
export function StepsOverview({ title, children }: StepsOverviewProps) {
  return (
    <div className={styles.overview}>
      <p className={styles.heading}>{title}</p>
      <ol className={styles.steps}>{children}</ol>
    </div>
  );
}

type StepProps = {
  /** Shown as "1. Clone the repository" (numbered automatically). */
  title: string;
  /** Small italic note under the title, e.g. "maintenance". */
  note?: string;
  /** Short description under the title (optional). */
  children?: ReactNode;
  /**
   * The step's section on the page, e.g. "#filling-in-data". Required: every
   * overview step is a link to its section (docs/design-patterns.md).
   */
  to: string;
};

export function Step({ title, note, children, to }: StepProps) {
  // MDX isn't type-checked, so say clearly what's missing.
  if (!to) throw new Error(`<Step title="${title}"> needs to="#section-id": every overview step links to its section.`);
  return (
    <li className={styles.step}>
      <a className={styles.link} href={to}>
        <p className={styles.title}>{title}</p>
        {note && <p className={styles.note}>({note})</p>}
        {children && <p className={styles.text}>{children}</p>}
      </a>
    </li>
  );
}
