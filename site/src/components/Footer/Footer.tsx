import { Link } from "react-router-dom";
import { sections } from "../../content/sections";
import { pagesInSection, productName } from "../../content/pages";
import { CONTACT, REGISTER_BEACON } from "../../content/contact";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Footer.module.css";

type FooterLink = { label: string; href?: string };

/** Links not known yet have no href: they show "(link needed)", as elsewhere. */
const SPEC: FooterLink[] = [
  { label: "GA4GH Beacon v2 specification", href: "https://docs.genomebeacons.org/" },
  { label: "Visit GA4GH website", href: "https://www.ga4gh.org/product/beacon/" },
];

const EXPLORE: FooterLink[] = [
  { label: "EGA website", href: "https://ega-archive.org/" },
  { label: "Single Beacon Demo", href: "https://elixir-single-beacon-demo.ega-archive.org/" },
  { label: "Beacon Network Demo", href: "https://impact-beacon-network-demo.ega-archive.org/" },
  { label: "EGA Github", href: "https://github.com/EGA-archive" },
];

const SOCIAL: (FooterLink & { icon: IconName })[] = [
  { label: "Website", icon: "website", href: "https://ega-archive.org/" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/european-genome-phenome-archive-ega" },
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@EGAarchive" },
  { label: "X", icon: "x", href: "https://x.com/EGAarchive" },
];

/**
 * "Beacon Toolkit": every product section (one with an Introduction banner),
 * in menu order, so a new product appears here by itself.
 */
const toolkit = sections
  .filter((s) => productName(s.id))
  .map((s) => ({ label: s.name, href: pagesInSection(s.id)[0].path }));

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function FooterAnchor({ label, href, className }: FooterLink & { className?: string }) {
  if (!href) {
    return (
      <span className={`${className ?? ""} ${styles.missing}`} title="Link needed">
        {label} (link needed)
      </span>
    );
  }
  // An email address opens the mail app, not a new tab.
  if (href.startsWith("mailto:")) {
    return (
      <a className={className} href={href}>
        {label}
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link className={className} to={href}>
        {label}
      </Link>
    );
  }
  return (
    <a className={className} href={href} {...external}>
      {label}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav className={styles.column} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.label}>
            <FooterAnchor {...link} className={styles.link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The site footer (design: footer screenshot, 2026-12-01). */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logos}>
            <a href="https://www.crg.eu/" {...external}>
              <img src="/images/crg_logo_white.svg" alt="Centre for Genomic Regulation (opens in a new tab)" />
            </a>
            <a href="https://ega-archive.org/" {...external}>
              <img
                className={styles.ega}
                src="/images/ega_logo_white.png"
                alt="European Genome-Phenome Archive (opens in a new tab)"
              />
            </a>
          </div>
          <p className={styles.follow}>Follow us!</p>
          <ul className={styles.social}>
            {SOCIAL.map(({ label, href, icon }) => (
              <li key={label}>
                {href ? (
                  <a className={styles.socialLink} href={href} {...external}>
                    <Icon name={icon} />
                    <span className="visually-hidden">{label} (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className={`${styles.socialLink} ${styles.missing}`} title={`${label}: link needed`}>
                    <Icon name={icon} />
                    <span className="visually-hidden">{label} (link needed)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <Column title="Beacon v2 Spec" links={SPEC} />
        <Column title="Explore" links={EXPLORE} />
        <Column title="Beacon Toolkit" links={toolkit} />

        <div className={`${styles.column} ${styles.involved}`}>
          <h2 className={styles.title}>Get involved</h2>
          <FooterAnchor {...REGISTER_BEACON} className={`${styles.button} ${styles.primary}`} />
          <FooterAnchor {...CONTACT} className={`${styles.button} ${styles.secondary}`} />
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>©{new Date().getFullYear()} EGA. All rights reserved</p>
        <ul className={styles.legal}>
          <li>
            <FooterAnchor label="Sitemap" href="/sitemap" className={styles.legalLink} />
          </li>
          <li>
            <FooterAnchor label="Resources" href="/resources" className={styles.legalLink} />
          </li>
          <li>
            <FooterAnchor label="Terms & Conditions" href="https://ega-archive.org/legal-notice/" className={styles.legalLink} />
          </li>
        </ul>
      </div>
    </footer>
  );
}
