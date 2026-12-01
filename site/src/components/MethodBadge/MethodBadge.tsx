import styles from "./MethodBadge.module.css";

type MethodBadgeProps = {
  method: "GET" | "POST";
  /** Hide it from screen readers when the text beside it already says the method (e.g. "GET Method"). */
  decorative?: boolean;
};

/** A coloured pill with an HTTP method (design: PI Querying the API). */
export default function MethodBadge({ method, decorative }: MethodBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[method.toLowerCase()]}`} aria-hidden={decorative || undefined}>
      {method}
    </span>
  );
}
