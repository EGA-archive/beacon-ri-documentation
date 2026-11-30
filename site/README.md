# Beacon documentation site (new)

The rebuilt documentation site. It replaces `docu-app/` page by page.

## Commands

Same commands as the old site:

| Command | What it does |
|---|---|
| `yarn install` | Install dependencies |
| `yarn start` | Run locally at http://localhost:3000 (if the port is busy: `yarn start --port 3003`) |
| `yarn build` | Type-check and build static files into `build/` |
| `yarn preview` | Serve the `build/` folder locally to check it |

## Adding a page

Add one `.mdx` file under `src/content/<section>/`. Nothing else needs editing:
the route, the sidebar entry and (later) the search entry are generated from it.

```mdx
---
title: Automated Deployment
section: reference-implementation
order: 2
---

Text in Markdown. Code blocks get a copy button automatically.
```

- `section` must be one of the ids in `src/content/sections.ts`.
- The URL is built from the section prefix and the file name:
  `reference-implementation/automated-deployment.mdx` → `/ri-automated-deployment`.
  Set `slug: /something` in the frontmatter to override it.

Components available in MDX: `<Callout>`, `<Card>`, `<CardGrid>`, `<Banner>`
(see `src/content/mdx-components.ts`).

## Styling rules

- Plain CSS: one CSS Module per component, no UI libraries.
- Every colour, size and spacing comes from `src/styles/tokens.css`. Never
  hard-code a hex value in a component.

## Hosting note for DevOps

`yarn build` produces static files in `build/`. Until pages are pre-rendered,
the server must send `index.html` for unknown paths so that URLs like
`/resources` work on reload (nginx: `try_files $uri /index.html;`).
