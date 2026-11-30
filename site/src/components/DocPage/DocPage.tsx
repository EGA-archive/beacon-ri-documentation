import { useEffect } from "react";
import type { Page } from "../../content/pages";
import { mdxComponents } from "../../content/mdx-components";
import Layout from "../Layout/Layout";
import styles from "./DocPage.module.css";

/** Renders one content page: its title and its MDX body inside the layout. */
export default function DocPage({ page }: { page: Page }) {
  const { Content, title, section } = page;

  useEffect(() => {
    document.title = `${title} | Beacon documentation`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <Layout section={section.id}>
      <article className={styles.article}>
        <h1 className={styles.title}>{title}</h1>
        <Content components={mdxComponents} />
      </article>
    </Layout>
  );
}
