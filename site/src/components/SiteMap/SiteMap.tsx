import { useEffect } from "react";
import { Link } from "react-router-dom";
import { sections } from "../../content/sections";
import { pagesInSection, productName } from "../../content/pages";
import Card from "../Card/Card";
import CardGrid from "../CardGrid/CardGrid";
import Layout from "../Layout/Layout";
import styles from "./SiteMap.module.css";

/**
 * The Sitemap page (design: site-map-page.png). Built from the content files,
 * like the sidebar: a page added, renamed or deleted shows up here with no
 * change to this file. One card per section, in sidebar order; sections with
 * no pages yet are left out.
 */
export default function SiteMap() {
  useEffect(() => {
    document.title = "Sitemap | CRG Beacon Documentation";
    // Opened from the footer, the page would otherwise keep the scroll
    // position of the page before (as DocPage does for content pages).
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <h1 className={styles.title}>Sitemap</h1>
      <CardGrid>
        {sections.map((section) => {
          const sectionPages = pagesInSection(section.id);
          if (sectionPages.length === 0) return null;
          // A one-page section named like its page (Resources) needs no list.
          const listed = sectionPages.filter((p) => p.title !== section.name);
          return (
            <Card
              key={section.id}
              icon={section.icon}
              title={productName(section.id) ?? section.name}
              explore={sectionPages[0].path}
            >
              {listed.length > 0 && (
                <div className={styles.list}>
                  <ul className={styles.pages}>
                    {listed.map((page) => (
                      <li key={page.path}>
                        <Link className={styles.page} to={page.path}>
                          {page.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          );
        })}
      </CardGrid>
    </Layout>
  );
}
