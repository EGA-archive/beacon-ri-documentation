import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { SectionId } from "../../content/sections";
import styles from "./ProductTeaser.module.css";

type ProductTeaserProps = {
  /** The product being introduced; the box takes that product's colours, not the page's. */
  section: SectionId;
  /** Path to the product logo in public/. */
  logo: string;
  logoAlt: string;
  title: string;
  /** A pill beside the title, e.g. "Coming Soon!". */
  badge?: string;
  /** The product's page (the logo links here). */
  href: string;
  /** Where the text link goes, if not the product's page (e.g. its sign-up form). */
  linkHref?: string;
  linkLabel: string;
  /** One-line description. */
  children: ReactNode;
};

/**
 * A box that points readers to a related product, in that product's colours
 * (design: Admin UI "Coming Soon!" teaser at the end of the PI Introduction).
 */
export default function ProductTeaser({ section, logo, logoAlt, title, badge, href, linkHref, linkLabel, children }: ProductTeaserProps) {
  return (
    <aside className={styles.teaser} data-section={section}>
      <Link className={styles.logoLink} to={href}>
        <img className={styles.logo} src={logo} alt={logoAlt} />
      </Link>
      <div className={styles.text}>
        <p className={styles.heading}>
          <span className={styles.title}>{title}</span>
          {badge && <span className={styles.badge}>{badge}</span>}
        </p>
        <div className={styles.body}>{children}</div>
        <Link className={styles.link} to={linkHref ?? href}>
          {linkLabel}
        </Link>
      </div>
    </aside>
  );
}
