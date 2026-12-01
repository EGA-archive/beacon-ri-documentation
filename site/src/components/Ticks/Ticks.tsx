import type { ReactNode } from "react";
import styles from "./Ticks.module.css";

/**
 * A Markdown list where every item gets a green tick, without the box of
 * <Checklist> (design: Data Tools Configuration File, the rules under each
 * parameter). Leave blank lines around the list:
 *
 * <Ticks>
 *
 * - The CSV file must be inside the csv folder
 *
 * </Ticks>
 */
export default function Ticks({ children }: { children: ReactNode }) {
  return <div className={styles.ticks}>{children}</div>;
}
