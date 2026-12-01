import type { ReactNode } from "react";
import styles from "./ProcessCards.module.css";

/** Numbered cards side by side with an arrow between them. Use with <ProcessCard>s. */
export function ProcessCards({ children }: { children: ReactNode }) {
  return <ol className={styles.cards}>{children}</ol>;
}

type ProcessCardProps = {
  /** Shown as "1. Clone the repository" (numbered automatically). */
  title: string;
  /** Any Markdown: text, lists, code blocks. */
  children: ReactNode;
};

export function ProcessCard({ title, children }: ProcessCardProps) {
  return (
    <li className={styles.card}>
      <p className={styles.title}>{title}</p>
      <div className={styles.body}>{children}</div>
    </li>
  );
}
