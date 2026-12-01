import type { ReactNode } from "react";
import Icon from "../Icon/Icon";
import styles from "./Callout.module.css";

type CalloutProps = {
  /** "warning": security notes, in the site-wide warning colours instead of the product's. */
  tone?: "warning";
  /** A heading in the product colour, e.g. "Coming Soon!" (design: Admin UI Introduction). Adds a border. */
  title?: string;
  /** An image (path in public/) in place of the note icon, e.g. the rocket beside "Coming Soon!". */
  image?: string;
  children: ReactNode;
};

/**
 * A highlighted note in the section's product colours (design: PI Automated
 * Deployment, "Want to insert your own data?"). Warnings use
 * tone="warning" (design: Data Tools Configuration File, MongoDB exploit).
 */
export default function Callout({ tone, title, image, children }: CalloutProps) {
  const classes = [styles.callout, tone === "warning" && styles.warning, title && styles.titled].filter(Boolean).join(" ");
  return (
    <aside className={classes}>
      <span className={styles.icon}>
        {image ? <img src={image} alt="" /> : <Icon name={tone === "warning" ? "note-warning" : "note"} />}
      </span>
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        {children}
      </div>
    </aside>
  );
}
