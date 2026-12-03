import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
import styles from "./StepsOverview.module.css";

type StepsOverviewProps = {
  /** Small title above the row, e.g. "Process Overview" (not listed in "On this page"). */
  title: string;
  /** A word before each number, e.g. "Step" → "Step 1. Settings" (design: Verifier, Using the Verifier). */
  numberPrefix?: string;
  children: ReactNode;
};

/** At most this many cards per row; longer processes wrap into even rows (10 steps → 2 × 5). */
const MAX_PER_ROW = 5;

/**
 * A row of small numbered step cards with arrows between them, each a link to
 * its section. Use with <Step>s. More than five steps wrap into even rows,
 * with no arrow before the first card of a row.
 */
export function StepsOverview({ title, numberPrefix, children }: StepsOverviewProps) {
  const steps = Children.toArray(children).filter(isValidElement) as ReactElement<StepProps>[];
  const rows = Math.ceil(steps.length / MAX_PER_ROW);
  const perRow = Math.ceil(steps.length / rows);
  return (
    <div className={styles.overview}>
      <p className={styles.heading}>{title}</p>
      <ol
        className={styles.steps}
        style={{ "--steps-per-row": perRow, ...(numberPrefix && { "--step-prefix": JSON.stringify(numberPrefix + " ") }) } as CSSProperties}
      >
        {steps.map((step, i) => cloneElement(step, { rowStart: i % perRow === 0 }))}
      </ol>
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
  /** Set by <StepsOverview>: first card of a row, so no arrow before it. */
  rowStart?: boolean;
};

export function Step({ title, note, children, to, rowStart }: StepProps) {
  // MDX isn't type-checked, so say clearly what's missing.
  if (!to) throw new Error(`<Step title="${title}"> needs to="#section-id": every overview step links to its section.`);
  return (
    <li className={`${styles.step} ${rowStart ? styles.rowStart : ""}`}>
      <a className={styles.link} href={to}>
        <p className={styles.title}>{title}</p>
        {note && <p className={styles.note}>({note})</p>}
        {children && <p className={styles.text}>{children}</p>}
      </a>
    </li>
  );
}
