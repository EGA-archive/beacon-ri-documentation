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
  /**
   * The anchor of the section this example belongs to (its heading's id): the
   * bar opens when someone jumps to that section, e.g. from a jump card or
   * "On this page", so they land on the open example (Phenopacket Examples).
   */
  openWith?: string;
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
export default function Example({ title, open, icon, id, openWith, tone, children }: ExampleProps) {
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

  // Open the bar when its section is jumped to. Clicks are watched too, so a
  // second click on the same link reopens it after the reader closed it (the
  // address doesn't change then, so there's no hashchange).
  useEffect(() => {
    if (!openWith) return;
    const openBar = () => {
      if (ref.current) ref.current.open = true;
    };
    if (decodeURIComponent(location.hash.slice(1)) === openWith) openBar();
    const onHash = () => decodeURIComponent(location.hash.slice(1)) === openWith && openBar();
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (link && decodeURIComponent(link.getAttribute("href")!.slice(1)) === openWith) openBar();
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [openWith]);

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
