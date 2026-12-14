import type { MouseEvent, ReactNode } from "react";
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
  /** The link at the bottom, to the method's parameters on the page, e.g. "#get-query-parameters". */
  href: string;
  /** Where the GET / POST pill leads: the method's section on the page, e.g. "#pi-get-method" (team, 2026-12-11). */
  methodHref?: string;
  linkText: string;
  /** Markdown: a list, then a code block (captioned "GET example" etc.). */
  children: ReactNode;
};

/**
 * The whole card leads where its pill does (team, 2026-12-11). It can't be one
 * link (it holds a link and the code's copy button), so a click anywhere else
 * on it follows the pill's link; clicks on those, or that end a text selection
 * (copying part of the code), do their own thing. Keyboard users have the pill.
 */
function followPill(e: MouseEvent<HTMLElement>) {
  if ((e.target as Element).closest("a, button")) return;
  if (window.getSelection()?.toString()) return;
  e.currentTarget.querySelector<HTMLAnchorElement>(`.${styles.badgeLink}`)?.click();
}

export function MethodCard({ method, title, href, methodHref, linkText, children }: MethodCardProps) {
  return (
    <section
      className={`${styles.card} ${methodHref ? styles.clickable : ""}`}
      onClick={methodHref ? followPill : undefined}
    >
      {methodHref ? (
        <a className={`${styles.badgeLink} ${styles[method.toLowerCase()]}`} href={methodHref} aria-label={`${method} Method`}>
          <MethodBadge method={method} decorative />
        </a>
      ) : (
        <MethodBadge method={method} />
      )}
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
