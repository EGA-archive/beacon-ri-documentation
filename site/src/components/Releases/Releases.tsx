import type { ReactNode } from "react";
import styles from "./Releases.module.css";

/**
 * A release timeline (design: Template UI Versioning): a version badge per
 * release joined by a line, each beside a card with its title and notes.
 * Newest first.
 */
export function Releases({ children }: { children: ReactNode }) {
  return <ol className={styles.list}>{children}</ol>;
}

type ReleaseProps = {
  version: string;
  /** The bold start of the card, e.g. "Third Release (January 2027)". */
  title: string;
  /** The release page. Left out while it doesn't exist: shows "(link needed)". */
  href?: string;
  /** The newest release: a filled badge. */
  latest?: boolean;
  children?: ReactNode;
};

export function Release({ version, title, href, latest = false, children }: ReleaseProps) {
  const label = `Beacon Template UI Version ${version}`;
  return (
    <li className={styles.item}>
      <span className={`${styles.badge} ${latest ? styles.latest : ""}`}>{version}</span>
      <div className={styles.card}>
        <p className={styles.title}>
          <strong>{title}:</strong>{" "}
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className={styles.missing} title="Link needed">
              {label} (link needed)
            </span>
          )}
        </p>
        {children && <div className={styles.notes}>{children}</div>}
      </div>
    </li>
  );
}
