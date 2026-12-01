import type { ReactNode } from "react";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Capabilities.module.css";

/** A row of capability cards. Use with <Capability>s. */
export function Capabilities({ children }: { children: ReactNode }) {
  return <ul className={styles.capabilities}>{children}</ul>;
}

type CapabilityProps = {
  title: string;
  /** Optional: cards without one (Admin UI Key Features) show only title and text. */
  icon?: IconName;
  /** Short text; **bold** text is shown large (e.g. "**400+** unit tests"). */
  children: ReactNode;
};

export function Capability({ title, icon, children }: CapabilityProps) {
  return (
    <li className={styles.card}>
      {icon && (
        <span className={styles.icon}>
          <Icon name={icon} />
        </span>
      )}
      <p className={styles.title}>{title}</p>
      <div className={styles.text}>{children}</div>
    </li>
  );
}
