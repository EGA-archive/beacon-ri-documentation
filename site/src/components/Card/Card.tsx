import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Card.module.css";

type CardProps = {
  icon: IconName;
  title: string;
  /** Internal link for the "Explore section" footer. Omit to hide it. */
  explore?: string;
  /** Two columns wide, its links in two columns (design: Resources, Data Models). */
  wide?: boolean;
  /** Usually a Markdown list of links, written inside the card in MDX. */
  children: ReactNode;
};

/** A card with an icon, a title, a list of links and an optional "Explore section" link. */
export default function Card({ icon, title, explore, wide, children }: CardProps) {
  return (
    <section className={`${styles.card} ${wide ? styles.wide : ""}`} data-link-icons>
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.body}>{children}</div>
      {explore && (
        <Link className={styles.explore} to={explore}>
          Explore section <Icon name="arrow-right" size={14} />
          <span className="visually-hidden">: {title}</span>
        </Link>
      )}
    </section>
  );
}
