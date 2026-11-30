import type { ReactNode } from "react";
import styles from "./Callout.module.css";

/** A highlighted note box. Its final look depends on the design inventory (open question 7). */
export default function Callout({ children }: { children: ReactNode }) {
  return <aside className={styles.callout}>{children}</aside>;
}
