import type { ReactNode } from "react";
import styles from "./ExploreLinks.module.css";

/**
 * A row of links to other pages, each followed by an arrow, styled like the
 * "Explore section" links on the cards. Write a Markdown list of links inside.
 */
export default function ExploreLinks({ children }: { children: ReactNode }) {
  return <nav className={styles.links}>{children}</nav>;
}
