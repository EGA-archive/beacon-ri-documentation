import type { ReactNode } from "react";
import MethodBadge from "../MethodBadge/MethodBadge";
import { CodeLabel } from "../CodeBlock/CodeBlock";
import styles from "./MethodCards.module.css";

/** Cards side by side, one per request method (design: PI Querying the API). */
export function MethodCards({ children }: { children: ReactNode }) {
  return <div className={styles.cards}>{children}</div>;
}

type MethodCardProps = {
  method: "GET" | "POST";
  title: string;
  /** The link at the bottom, to the method's section on the page, e.g. "#get-query-parameters". */
  href: string;
  linkText: string;
  /** Markdown: a list, then a code block (captioned "GET example" etc.). */
  children: ReactNode;
};

export function MethodCard({ method, title, href, linkText, children }: MethodCardProps) {
  return (
    <section className={styles.card}>
      <MethodBadge method={method} />
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.body}>
        <CodeLabel.Provider value={`${method} example`}>{children}</CodeLabel.Provider>
      </div>
      <a className={styles.link} href={href}>
        {linkText}
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
