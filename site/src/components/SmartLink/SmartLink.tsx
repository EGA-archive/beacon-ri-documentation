import type { AnchorHTMLAttributes } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./SmartLink.module.css";

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * Used for every Markdown link in MDX content.
 * - Internal links ("/ri-introduction") navigate without a page reload.
 * - External links open in a new tab and get an external-link icon.
 */
export default function SmartLink({ href = "", children, ...rest }: SmartLinkProps) {
  const isExternal = /^https?:\/\//.test(href);

  if (!isExternal) {
    if (href.startsWith("/")) return <Link to={href} {...rest}>{children}</Link>;
    return <a href={href} {...rest}>{children}</a>;
  }

  return (
    <a className={styles.external} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      <span>{children}</span>
      <span className={styles.icon}>
        <Icon name="external-link" />
      </span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
