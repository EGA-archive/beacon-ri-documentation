import type { ReactNode } from "react";
import Icon from "../Icon/Icon";
import styles from "./Flow.module.css";

type Tone = "blue" | "green";

/** A vertical diagram: boxes joined by downward arrows. Use with <FlowStep>s. */
export function Flow({ children }: { children: ReactNode }) {
  return <ol className={styles.flow}>{children}</ol>;
}

type FlowStepProps = {
  title: string;
  /** Box colour. */
  tone: Tone;
  /** The coloured icon tile exported from Figma: an image path in public/.
      Without it, a placeholder is shown. */
  icon?: string;
  /** Text next to the arrow below this step. */
  arrow?: string;
  /** The small line(s) under the title. */
  children?: ReactNode;
};

export function FlowStep({ title, tone, icon, arrow, children }: FlowStepProps) {
  return (
    <li className={styles.item}>
      <div className={`${styles.box} ${styles[tone]}`}>
        {icon ? (
          <img className={styles.tile} src={icon} alt="" />
        ) : (
          <span className={`${styles.tile} ${styles.missing}`}>
            <Icon name="placeholder" size={24} />
          </span>
        )}
        <div>
          <p className={styles.title}>{title}</p>
          {children && <p className={styles.note}>{children}</p>}
        </div>
      </div>
      <div className={styles.arrow} aria-hidden={!arrow}>
        {arrow && <span className={styles.arrowLabel}>{arrow}</span>}
      </div>
    </li>
  );
}
