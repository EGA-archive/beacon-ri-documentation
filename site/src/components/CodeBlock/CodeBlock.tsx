import { useRef, useState, type HTMLAttributes } from "react";
import copyIcon from "./copy-icon.svg";
import styles from "./CodeBlock.module.css";

/**
 * Used for every fenced code block in MDX. Looks like the old site's code
 * blocks and adds a copy button that copies exactly the text shown, so the
 * displayed and copied code can never differ.
 */
export default function CodeBlock({ children, ...rest }: HTMLAttributes<HTMLPreElement>) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    const text = preRef.current?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable (e.g. insecure context): leave the button as is.
    }
  }

  return (
    <div className={styles.wrapper}>
      <pre ref={preRef} className={styles.pre} {...rest}>
        {children}
      </pre>
      <button type="button" className={styles.copy} onClick={copy} aria-label="Copy code">
        {copied ? <span aria-live="polite">Copied!</span> : <img src={copyIcon} alt="" width={15} height={17} />}
      </button>
    </div>
  );
}
