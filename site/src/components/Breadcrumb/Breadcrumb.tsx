import { Fragment } from "react";
import { Link } from "react-router-dom";
import { pagesInSection, type Page } from "../../content/pages";
import Icon from "../Icon/Icon";
import styles from "./Breadcrumb.module.css";

/**
 * "Documentation › Section › Page", generated from the page's section and
 * title. The section links to its first page (its Introduction).
 */
export default function Breadcrumb({ page }: { page: Page }) {
  const trail: { label: string; to: string }[] = [{ label: "Documentation", to: "/" }];
  const firstInSection = pagesInSection(page.section.id)[0];
  // Skip the section when it would repeat the page (e.g. Resources) or the home page.
  if (page.section.name !== page.title && firstInSection && firstInSection.path !== "/") {
    trail.push({ label: page.section.name, to: firstInSection.path });
  }

  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.breadcrumb}>
        {trail.map((step, i) => (
          <Fragment key={step.to + step.label}>
            <li>
              <Link to={step.to} className={styles.link}>
                {step.label}
              </Link>
            </li>
            <li aria-hidden="true" className={styles.separator}>
              <Icon name={i === trail.length - 1 ? "breadcrumb-arrow-bold" : "breadcrumb-arrow"} />
            </li>
          </Fragment>
        ))}
        <li aria-current="page" className={styles.current}>
          {page.title}
        </li>
      </ol>
    </nav>
  );
}
