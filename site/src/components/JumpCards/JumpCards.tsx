import type { ReactNode } from "react";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./JumpCards.module.css";

type JumpCardsProps = {
  /** Small title above the cards, e.g. "Configuration Areas" (optional). */
  title?: string;
  /** Set it to list the title in "On this page" (design: Plug In Data Models, "Overview"). */
  id?: string;
  children: ReactNode;
};

/** A grid of small cards that jump to sections further down the page. Use with <JumpCard>s. */
export function JumpCards({ title, id, children }: JumpCardsProps) {
  return (
    <nav className={styles.jump} aria-label={title ?? "Sections on this page"}>
      {title && (
        <p className={styles.heading} id={id} data-toc={id ? "" : undefined}>
          {title}
        </p>
      )}
      <ul className={styles.cards}>{children}</ul>
    </nav>
  );
}

type JumpCardProps = {
  /** The section's anchor, e.g. "#generic-configuration". */
  to: string;
  /** Leave out for a card without an icon. While the design's SVG is missing, use "placeholder". */
  icon?: IconName;
  children: ReactNode;
};

export function JumpCard({ to, icon, children }: JumpCardProps) {
  return (
    <li>
      <a className={styles.card} href={to}>
        {icon && (
          <span className={styles.icon}>
            <Icon name={icon} size={icon === "placeholder" ? 18 : undefined} />
          </span>
        )}
        <span className={styles.label}>{children}</span>
        <span aria-hidden="true">↓</span>
      </a>
    </li>
  );
}
