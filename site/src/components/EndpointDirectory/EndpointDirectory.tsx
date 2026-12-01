import type { ReactNode } from "react";
import styles from "./EndpointDirectory.module.css";

/**
 * The API's endpoints, grouped by the query parameters they accept
 * (PI Querying the API, "List of Endpoints"):
 *
 * <EndpointDirectory>
 * <EndpointGroup title="…" description="…">
 * <Endpoints>
 * <Endpoint path="/api/g_variants">Genomic variant queries.</Endpoint>
 * </Endpoints>
 * </EndpointGroup>
 * </EndpointDirectory>
 */
export function EndpointDirectory({ children }: { children: ReactNode }) {
  return <div className={styles.directory}>{children}</div>;
}

type EndpointGroupProps = {
  title: string;
  description?: string;
  /** Takes the full width; its named <Endpoints> lists sit side by side. */
  wide?: boolean;
  children: ReactNode;
};

export function EndpointGroup({ title, description, wide, children }: EndpointGroupProps) {
  return (
    <section className={`${styles.group} ${wide ? styles.wide : ""}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}

/** A table of endpoints, optionally with a name above it (e.g. "Analyses"). */
export function Endpoints({ name, children }: { name?: string; children: ReactNode }) {
  return (
    <table className={`${styles.table} ${name ? styles.named : ""}`}>
      {name && <caption className={styles.name}>{name}</caption>}
      <tbody>{children}</tbody>
    </table>
  );
}

/** One endpoint; the text inside, if any, describes it. */
export function Endpoint({ path, children }: { path: string; children?: ReactNode }) {
  return (
    <tr>
      <th scope="row" className={styles.path}>
        <code>{path}</code>
      </th>
      {children && <td className={styles.what}>{children}</td>}
    </tr>
  );
}
