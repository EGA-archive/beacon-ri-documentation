/**
 * The documentation sections, in sidebar order.
 *
 * - `id` is what a page writes in its frontmatter (`section: pi-api`) and what
 *   the layout sets as `data-section` (for the section's accent colour).
 * - `name` is the one name used everywhere: sidebar, breadcrumb, search.
 * - `prefix` builds the page URL: prefix "pi" + file "models.mdx" → /pi-models.
 *   An empty prefix gives /<file>.
 */
export const sections = [
  { id: "introduction", name: "Introduction", prefix: "" },
  { id: "pi-api", name: "Beacon PI API", prefix: "pi" },
  { id: "data-tools", name: "Beacon Data Tools", prefix: "data-tools" },
  { id: "template-ui", name: "Beacon Template UI", prefix: "ui" },
  { id: "verifier", name: "Beacon Verifier", prefix: "verifier" },
  { id: "admin-ui", name: "Beacon Admin UI", prefix: "admin-ui" },
  { id: "tutorials", name: "Tutorials", prefix: "" },
  { id: "reference-implementation", name: "Reference Implementation", prefix: "ri" },
  { id: "resources", name: "Resources", prefix: "" },
] as const;

export type Section = (typeof sections)[number];
export type SectionId = Section["id"];
