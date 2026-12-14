import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { pagesInSection } from "../../content/pages";
import Icon from "../Icon/Icon";
import styles from "./Toolbox.module.css";

/** The product cards, two per row (design: Beacon Overview, section 4). */
export function Toolbox({ children }: { children: ReactNode }) {
  return <ul className={styles.toolbox}>{children}</ul>;
}

type ToolCardProps = {
  /** The product's section id: gives the card its product colours and logo. */
  section: "pi-api" | "template-ui" | "admin-ui" | "data-tools" | "verifier";
  title: string;
  /** The product's GitHub. Leave it out while the link is missing. */
  github?: string;
  /** A pill beside the title, e.g. "Coming Soon". */
  badge?: string;
  /** The laptop picture (PNG, 500px tall; transparent or on the product colour),
      path in public/. Shown whole and centred, the logo on top. Without it, a
      placeholder shows. */
  image?: string;
  children: ReactNode;
};

/**
 * One product: its logo and a laptop screenshot on the product colour, then
 * a dark panel with "Beacon product", the name, a line of text and two
 * buttons in the product colour: GitHub (outlined) and Documentation (filled,
 * to the product's Introduction). The card itself doesn't react to the
 * pointer (team, 2026-12-11).
 */
export function ToolCard({ section, title, github, badge, image, children }: ToolCardProps) {
  return (
    <li className={styles.card} data-section={section}>
      <div className={styles.picture}>
        {image && <img src={image} alt="" className={styles.screenshot} loading="lazy" />}
        <img src={`/images/products/${section}.png`} alt="" className={styles.logo} />
        {!image && (
          <span className={styles.missing}>
            <Icon name="placeholder" size={24} />
            <span>Image needed: {title} on a laptop</span>
          </span>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.label}>Beacon product</p>
        <h3 className={styles.title}>
          {title}
          {badge && <span className={styles.badge}>{badge}</span>}
        </h3>
        <div className={styles.text}>{children}</div>
        <div className={styles.actions}>
          {github ? (
            <a className={`${styles.button} ${styles.github}`} href={github} target="_blank" rel="noopener noreferrer">
              <span className={styles.githubMark} aria-hidden="true" />
              {/* On narrow cards only the mark shows; the name stays for screen readers */}
              <span className={styles.githubText}>
                GitHub<span aria-hidden="true"> →</span>
              </span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className={`${styles.button} ${styles.github} ${styles.linkMissing}`} title="Link needed">
              <span className={styles.githubMark} aria-hidden="true" />
              <span className={styles.githubText}>GitHub (link needed)</span>
            </span>
          )}
          <Link className={`${styles.button} ${styles.docs}`} to={pagesInSection(section)[0]?.path ?? "/"}>
            Documentation<span aria-hidden="true"> →</span>
            <span className="visually-hidden"> about {title}</span>
          </Link>
        </div>
      </div>
    </li>
  );
}
