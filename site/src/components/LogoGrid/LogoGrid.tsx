import type { ReactNode } from "react";
import styles from "./LogoGrid.module.css";

/** A row of partner logos, wrapping on small screens (General Information, "Collaborators"). */
export default function LogoGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid}>{children}</div>;
}
