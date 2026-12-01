import type { ReactNode } from "react";
import styles from "./ModeCards.module.css";

/** Two cards side by side, one per Beacon deployment mode. Use with <ModeCard>s.
 *  `stack` puts them one under the other (for code examples too wide for half a column). */
export function ModeCards({ children, stack = false }: { children: ReactNode; stack?: boolean }) {
  return <div className={`${styles.cards} ${stack ? styles.stack : ""}`}>{children}</div>;
}

const LABELS = { single: "Single Beacon", network: "Beacon Network" } as const;
type Mode = keyof typeof LABELS;

/** The coloured deployment-mode pill (design: Template UI Results Interpretation).
 *  On its own in running text or a table cell, it sits inline. */
export function ModeLabel({ mode }: { mode: Mode }) {
  return <span className={`${styles.label} ${styles[mode]}`}>{LABELS[mode]}</span>;
}

type ModeCardProps = {
  /** The deployment mode: sets the coloured label. */
  mode: Mode;
  children: ReactNode;
};

export function ModeCard({ mode, children }: ModeCardProps) {
  return (
    <section className={styles.card}>
      <p className={styles.cardLabel}>
        <ModeLabel mode={mode} />
      </p>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
