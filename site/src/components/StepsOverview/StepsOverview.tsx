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

/** Cards per row when at most `max` fit: rows as even as possible (10 → 5 + 5, 7 → 4 + 3). */
const perRow = (count: number, max: number) => Math.ceil(count / Math.ceil(count / max));

/**
 * A row of small numbered step cards with arrows between them, each a link to
 * its section. Use with <Step>s. More than five steps wrap into even rows,
 * with no arrow before the first card of a row. Where the page is narrow,
 * fewer cards fit per row (4, 3, 2, then one under the other): the layout for
 * each case is worked out here, and the CSS picks the one that fits.
 */
export function StepsOverview({ title, numberPrefix, children }: StepsOverviewProps) {
  const steps = Children.toArray(children).filter(isValidElement) as ReactElement<StepProps>[];
  const fits = [2, 3, 4, MAX_PER_ROW];
  const style = Object.fromEntries(fits.map((max) => [`--per-row-${max}`, perRow(steps.length, max)]));
  return (
    <div className={styles.overview}>
      <p className={styles.heading}>{title}</p>
      <ol
        className={styles.steps}
        style={{ ...style, ...(numberPrefix && { "--step-prefix": JSON.stringify(numberPrefix + " ") }) } as CSSProperties}
      >
        {steps.map((step, i) =>
          cloneElement(step, { rowStarts: fits.filter((max) => i % perRow(steps.length, max) === 0).join(" ") }),
        )}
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
  /** Set by <StepsOverview>: the layouts (most cards per row) in which this card starts a row, so no arrow before it. */
  rowStarts?: string;
};

/**
 * A camelCase name ("genomicVariations") may break where its capital starts,
 * without a hyphen, so a narrow card never shows a made-up "genomic-Variations".
 */
function breakable(title: string): ReactNode[] {
  return title.split(/(?<=[a-z])(?=[A-Z])/).flatMap((part, i) => (i === 0 ? [part] : [<wbr key={i} />, part]));
}

export function Step({ title, note, children, to, rowStarts }: StepProps) {
  // MDX isn't type-checked, so say clearly what's missing.
  if (!to) throw new Error(`<Step title="${title}"> needs to="#section-id": every overview step links to its section.`);
  return (
    <li className={styles.step} data-row-starts={rowStarts}>
      <a className={styles.link} href={to}>
        <p className={styles.title}>{breakable(title)}</p>
        {note && <p className={styles.note}>({note})</p>}
        {children && <p className={styles.text}>{children}</p>}
      </a>
    </li>
  );
}
