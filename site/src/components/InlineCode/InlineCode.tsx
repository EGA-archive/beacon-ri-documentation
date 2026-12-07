import { Fragment, type HTMLAttributes } from "react";

/**
 * A dotted config name, e.g. ui.genomicAnnotations.annotationCategories or
 * ui.commonFilters.filterLabels[category][].scopes (no spaces or line breaks).
 */
const DOTTED_NAME = /^[\w$-]+(\[[\w]*\])*(\.[\w${}-]+(\[[\w]*\])*)+$/;

/**
 * Inline code in the content (`…` in MDX). A dotted config name may wrap after
 * each dot, never inside a word, so tables with long names in a column don't
 * get wider than the page (Parameter Tables, 2026-12-03). Other code is left
 * as it is; code blocks are handled by CodeBlock.
 */
export default function InlineCode({ children, ...rest }: HTMLAttributes<HTMLElement>) {
  if (typeof children === "string" && DOTTED_NAME.test(children)) {
    const parts = children.split(".");
    return (
      <code {...rest}>
        {parts.map((part, i) => (
          <Fragment key={i}>
            {part}
            {i < parts.length - 1 && (
              <>
                .<wbr />
              </>
            )}
          </Fragment>
        ))}
      </code>
    );
  }
  return <code {...rest}>{children}</code>;
}
