import type { ReactNode } from "react";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Ecosystem.module.css";

type EcosystemProps = {
  /** The central component, shown on top across the full width. */
  title: string;
  description: string;
  /** <EcosystemItem>s, shown two per row underneath. */
  children: ReactNode;
};

/** A central component and the services around it. */
export function Ecosystem({ title, description, children }: EcosystemProps) {
  return (
    <div className={styles.ecosystem}>
      <div className={styles.hub}>
        <p className={styles.hubTitle}>{title}</p>
        <p className={styles.text}>{description}</p>
      </div>
      <ul className={styles.items}>{children}</ul>
    </div>
  );
}

type EcosystemItemProps = {
  title: string;
  /** Until the design's SVG is available, the placeholder icon is shown. */
  icon?: IconName;
  children: ReactNode;
};

export function EcosystemItem({ title, icon = "placeholder", children }: EcosystemItemProps) {
  return (
    <li className={styles.item}>
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <div>
        <p className={styles.itemTitle}>{title}</p>
        <p className={styles.text}>{children}</p>
      </div>
    </li>
  );
}
