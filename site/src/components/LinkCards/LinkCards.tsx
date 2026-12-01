import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./LinkCards.module.css";

/** Cards, two (or three) per row, each ending with a link. Use with <LinkCard>s. */
export function LinkCards({ columns = 2, children }: { columns?: 2 | 3; children: ReactNode }) {
  return <ul className={`${styles.cards} ${columns === 3 ? styles.three : ""}`}>{children}</ul>;
}

type LinkCardProps = {
  title: string;
  /** Internal link, e.g. "/pi-configuration#generic-configuration". */
  to: string;
  /** Link text, e.g. "Explore Configuration". */
  label: string;
  /** Short description. */
  children: ReactNode;
};

export function LinkCard({ title, to, label, children }: LinkCardProps) {
  return (
    <li className={styles.card}>
      <p className={styles.title}>{title}</p>
      <div className={styles.text}>{children}</div>
      <Link className={styles.explore} to={to}>
        {label} <Icon name="arrow-right" size={14} />
      </Link>
    </li>
  );
}
