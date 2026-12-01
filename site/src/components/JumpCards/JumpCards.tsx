import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./JumpCards.module.css";

type JumpCardsProps = {
  /** Small title above the cards, e.g. "Configuration Areas" (optional). */
  title?: string;
  /** Set it to list the title in "On this page" (design: Plug In Data Models, "Overview"). */
  id?: string;
  /** Cards per row, for long labels: 3 (Template UI Parameter Tables) or 2 (Results Interpretation). */
  columns?: 2 | 3;
  children: ReactNode;
};

/** A grid of small cards that jump to sections further down the page. Use with <JumpCard>s. */
export function JumpCards({ title, id, columns, children }: JumpCardsProps) {
  return (
    <nav className={styles.jump} aria-label={title ?? "Sections on this page"}>
      {title && (
        <p className={styles.heading} id={id} data-toc={id ? "" : undefined}>
          {title}
        </p>
      )}
      <ul className={`${styles.cards} ${columns === 3 ? styles.three : columns === 2 ? styles.two : ""}`}>{children}</ul>
    </nav>
  );
}

type JumpCardProps = {
  /** The section's anchor, e.g. "#generic-configuration", or another page ("/ui-oidc-login-setup": the arrow is then →). */
  to: string;
  /** Leave out for a card without an icon. While the design's SVG is missing, use "placeholder". */
  icon?: IconName;
  /** A small label in place of the icon, e.g. "Example" (design: Template UI Functionality). */
  badge?: string;
  children: ReactNode;
};

export function JumpCard({ to, icon, badge, children }: JumpCardProps) {
  const inner = (
    <>
      {badge ? (
        <span className={styles.badge}>{badge}</span>
      ) : (
        icon && (
          <span className={styles.icon}>
            <Icon name={icon} size={icon === "placeholder" ? 18 : undefined} />
          </span>
        )
      )}
      <span className={styles.label}>{children}</span>
    </>
  );
  return (
    <li>
      {to.startsWith("/") ? (
        <Link className={styles.card} to={to}>
          {inner}
          <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <a className={styles.card} href={to}>
          {inner}
          <span aria-hidden="true">↓</span>
        </a>
      )}
    </li>
  );
}
