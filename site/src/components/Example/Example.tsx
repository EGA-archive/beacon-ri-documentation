import { useEffect, useRef, type ReactNode } from "react";
import Icon from "../Icon/Icon";
import styles from "./Example.module.css";

type ExampleProps = {
  /** e.g. "Beacon Range Query" */
  title: string;
  /** Open when the page loads: give it to the first example of each list. */
  open?: boolean;
  /** Image before the title, e.g. the green/red shield of a check's result. */
  icon?: string;
  /**
   * Anchor: the bar is then listed in "On this page", and opens when someone
   * follows a link to it (e.g. an old #value-error link).
   */
  id?: string;
  /** "error": a bar about an error, with the warning icon and the error colours. */
  tone?: "error";
  /** Markdown: usually one code block, plus any note about it. */
  children: ReactNode;
};

/**
 * A titled code example, closed until the reader opens it (design: PI
 * Querying the API, query examples). Use it wherever a page lists examples
 * with a title each. The first example of each list is open on page load:
 *
 * <Example title="Beacon Range Query" open>
 *
 * ```bash
 * curl …
 * ```
 *
 * </Example>
 */
export default function Example({ title, open, icon, id, tone, children }: ExampleProps) {
  const ref = useRef<HTMLDetailsElement>(null);

  // Open the bar when the page is opened at its anchor (the page then
  // scrolls to it), or when a link on the page jumps to it.
  useEffect(() => {
    if (!id) return;
    const isTarget = () => decodeURIComponent(location.hash.slice(1)) === id;
    if (isTarget() && ref.current) ref.current.open = true;
    const onJump = () => {
      if (isTarget() && ref.current) {
        ref.current.open = true;
        ref.current.scrollIntoView();
      }
    };
    window.addEventListener("hashchange", onJump);
    return () => window.removeEventListener("hashchange", onJump);
  }, [id]);

  return (
    <details
      ref={ref}
      id={id}
      data-toc={id ? title : undefined}
      className={`${styles.example} ${tone === "error" ? styles.error : ""}`}
      open={open}
    >
      <summary className={styles.summary}>
        <span className={styles.title}>
          {tone === "error" && (
            <span className={styles.errorIcon}>
              <Icon name="warning" />
            </span>
          )}
          {icon && <img src={icon} alt="" width={24} height={24} />}
          {title}
        </span>
        <span className={styles.chevron}>
          <Icon name="chevron-right" size={18} />
        </span>
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
