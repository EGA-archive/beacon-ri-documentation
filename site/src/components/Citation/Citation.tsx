import type { ReactNode } from "react";
import styles from "./Citation.module.css";

type CitationProps = {
  id?: string;
  /** Small label, e.g. "Beacon reference". */
  eyebrow: string;
  /** <strong> words are Bold, the rest Light. */
  title: ReactNode;
  text: string;
  /** The paper: its title, its authors, and the journal and year. */
  paper: string;
  authors: string;
  journal: string;
  /** The paper's DOI link. */
  doi: string;
};

/**
 * "How to cite Beacon?": the request on the left, the reference in a white
 * box on the right, on a light orange band across the page (design: Beacon
 * Overview, section 6, 2026-12-10).
 */
export default function Citation({ id, eyebrow, title, text, paper, authors, journal, doi }: CitationProps) {
  return (
    <section id={id} className={styles.band}>
      <div className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
        <blockquote className={styles.reference}>
          <p className={styles.paper}>{paper}</p>
          <p className={styles.authors}>
            {authors} {journal}{" "}
            <a href={doi} target="_blank" rel="noopener noreferrer">
              DOI<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </blockquote>
      </div>
    </section>
  );
}
