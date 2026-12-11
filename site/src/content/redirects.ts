/**
 * Old URLs that moved, so links from other sites, bookmarks and old pages
 * keep working (docs/CLAUDE.md: "Existing URLs must keep working").
 *
 * - movedPages: an old page address → its new address. The #section, if any,
 *   comes along (and is checked against movedAnchors of the old page).
 * - movedAnchors: on an old page address, a #section that now lives on
 *   another page → that page. Works whether the old page still exists
 *   (/ui-configuration-file#login-settings) or moved (/ui-features-&-…).
 *
 * The site is static, so these redirects happen in the browser.
 */
export const movedPages: Record<string, string> = {
  // Beacon RI Tools v2 → Beacon Data Tools (renamed 2026-11-30)
  "/ri-tools-starting-guide": "/data-tools-installation-guide",
  "/ri-tools-configuration-file": "/data-tools-configuration-file",
  "/ri-tools-conversion-from-csv-to-bff": "/data-tools-conversion-from-csv-to-bff",
  "/ri-tools-conversion-from-vcf-to-bff": "/data-tools-conversion-from-vcf-to-bff",
  "/ri-tools-conversion-from-phenopackets-to-bff": "/data-tools-conversion-from-phenopackets-to-bff",
  "/ri-tools-common-errors": "/data-tools-common-errors",
  "/ri-tools-test-data": "/data-tools-test-data",
  "/ri-tools-managing-data": "/data-tools-managing-data",
  // Beacon Template UI: "Features & Functionality" split in two (2026-12-01)
  "/ui-features-&-functionality": "/ui-functionality",
  // Beacon Verifier: the two usage pages merged into "Using the Verifier" (2026-12-03)
  "/verifier-using-the-ui": "/verifier-using-the-verifier",
  "/verifier-using-from-command-line": "/verifier-using-the-verifier#using-the-verifier-from-the-command-line",
};

const PARAMETER_TABLES = "/ui-parameter-tables";
const RESULTS = "/ui-results-interpretation";
const SINGLE_VS_NETWORK = "/ui-single-beacon-vs-beacon-network";

export const movedAnchors: Record<string, Record<string, string>> = {
  // General Information was the start page until 2026-12-10; Beacon Overview is now at /
  "/": {
    "crg-beacon-documentation": "/general-information",
    "what-does-the-beacon-v2-production-implementation-provide": "/general-information",
    "collaborators": "/general-information",
  },
  // Beacon Template UI pages split on 2026-12-01
  "/ui-configuration-file": {
    "configuration-table-overview": PARAMETER_TABLES,
    "core-beacon-and-configuration-setting": PARAMETER_TABLES,
    "styling-and-branding-settings": PARAMETER_TABLES,
    "navigation-about-and-contact-settings": PARAMETER_TABLES,
    "download-settings": PARAMETER_TABLES,
    "cookie-banner-settings": PARAMETER_TABLES,
    "login-settings": PARAMETER_TABLES,
    "entry-types-common-filters-and-genomic-annotations-settings": PARAMETER_TABLES,
    "genomic-query-builder-settings": PARAMETER_TABLES,
    "login-and-environment-configurations": "/ui-oidc-login-setup",
    "single-beacon-and-beacon-network:-configuration-and-UI-differences": SINGLE_VS_NETWORK,
  },
  "/ui-features-&-functionality": {
    "single-beacon-vs-beacon-network": SINGLE_VS_NETWORK,
    "understanding-the-results-table": RESULTS,
    "dataset-details-and-expanded-results": RESULTS,
    "allele-frequency-results": RESULTS,
    "results-display-limits-and-downloads": RESULTS,
  },
  "/ui-deployment": {
    "updating-to-a-new-version": "/ui-update-your-btui-version",
  },
};

/** Where an old address now lives, or undefined if it hasn't moved. Keeps ?query and #section. */
export function redirectTarget(pathname: string, search: string, hash: string): string | undefined {
  const anchor = decodeURIComponent(hash.replace(/^#/, ""));
  const anchorPage = anchor ? movedAnchors[pathname]?.[anchor] : undefined;
  const page = anchorPage ?? movedPages[pathname];
  return page && page !== pathname ? `${page}${search}${hash}` : undefined;
}
