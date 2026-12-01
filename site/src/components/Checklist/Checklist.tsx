import type { ReactNode } from "react";
import { slugify } from "../Heading/Heading";
import styles from "./Checklist.module.css";

type ChecklistProps = {
  /** Box title, also listed in "On this page" (e.g. "Prerequisites"). */
  title: string;
  /** Anchor, to keep an old link working (e.g. "1.-prerequisites"); defaults to one made from the title. */
  id?: string;
  /** A Markdown list; every item gets a tick. */
  children: ReactNode;
};

/**
 * A box with a ticked list, e.g. the Prerequisites of a deployment. The tick
 * (Figma export, icons.ts "check") is drawn by CSS on each Markdown list item.
 */
export default function Checklist({ title, id, children }: ChecklistProps) {
  return (
    <section className={styles.checklist}>
      <h2 className={styles.title} id={id ?? slugify(title)} data-toc={title}>
        {title}
      </h2>
      <div className={styles.list}>{children}</div>
    </section>
  );
}
