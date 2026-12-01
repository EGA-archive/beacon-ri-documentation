import type { ReactNode } from "react";
import styles from "./Columns.module.css";

/** Two columns side by side (stacked on narrow screens). Use with two <Column>s. */
export function Columns({ children }: { children: ReactNode }) {
  return <div className={styles.columns}>{children}</div>;
}

export function Column({ children }: { children: ReactNode }) {
  return <div className={styles.column}>{children}</div>;
}
