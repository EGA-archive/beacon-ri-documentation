import type { ReactNode } from "react";
import Icon from "../Icon/Icon";
import styles from "./EventCard.module.css";

export type EventLink = { label: string; href?: string };

type EventCardProps = {
  /** The event, e.g. "IMPaCT Data - Taller". */
  title: string;
  /** The talk, workshop or poster title. */
  subtitle: string;
  /** "video": a 16:9 picture (a recording); "poster": a portrait one. */
  media: "video" | "poster";
  /** The picture in public/; without it, a placeholder shows. */
  image?: string;
  /** What the picture shows (also the placeholder's text). */
  imageAlt: string;
  /** Where a click on the picture goes (the recording, the poster's page); opens in a new tab. */
  imageHref?: string;
  /** Links along the bottom, e.g. "Presentación (ESP)". Leave `href` out while it's missing. */
  links: EventLink[];
  /** Details in Markdown: speakers, duration, authors, date… */
  children: ReactNode;
};

/**
 * A training session or conference contribution: its picture on the left,
 * the details and links on the right (design: Training & Events, 2026-12-11).
 */
export default function EventCard({ title, subtitle, media, image, imageAlt, imageHref, links, children }: EventCardProps) {
  return (
    <article className={`${styles.card} ${styles[media]}`}>
      {image && imageHref ? (
        <a className={styles.mediaLink} href={imageHref} target="_blank" rel="noopener noreferrer">
          <img className={styles.media} src={image} alt={imageAlt} loading="lazy" />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      ) : image ? (
        <img className={styles.media} src={image} alt={imageAlt} loading="lazy" />
      ) : (
        <div className={`${styles.media} ${styles.missing}`} role="img" aria-label={`${imageAlt} (image needed)`}>
          <Icon name="placeholder" size={24} />
          <span>Image needed: {imageAlt}</span>
        </div>
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.subtitle}>{subtitle}</p>
        <div className={styles.details}>{children}</div>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.label}>
              {link.href ? (
                <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <Icon name="arrow-right" size={14} />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ) : (
                <span className={`${styles.link} ${styles.linkMissing}`}>{link.label} (link needed)</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
