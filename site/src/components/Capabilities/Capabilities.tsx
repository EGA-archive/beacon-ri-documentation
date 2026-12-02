import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon, { type IconName } from "../Icon/Icon";
import styles from "./Capabilities.module.css";

type CapabilitiesProps = {
  /** "center": centred titles and lists (design: Template UI Configuration File, parameter groups). */
  align?: "center";
  children: ReactNode;
};

/** A row of capability cards. Use with <Capability>s. */
export function Capabilities({ align, children }: CapabilitiesProps) {
  return (
    <ul
      className={`${styles.capabilities} ${
        align === "center" ? styles.center : ""
      }`}
    >
      {children}
    </ul>
  );
}

type CapabilityProps = {
  title: string;
  /** Optional: cards without one (Admin UI Key Features) show only title and text. */
  icon?: IconName;
  /** Short text; **bold** text is shown large (e.g. "**400+** unit tests"). */
  children: ReactNode;
  /** Makes the whole card a link, e.g. to the section it summarises ("/ui-parameter-tables#login-settings"). */
  to?: string;
};

export function Capability({ title, icon, children, to }: CapabilityProps) {
  const content = (
    <>
      {icon && (
        <span className={styles.icon}>
          <Icon name={icon} />
        </span>
      )}
      <p className={styles.title}>{title}</p>
      <div className={styles.text}>{children}</div>
    </>
  );
  return (
    <li className={`${styles.card} ${to ? styles.linked : ""}`}>
      {to ? (
        <Link className={styles.link} to={to}>
          {content}
        </Link>
      ) : (
        content
      )}
    </li>
  );
}
