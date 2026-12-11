import { useEffect, useRef, useState } from "react";
import { productName, sectionResources, type Page } from "../../content/pages";
import { mdxComponents } from "../../content/mdx-components";
import Layout from "../Layout/Layout";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import IntroBanner, { DOCUMENTATION_ANCHOR } from "../IntroBanner/IntroBanner";
import OnThisPage, { type TocHeading } from "../OnThisPage/OnThisPage";
import { useSearchHighlight } from "../../search/useSearchHighlight";
import { useMovedAnchor } from "../Redirect/Redirect";
import styles from "./DocPage.module.css";

/**
 * Renders one content page inside the layout. Product introduction pages
 * (with a `banner` in their frontmatter) show the banner instead of the
 * breadcrumb and title. Pages with headings or banner links get the
 * "On this page" column.
 */
/** A heading's text without its decorative parts (e.g. a GET/POST badge). */
function visibleText(el: HTMLElement): string {
  const copy = el.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  return copy.textContent ?? "";
}

export default function DocPage({ page }: { page: Page }) {
  const { Content, title, section, banner, path, numbered, tocDepth } = page;
  // The product's name above the heading; sections without one may show their own name.
  const product =
    productName(section.id) ?? ("nameAbovePages" in section && section.nameAbovePages ? section.name : undefined);
  const articleRef = useRef<HTMLElement>(null);
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  // Words from a search result (?q=…) are highlighted in the product colour.
  useSearchHighlight(articleRef, path);
  // An old #section that moved to another page sends the reader there.
  useMovedAnchor();

  useEffect(() => {
    // "Introduction" exists in every section, so the tab also names the section.
    const parts = title === section.name ? [title] : [title, section.name];
    document.title = [...parts, "CRG Beacon Documentation"].join(" | ");
    // A new page starts at the top, unless the address points to a section
    // (e.g. an old link to /pi-configuration#test-mode): then go there.
    // Collapsible bars with that anchor have opened themselves by now.
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    // Wait for the fonts: they reflow the text above and would move the target.
    if (target) document.fonts.ready.then(() => requestAnimationFrame(() => target.scrollIntoView()));
    else window.scrollTo(0, 0);

    // The page's main (##) sections, as in the designs, plus component titles
    // marked data-toc (e.g. the Prerequisites box), in page order. A heading's
    // data-toc can give it a shorter label there. With tocDepth 3, the ###
    // headings too, nested under their section.
    const article = articleRef.current;
    const selector = ":scope > h2[id], [data-toc][id]" + (tocDepth === 3 ? ", :scope > h3[id]" : "");
    const found = article?.querySelectorAll<HTMLElement>(selector) ?? [];
    let n = 0;
    setHeadings(
      [...found].map((h) => {
        const text = (h.dataset.toc || visibleText(h)).replace(/\s+/g, " ").trim();
        const isTopLevel = h.parentElement === article;
        if (isTopLevel && h.tagName === "H3") return { id: h.id, text, level: 3 };
        // Numbered pages: "1. Cloning the repository" for each ## section.
        const isSection = isTopLevel && h.tagName === "H2";
        return { id: h.id, text: numbered && isSection ? `${++n}. ${text}` : text, level: 2 };
      }),
    );
  }, [path, title, section.name, numbered, tocDepth]);

  // A page's own Resources list wins (e.g. Template UI Introduction lists the
  // video); otherwise an introduction lists its banner buttons.
  const resources = Array.isArray(page.resources)
    ? page.resources
    : banner?.buttons ?? (page.resources === true ? sectionResources(section.id) : []);
  const hasToc = !page.landing && (headings.length > 0 || resources.length > 0);

  return (
    <Layout section={section.id} hero={banner && <IntroBanner page={page} />} fullWidth flush={page.landing} wide={page.wide}>
      {/* Every page keeps the text column, so all pages line up, with or
          without "On this page"; only card pages (wide: true) use the full width. */}
      {/* The home page (landing) runs edge to edge: its sections bring their own spacing. */}
      <div className={page.landing ? "" : `${styles.page} ${page.wide ? "" : styles.withToc}`}>
        <article
          className={`${styles.article} ${banner ? styles.intro : ""} ${numbered ? styles.numbered : ""}`}
          id={DOCUMENTATION_ANCHOR}
          ref={articleRef}
        >
          {!banner && !page.landing && (
            <>
              <Breadcrumb page={page} />
              {product && <p className={styles.product}>{product}</p>}
              <h1 className={styles.title}>
                {page.heading ?? title}
                {page.badge && <span className={styles.badge}>{page.badge}</span>}
              </h1>
            </>
          )}
          <Content components={mdxComponents} />
        </article>
        {hasToc && <OnThisPage headings={headings} resources={resources} />}
      </div>
    </Layout>
  );
}
