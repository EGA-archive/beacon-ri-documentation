import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { sections, type SectionId } from "../../content/sections";
import { pages, pagesInSection } from "../../content/pages";
import Icon from "../Icon/Icon";
import styles from "./Sidebar.module.css";

/** Sidebar navigation, generated from the content files. */
export default function Sidebar() {
  const { pathname } = useLocation();
  const currentSection = pages.find((p) => p.path === pathname)?.section.id;
  const [open, setOpen] = useState<SectionId | undefined>(currentSection);

  // Open the current page's section whenever the page changes.
  useEffect(() => setOpen(currentSection), [currentSection]);

  return (
    <nav className={styles.sidebar} aria-label="Documentation">
      <a href="https://www.crg.eu/" target="_blank" rel="noopener noreferrer" className={styles.logo}>
        <img src="/images/crg_logo_white.svg" alt="Centre for Genomic Regulation (opens in a new tab)" />
      </a>

      <ul className={styles.sections}>
        {sections.map((section) => {
          const sectionPages = pagesInSection(section.id);
          const isCurrent = section.id === currentSection;

          // Sections with no migrated pages yet: name only.
          if (sectionPages.length === 0) {
            return (
              <li key={section.id}>
                <span className={styles.sectionItem}>{section.name}</span>
              </li>
            );
          }

          // Single-page sections (e.g. Resources) link straight to their page.
          if (sectionPages.length === 1 && sectionPages[0].title === section.name) {
            return (
              <li key={section.id}>
                <Link
                  to={sectionPages[0].path}
                  className={`${styles.sectionItem} ${isCurrent ? styles.active : ""}`}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {section.name}
                </Link>
              </li>
            );
          }

          const isOpen = open === section.id;
          return (
            // data-section gives the section's pages its product colours.
            <li key={section.id} data-section={section.id}>
              <button
                type="button"
                className={`${styles.sectionItem} ${isCurrent ? styles.active : ""}`}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? undefined : section.id)}
              >
                {section.name}
                <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}>
                  <Icon name="chevron-right" size={16} />
                </span>
              </button>
              {isOpen && (
                <ul className={styles.pages}>
                  {sectionPages.map((page) => (
                    <li key={page.path}>
                      <NavLink
                        to={page.path}
                        className={({ isActive }) => `${styles.pageItem} ${isActive ? styles.pageActive : ""}`}
                      >
                        {page.title}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
