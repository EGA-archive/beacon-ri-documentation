import { Children, isValidElement, type ReactNode } from "react";

/** The plain text inside a heading, e.g. "How **Beacon PI** works" → "How Beacon PI works". */
export function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) =>
      typeof child === "string" || typeof child === "number"
        ? String(child)
        : isValidElement<{ children?: ReactNode }>(child)
          ? textOf(child.props.children)
          : "",
    )
    .join("");
}

/** "How Beacon PI works" → "how-beacon-pi-works" */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

type HeadingProps = { children?: ReactNode };

/** Markdown ## and ### headings, with an id so "On this page" can link to them. */
export function H2({ children }: HeadingProps) {
  return <h2 id={slugify(textOf(children))}>{children}</h2>;
}

export function H3({ children }: HeadingProps) {
  return <h3 id={slugify(textOf(children))}>{children}</h3>;
}

type AnchoredHeadingProps = {
  level: 2 | 3 | 4;
  id: string;
  /** A different label for "On this page" (e.g. heading "Convert VCF to BFF", label "Convert variant and case level data"). */
  toc?: string;
  children: ReactNode;
};

/**
 * A heading with a fixed anchor, to keep an old link working when the
 * automatic one (from the text) would differ:
 * <Heading level={2} id="managing-dataset-permissions">Dataset Permissions</Heading>
 */
export function Heading({ level, id, toc, children }: AnchoredHeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} data-toc={toc}>
      {children}
    </Tag>
  );
}
