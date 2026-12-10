import type { ReactNode } from "react";
import styles from "./CardGrid.module.css";

/** Lays out Cards (and a Banner) in a responsive grid (4 columns on wide screens). */
export default function CardGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid}>{children}</div>;
}
