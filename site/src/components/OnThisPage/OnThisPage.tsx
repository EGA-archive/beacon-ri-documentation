import type { BannerButton } from "../../content/pages";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./OnThisPage.module.css";
import { useActiveSection } from "./useActiveSection";

/** level 3: a ### heading, shown indented under its ## section. */
export type TocHeading = { id: string; text: string; level: 2 | 3 };

type OnThisPageProps = {
  headings: TocHeading[];
  /** Links from the intro banner's buttons, listed under "Resources". */
  resources?: BannerButton[];
};

/** The column beside the page: links to its sections, then its resources. */
export default function OnThisPage({ headings, resources = [] }: OnThisPageProps) {
  // The section being read is bold here, and its #id is in the URL.
  const active = useActiveSection(headings.map((h) => h.id));
  return (
    <aside className={styles.toc}>
      <div className={styles.inner}>
        {headings.length > 0 && (
          <nav aria-labelledby="on-this-page">
            <h2 id="on-this-page" className={styles.title}>
              On this page
            </h2>
            <ul className={styles.list}>
              {headings.map((h) => (
                <li key={h.id} className={h.level === 3 ? styles.sub : undefined}>
                  <a
                    className={styles.heading}
                    href={`#${h.id}`}
                    aria-current={h.id === active ? "location" : undefined}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {resources.length > 0 && (
          <section aria-labelledby="page-resources">
            <h2 id="page-resources" className={styles.title}>
              Resources
            </h2>
            <ul className={`${styles.list} ${styles.resources}`}>
              {resources.map((r, i) => (
                <li key={r.resource}>
                  {r.group && r.group !== resources[i - 1]?.group && <p className={styles.group}>{r.group}</p>}
                  {r.href?.startsWith("/") ? (
                    // A page of this site (design: Template UI Deployment, "Configuration File →")
                    <Link className={styles.resource} to={r.href}>
                      <Icon name="external-link" />
                      {r.resource}
                      <Icon name="arrow-right" size={14} />
                    </Link>
                  ) : r.href?.startsWith("#") ? (
                    // Something on this page, e.g. the Admin UI sign-up pop-up (#get-notified)
                    <a className={styles.resource} href={r.href}>
                      <Icon name="external-link" />
                      {r.resource}
                    </a>
                  ) : r.href ? (
                    <a className={styles.resource} href={r.href} target="_blank" rel="noopener noreferrer">
                      <Icon name="external-link" />
                      {r.resource}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className={`${styles.resource} ${styles.missing}`}>
                      <Icon name="external-link" />
                      {r.resource} (link needed)
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </aside>
  );
}
