import type { MDXContent } from "mdx/types";
import { sections, type Section, type SectionId } from "./sections";

/**
 * Collects every .mdx file under src/content/ and turns it into a page.
 * Routes and the sidebar are generated from this list: adding a page means
 * adding one .mdx file, nothing else.
 *
 * Frontmatter fields:
 *   title    (required) page name, used in sidebar, heading and browser tab
 *   section  (required) one of the ids in sections.ts
 *   order    (required) position within the section in the sidebar
 *   slug     (optional) overrides the generated URL, e.g. "/verifier"
 */
export type Page = {
  path: string;
  title: string;
  section: Section;
  order: number;
  Content: MDXContent;
};

type MdxModule = { default: MDXContent; frontmatter?: Record<string, unknown> };

const modules = import.meta.glob<MdxModule>("./**/*.mdx", { eager: true });

function toPage(file: string, mod: MdxModule): Page {
  const fm = mod.frontmatter ?? {};
  const fail = (msg: string): never => {
    throw new Error(`Content error in src/content/${file.slice(2)}: ${msg}`);
  };

  const title = typeof fm.title === "string" ? fm.title : fail('missing "title"');
  const order = typeof fm.order === "number" ? fm.order : fail('missing "order" (a number)');
  const section =
    sections.find((s) => s.id === fm.section) ??
    fail(`unknown "section: ${String(fm.section)}". Use one of: ${sections.map((s) => s.id).join(", ")}`);

  const fileName = file.split("/").pop()!.replace(/\.mdx$/, "");
  const generated = "/" + (section.prefix ? `${section.prefix}-` : "") + fileName;
  const path = typeof fm.slug === "string" ? fm.slug : generated;

  return { path, title, section, order, Content: mod.default };
}

export const pages: Page[] = Object.entries(modules)
  .map(([file, mod]) => toPage(file, mod))
  .sort(
    (a, b) =>
      sections.indexOf(a.section) - sections.indexOf(b.section) || a.order - b.order,
  );

// Two files must never claim the same URL.
const seen = new Map<string, string>();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`Two pages use the URL ${p.path}: "${seen.get(p.path)}" and "${p.title}"`);
  seen.set(p.path, p.title);
}

export function pagesInSection(id: SectionId): Page[] {
  return pages.filter((p) => p.section.id === id);
}
