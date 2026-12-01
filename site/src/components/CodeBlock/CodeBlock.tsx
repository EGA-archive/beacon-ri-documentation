import { cloneElement, createContext, isValidElement, useContext, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { highlight } from "./highlight";
import copyIcon from "./copy-icon.svg";
import styles from "./CodeBlock.module.css";

/**
 * Used for every fenced code block in MDX. For a code block with a link in it
 * (fenced blocks can't have links), write it directly:
 *   <CodeBlock><code>git clone <a href="https://…" target="_blank" rel="noopener noreferrer">https://…</a></code></CodeBlock>
 * Looks like the old site's code
 * blocks and adds a copy button that copies exactly the text shown, so the
 * displayed and copied code can never differ.
 */
/**
 * A caption shown at the top of the code blocks inside, e.g. "GET example"
 * in a MethodCard. Not copied with the code.
 */
export const CodeLabel = createContext<string | undefined>(undefined);

/** Colours comments and values in a fenced block's <code> (see highlight.tsx). */
function coloured(children: ReactNode): ReactNode {
  if (!isValidElement<{ className?: string; children?: ReactNode }>(children)) return children;
  const { className, children: code } = children.props;
  if (typeof code !== "string") return children;
  const language = className?.match(/language-(\w+)/)?.[1];
  return cloneElement(children, {}, highlight(code, language, { comment: styles.comment, value: styles.value }));
}

export default function CodeBlock({ children, ...rest }: HTMLAttributes<HTMLPreElement>) {
  const label = useContext(CodeLabel);
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    const pre = preRef.current;
    const text = (pre?.querySelector("code") ?? pre)?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable (e.g. insecure context): leave the button as is.
    }
  }

  // ```error: an error message, in the error colours (design: Data Tools Common Errors)
  const isError =
    isValidElement<{ className?: string }>(children) && children.props.className === "language-error";

  return (
    <div className={`${styles.wrapper} ${isError ? styles.error : ""}`}>
      <pre ref={preRef} className={styles.pre} {...rest}>
        {label && <span className={styles.label}>{label}</span>}
        {coloured(children)}
      </pre>
      <button type="button" className={styles.copy} onClick={copy} aria-label="Copy code">
        {copied ? <span aria-live="polite">Copied!</span> : <img src={copyIcon} alt="" width={15} height={17} />}
      </button>
    </div>
  );
}
