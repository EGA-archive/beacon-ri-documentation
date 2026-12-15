import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";

export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        // Turns the `---` block at the top of each .mdx file into an exported
        // `frontmatter` object (title, section, order).
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
      }),
    },
    react({ include: /\.(mdx|tsx?)$/ }),
  ],
  // Same port and output folder as the old Create React App site (docu-app),
  // so the commands and the build output look the same to DevOps.
  // Vite answers only to hostnames it knows (old CRA answered to any): allow
  // our domains and all their subdomains (test and live servers, DevOps
  // 2026-12-16: "beacon-network-test.ega-archive.org is not allowed").
  server: { port: 3000, allowedHosts: [".ega-archive.org", ".genomebeacons.org"] },
  preview: { port: 3000, allowedHosts: [".ega-archive.org", ".genomebeacons.org"] },
  build: { outDir: "build" },
});
