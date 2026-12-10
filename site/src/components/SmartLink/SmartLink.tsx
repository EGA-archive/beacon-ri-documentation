import type { AnchorHTMLAttributes } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./SmartLink.module.css";

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * Used for every Markdown link in MDX content.
 * - Internal links ("/ri-introduction") navigate without a page reload.
 * - External links open in a new tab and get an external-link icon.
 * - So do links to files the site serves as they are (site/public/files/, e.g.
 *   a PDF): they open the file, not a page of the site.
 * - A link with no address yet ([Label]()) shows "Label (link needed)".
 */
export default function SmartLink({ href = "", children, ...rest }: SmartLinkProps) {
  const isExternal = /^https?:\/\//.test(href) || href.startsWith("/files/");

  // [Label]() in MDX: the address isn't known yet.
  if (!href) {
    return (
      <span className={styles.missing} title="Link needed">
        {children} (link needed)
      </span>
    );
  }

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
