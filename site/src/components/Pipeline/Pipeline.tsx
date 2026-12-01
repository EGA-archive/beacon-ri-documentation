import type { ReactNode } from "react";
import styles from "./Pipeline.module.css";

/**
 * Input → Processes → Output diagram (design: Data Tools introduction,
 * "How Beacon Data Tools works"):
 *
 * <Pipeline>
 * <PipelineColumn tone="input" title="Input">
 * <PipelineItem icon="/images/…svg" title="Genomic Data (VCF)" />
 * <PipelineJoin>AND/OR</PipelineJoin>
 * …
 * </PipelineColumn>
 * …
 * <PipelineNote>**Beacon Friendly Format (BFF)** is …</PipelineNote>
 * </Pipeline>
 */
export function Pipeline({ children }: { children: ReactNode }) {
  return <div className={styles.pipeline}>{children}</div>;
}

type PipelineColumnProps = {
  tone: "input" | "process" | "output";
  title: string;
  /** Its items side by side (e.g. a <PipelineStack> next to the tool box). */
  sideBySide?: boolean;
  children: ReactNode;
};

export function PipelineColumn({ tone, title, sideBySide, children }: PipelineColumnProps) {
  return (
    <section className={`${styles.column} ${styles[tone]}`}>
      <h3 className={styles.columnTitle}>{title}</h3>
      <div className={`${styles.body} ${sideBySide ? styles.sideBySide : ""}`}>{children}</div>
    </section>
  );
}

/** Items stacked on top of each other inside a side-by-side column. */
export function PipelineStack({ children }: { children: ReactNode }) {
  return <div className={styles.stack}>{children}</div>;
}

type PipelineItemProps = {
  title: string;
  /** Image path in public/ (Figma export, with its own colours). */
  icon?: string;
  /** Small label above the title, e.g. "Optional". */
  badge?: string;
  /** "strong": highlighted box; "tool": the grey box with the product logo. */
  variant?: "strong" | "tool";
  /** Logo shown at the top of a "tool" box. */
  logo?: string;
  logoAlt?: string;
  /** Markdown list of details (optional). */
  children?: ReactNode;
};

export function PipelineItem({ title, icon, badge, variant, logo, logoAlt = "", children }: PipelineItemProps) {
  return (
    <div className={`${styles.item} ${variant ? styles[variant] : ""}`}>
      {logo && <img className={styles.logo} src={logo} alt={logoAlt} />}
      {badge && <span className={styles.badge}>{badge}</span>}
      <div className={styles.itemMain}>
        {icon && <img className={styles.icon} src={icon} alt="" width={24} height={24} />}
        <div>
          <p className={styles.itemTitle}>{title}</p>
          {children && <div className={styles.details}>{children}</div>}
        </div>
      </div>
    </div>
  );
}

/** A word between two items, e.g. "AND/OR". */
export function PipelineJoin({ children }: { children: ReactNode }) {
  return <p className={styles.join}>{children}</p>;
}

/** The line under the diagram. */
export function PipelineNote({ children }: { children: ReactNode }) {
  return <div className={styles.note}>{children}</div>;
}
