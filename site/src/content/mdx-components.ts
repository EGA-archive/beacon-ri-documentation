import type { MDXComponents } from "mdx/types";
import SmartLink from "../components/SmartLink/SmartLink";
import CodeBlock from "../components/CodeBlock/CodeBlock";
import Callout from "../components/Callout/Callout";
import Card from "../components/Card/Card";
import CardGrid from "../components/CardGrid/CardGrid";
import Banner from "../components/Banner/Banner";

/**
 * What MDX content can use.
 * - Lower-case keys replace the HTML that Markdown produces (links, code blocks).
 * - Capitalised keys are components authors can write as tags, e.g. <Callout>.
 */
export const mdxComponents: MDXComponents = {
  a: SmartLink,
  pre: CodeBlock,
  Callout,
  Card,
  CardGrid,
  Banner,
};
