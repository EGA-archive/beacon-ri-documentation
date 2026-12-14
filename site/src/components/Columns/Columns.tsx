import type { ReactNode } from "react";
import styles from "./Columns.module.css";

/** Two columns side by side (stacked on narrow screens). Use with two <Column>s,
    or four for two rows. `spaced`: more room above, e.g. under the sentence
    introducing a set of diagrams (PI Querying the API, team 2026-12-11). */
export function Columns({ children, spaced }: { children: ReactNode; spaced?: boolean }) {
  return <div className={`${styles.columns} ${spaced ? styles.spaced : ""}`}>{children}</div>;
}

export function Column({ children }: { children: ReactNode }) {
  return <div className={styles.column}>{children}</div>;
}
