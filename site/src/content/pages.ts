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
 *   numbered (optional) true: the page's ## sections are numbered 1, 2, 3…
 *            (in the text and in "On this page")
 *   tocDepth (optional) 3: "On this page" also lists the ### headings, nested
 *            under their ## section (default 2: ## sections only)
 *   heading  (optional) the page's main heading when it differs from the
 *            menu title (e.g. menu "CSV to BFF", heading "Conversion from CSV to BFF")
 *   badge    (optional) a small label beside the main heading, e.g. "Beta version"
 *   wide     (optional) true: full width, centred, for pages of cards (Resources);
 *            other pages keep the text column, with or without "On this page"
 *   resources (optional) "Resources" links beside the page, under "On this page":
 *            true for the section's (from its Introduction banner), or the
 *            page's own list of { label, href?, group? } (no href: "link needed"). Links with the same
 *            group are listed together under that label (e.g. "Dataset 1 links")
 *   banner   (optional) product introduction banner, shown above the page
 *            instead of the plain title. Fields:
 *              title        (required) product name, the page's main heading
 *              subtitle     bold line under the title
 *              description  sentence under the logo and title
 *              logo         image path in public/, e.g. /images/products/pi-api.png
 *              logoAlt      text for screen readers (defaults to "<title> logo")
 *              buttons      up to two: { label, href, resource }. The first is
 *                           the filled button. `resource` is the link's name in
 *                           the "Resources" list beside the page (defaults to
 *                           the label). Leave `href` out while the link is
 *                           missing: the button then shows "link needed".
 *              features     side panel: list of { text, icon }, icon being an
 *                           image path in public/ (a placeholder shows if missing)
 *              readMore     the link under the buttons: { label, href }.
 *                           Defaults to "Read the documentation", to the page's
 *                           content (e.g. { label: Explore key features, href: "#key-features" })
 */
export type BannerButton = { label: string; href?: string; resource: string; group?: string };

export type IntroBannerData = {
  title: string;
  subtitle?: string;
  description?: string;
  logo?: string;
  logoAlt?: string;
  buttons: BannerButton[];
  features: { text: string; icon?: string }[];
  readMore?: { label: string; href: string };
};

export type Page = {
  path: string;
  title: string;
  section: Section;
  order: number;
  numbered: boolean;
  tocDepth: 2 | 3;
  heading?: string;
  badge?: string;
  wide: boolean;
  /** The home page: full width, no breadcrumb, title or "On this page"; its content brings its own heading. */
  landing: boolean;
  /** true: the section's Resources; a list: the page's own. */
  resources: boolean | BannerButton[];
  banner?: IntroBannerData;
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

  const banner = fm.banner === undefined ? undefined : toBanner(fm.banner, fail);

  const numbered = fm.numbered === true;
  const tocDepth = fm.tocDepth === undefined || fm.tocDepth === 2 ? 2 : fm.tocDepth === 3 ? 3 : fail('"tocDepth" must be 2 or 3');

  const heading = typeof fm.heading === "string" ? fm.heading : undefined;
  const badge = typeof fm.badge === "string" ? fm.badge : undefined;
  const wide = fm.wide === true;
  const landing = fm.landing === true;
  const resources = toResources(fm.resources, fail);

  return { path, title, section, order, numbered, tocDepth, heading, badge, wide, landing, resources, banner, Content: mod.default };
}

function toResources(raw: unknown, fail: (msg: string) => never): boolean | BannerButton[] {
  if (raw === undefined || raw === false) return false;
  if (raw === true) return true;
  if (!Array.isArray(raw)) return fail('"resources" must be true or a list of { label, href }');
  return raw.map((r, i) => {
    const { label, href, group } = (r ?? {}) as Record<string, unknown>;
    if (typeof label !== "string") fail(`resources[${i}] needs a "label"`);
    // No href yet: the link shows "(link needed)", as elsewhere.
    if (href !== undefined && typeof href !== "string") fail(`resources[${i}].href must be text`);
    if (group !== undefined && typeof group !== "string") fail(`resources[${i}].group must be text`);
    return { label: label as string, href: href as string | undefined, resource: label as string, group: group as string | undefined };
  });
}

function toBanner(raw: unknown, fail: (msg: string) => never): IntroBannerData {
  const b = (raw ?? {}) as Record<string, unknown>;
  const text = (value: unknown, where: string) => {
    if (value !== undefined && typeof value !== "string") fail(`"${where}" must be text`);
    return value as string | undefined;
  };
  const list = (value: unknown, where: string) => {
    if (value === undefined) return [];
    if (!Array.isArray(value)) fail(`"${where}" must be a list`);
    return value as Record<string, unknown>[];
  };

  const title = text(b.title, "banner.title") ?? fail('"banner" needs a "title"');

  const buttons = list(b.buttons, "banner.buttons").map((btn) => {
    const label = text(btn?.label, "banner.buttons.label") ?? fail('every banner button needs a "label"');
    const href = text(btn.href, "banner.buttons.href");
    return { label, href, resource: text(btn.resource, "banner.buttons.resource") ?? label };
  });
  if (buttons.length > 2) fail('"banner.buttons" can have at most two buttons');

  const features = list(b.features, "banner.features").map((f) => ({
    text: text(f?.text, "banner.features.text") ?? fail('every item in "banner.features" needs a "text"'),
    icon: text(f.icon, "banner.features.icon"),
  }));

  let readMore: IntroBannerData["readMore"];
  if (b.readMore !== undefined) {
    const r = b.readMore as Record<string, unknown>;
    readMore = {
      label: text(r?.label, "banner.readMore.label") ?? fail('"banner.readMore" needs a "label"'),
      href: text(r.href, "banner.readMore.href") ?? fail('"banner.readMore" needs an "href"'),
    };
  }

  return {
    title,
    subtitle: text(b.subtitle, "banner.subtitle"),
    description: text(b.description, "banner.description"),
    logo: text(b.logo, "banner.logo"),
    logoAlt: text(b.logoAlt, "banner.logoAlt"),
    buttons,
    features,
    readMore,
  };
}

export const pages: Page[] = Object.entries(modules)
  .map(([file, mod]) => toPage(file, mod))
  .sort(
    (a, b) =>
      sections.indexOf(a.section) - sections.indexOf(b.section) || a.order - b.order,
  );

// Two files must never claim the same URL (/sitemap is the generated Sitemap page).
const seen = new Map<string, string>([["/sitemap", "Sitemap"]]);
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`Two pages use the URL ${p.path}: "${seen.get(p.path)}" and "${p.title}"`);
  seen.set(p.path, p.title);
}

export function pagesInSection(id: SectionId): Page[] {
  return pages.filter((p) => p.section.id === id);
}

/** The product's full name, from its Introduction banner (e.g. "Beacon Production Implementation API"). */
export function productName(id: SectionId): string | undefined {
  return pagesInSection(id).find((p) => p.banner)?.banner?.title;
}

/** The links of the section's Introduction banner (its "Resources"). */
export function sectionResources(id: SectionId): BannerButton[] {
  return pagesInSection(id).find((p) => p.banner)?.banner?.buttons ?? [];
}
