import type { Page } from "../../content/pages";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import Icon from "../Icon/Icon";
import styles from "./IntroBanner.module.css";

const isExternal = (href: string) => /^https?:/.test(href);
const linkTarget = (href: string) =>
  isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Where "Read the documentation" scrolls to: the start of the page content. */
export const DOCUMENTATION_ANCHOR = "documentation";

/**
 * The banner at the top of a product's Introduction page: breadcrumb, logo,
 * title, subtitle, description, buttons and a side panel of key features.
 * Its colours come from the section (--accent, --accent-light).
 */
export default function IntroBanner({ page }: { page: Page }) {
  const banner = page.banner!;

  return (
    <header className={styles.banner}>
      <div className={styles.inner}>
        <div className={styles.main}>
          <Breadcrumb page={page} />

          <div className={styles.heading}>
            {banner.logo && (
              <img className={styles.logo} src={banner.logo} alt={banner.logoAlt ?? `${banner.title} logo`} />
            )}
            <div>
              <h1 className={styles.title}>{banner.title}</h1>
              {banner.subtitle && <p className={styles.subtitle}>{banner.subtitle}</p>}
            </div>
          </div>

          {banner.description && <p className={styles.description}>{banner.description}</p>}

          {banner.buttons.length > 0 && (
            <div className={styles.actions}>
              {banner.buttons.map((button, i) => {
                const kind = i === 0 ? styles.primary : styles.secondary;
                // Link not known yet: show the button, clearly marked, so it isn't forgotten.
                if (!button.href) {
                  return (
                    <span key={button.label} className={`${styles.button} ${kind} ${styles.missing}`} title="Link needed">
                      {button.label} (link needed)
                    </span>
                  );
                }
                return (
                  <a key={button.label} className={`${styles.button} ${kind}`} href={button.href} {...linkTarget(button.href)}>
                    {button.label}
                    {isExternal(button.href) && <span className="visually-hidden"> (opens in a new tab)</span>}
                  </a>
                );
              })}
            </div>
          )}

          <a className={styles.readDocs} href={banner.readMore?.href ?? `#${DOCUMENTATION_ANCHOR}`}>
            {banner.readMore?.label ?? "Read the documentation"}<span className={styles.arrow} aria-hidden="true">↓</span>
          </a>
        </div>

        {banner.features.length > 0 && (
          <ul className={styles.features} aria-label={`${banner.title}: key features`}>
            {banner.features.map((feature) => (
              <li key={feature.text} className={styles.feature}>
                <span className={styles.featureIcon}>
                  {feature.icon ? <img src={feature.icon} alt="" /> : <Icon name="placeholder" size={29} />}
                </span>
                <span className={styles.featureText}>{feature.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
