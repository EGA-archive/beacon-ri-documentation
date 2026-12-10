/**
 * The documentation sections, in sidebar order.
 *
 * - `id` is what a page writes in its frontmatter (`section: pi-api`) and what
 *   the layout sets as `data-section` (for the section's accent colour).
 * - `name` is the one name used everywhere: sidebar, breadcrumb, search.
 * - `prefix` builds the page URL: prefix "pi" + file "models.mdx" → /pi-models.
 *   An empty prefix gives /<file>.
 * - `icon` is the section's icon on the Sitemap page (placeholder until the
 *   design's SVG exists).
 * - `nameAbovePages`: a section without an Introduction banner (so no product
 *   name) still shows its name above each page's heading, as in its design.
 */
export const sections = [
  { id: "introduction", name: "Home", prefix: "", icon: "beacon-project" },
  // Menu colours only (tokens.css); its pages keep the default blue. Icon from the design (2026-12-09).
  // "Data Models" above the page heading: design, Other Data Model Integrations (2026-12-10).
  { id: "data-models", name: "Data Models", prefix: "data-models", icon: "data-models", nameAbovePages: true },
  { id: "pi-api", name: "Beacon PI API", prefix: "pi", icon: "pi-api" },
  { id: "data-tools", name: "Beacon Data Tools", prefix: "data-tools", icon: "data-tools" },
  { id: "template-ui", name: "Beacon Template UI", prefix: "ui", icon: "template-ui" },
  { id: "verifier", name: "Beacon Verifier", prefix: "verifier", icon: "verifier" },
  { id: "admin-ui", name: "Beacon Admin UI", prefix: "admin-ui", icon: "admin-ui" },
  { id: "tutorials", name: "Tutorials", prefix: "", icon: "tutorials" },
  { id: "reference-implementation", name: "Reference Implementation", prefix: "ri", icon: "reference-implementation" },
  { id: "resources", name: "Resources", prefix: "", icon: "other-resources" },
] as const;

export type Section = (typeof sections)[number];
export type SectionId = Section["id"];
