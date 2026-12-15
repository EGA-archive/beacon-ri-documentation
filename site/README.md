# Beacon documentation site (new)

The rebuilt documentation site. It replaced the old `docu-app/`, which was
removed on 2026-12-07 once every page had moved (the old site is in git history).

## Commands

Same commands as the old site:

| Command | What it does |
|---|---|
| `yarn install` | Install dependencies |
| `yarn start` | Build the site and serve the finished files at http://localhost:3000 (what the servers run: no live-reload WebSocket, which the test server can't pass through) |
| `yarn dev` | Run locally while editing, at http://localhost:3000: the page updates as you save (if the port is busy: `yarn dev --port 3003`) |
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

### Product introduction pages

Each product section starts with an `introduction.mdx` (order `0`) that has a
`banner` in its frontmatter. The banner replaces the breadcrumb and title and
uses the section's product colours. All banner fields except `title` are
optional (see `src/content/pi-api/introduction.mdx` for a full example):

```yaml
banner:
  title: Beacon Production Implementation API
  subtitle: One bold sentence.
  description: One or two plain sentences.
  logo: /images/products/pi-api.png   # put the file in public/images/products/
  buttons:                             # up to two; the first is the filled one
    - label: View on GitHub            # button text (shown in capitals)
      resource: Beacon PI Github       # name in the "Resources" list beside the page
      href: https://github.com/EGA-archive/beacon2-pi-api
    - label: Open API example
      resource: Beacon PI Example
      # no href yet: the button shows "(link needed)"
  features:                            # side panel
    - text: Secure by design
      icon: /images/products/pi-api/secure-by-design.svg
  readMore:                            # the link under the buttons; default
    label: Explore key features        # "Read the documentation", to the content
    href: "#key-features"
```

Old addresses that moved are redirected in the browser: add them to
`src/content/redirects.ts` (`movedPages`, `movedAnchors`).

Docker (same setup as the old docu-app): `docker compose up --build` at the
repository root builds `site/Dockerfile` and serves the site at
http://localhost:3002 (`yarn start --host` inside the container, port 3000: the
finished build, so rebuild after an edit, or use `yarn dev` outside Docker).

Search (`src/components/Search/`, `src/search/`) needs no setup: the first
time someone uses it, each page is rendered to text in the browser and cut
into sections (no extra library, loaded only when used). A result opens with
`?q=` in the address; the page then highlights the words
(`useSearchHighlight`, CSS Custom Highlight API). "Contact us" under the
results and in the footer comes from `src/content/contact.ts`.

The footer (`src/components/Footer/`) is on every page. Its "Beacon Toolkit"
column lists every section with an Introduction banner, so a new product
appears there by itself; its other links are in `Footer.tsx`. A link with no
`href` shows "(link needed)".

The Sitemap page (`/sitemap`, `src/components/SiteMap/`) is built from the
content files, like the sidebar: adding, renaming or deleting a page updates it
with no other change. Each section's icon there is `icon` in
`src/content/sections.ts`.

Every page with `##`/`###` headings gets an "On this page" column listing them;
intro pages also list their button links there under "Resources".

A product's colours (main, light, dark) are set once in `src/styles/tokens.css`
under `[data-section="<id>"]`.

`<Callout tone="warning">` and `<SectionHeading tone="warning">` are for
security warnings (site-wide warning colours, see docs/design-patterns.md).
`<Callout title="Coming Soon!" image="/images/…svg">` is a note with a heading,
a border and its own image in place of the note icon (Admin UI Introduction).

Components available in MDX (see `src/content/mdx-components.ts`, and
`src/content/pi-api/introduction.mdx` for examples):
`<Callout>`, `<Card>`, `<CardGrid>`, `<Banner>`, `<Columns>`/`<Column>`,
`<Flow>`/`<FlowStep>` (diagram), `<Pipeline>` with `<PipelineColumn>`,
`<PipelineStack>`, `<PipelineItem>`, `<PipelineJoin>`, `<PipelineNote>`
(Input → Processes → Output diagram, see
`src/content/data-tools/introduction.mdx`), `<Ecosystem>`/`<EcosystemItem>`,
`<Capabilities>`/`<Capability>` (four cards per row, title and text; `icon`
optional, see `src/content/admin-ui/introduction.mdx`), `<ExploreLinks>`, `<Checklist>` (Prerequisites box),
`<ProcessCards>`/`<ProcessCard>`, `<LinkCards>`/`<LinkCard>` (next steps;
`columns={3}` for three per row),
`<StepsOverview>`/`<Step>`, `<JumpCards>`/`<JumpCard>`, `<SectionHeading>`
(heading with an icon), `<Heading level id>` (keeps an old anchor),
`<Video youtube title>` (embedded YouTube video), `<ModeCards stack?>`/`<ModeCard mode>` (Single Beacon vs Beacon Network cards; `stack` puts them one under the other), `<ModeLabel mode>` (the coloured mode pill on its own), `<ProductTeaser section logo logoAlt title badge? href linkLabel>` (a box pointing to a related product, in that product's colours; e.g. the Admin UI "Coming Soon!" box at the end of the PI Introduction; `linkHref` sends the text link elsewhere, e.g. the sign-up form), `<Releases>`/`<Release version title href? latest?>` (release timeline with version badges; no `href` shows "link needed"), Images: every Markdown image is zoomable automatically (`ZoomImage`, no tag needed; its alt text becomes the caption when enlarged). `<MarkedImage src alt marks>` + `<Marker n>` (numbered highlights on a screenshot and the matching numbers in the text), `<StepsOverview numberPrefix="Step">` ("Step 1. …" instead of "1. …"), `<LogoGrid>` (a row of partner logos, 50px high; General Information "Collaborators"), `<SignupDialog />` (the "Stay updated with Beacon" Mailchimp form in a pop-up that opens from any link to `#get-notified`; list settings and topics in `src/content/signup.ts`), `<Ticks>` (ticked list without a box), `<Example title>` (a titled code example or output, closed until opened:
use it for every such example; `icon` adds an image before the title), `<MethodBadge>` (GET/POST pill), `<MethodCards>`/`<MethodCard>` and
`<EndpointDirectory>`/`<EndpointGroup>`/`<Endpoints>`/`<Endpoint>` (both in
`src/content/pi-api/querying-the-api.mdx`).
`src/content/pi-api/automated-deployment.mdx` shows most of them.

- Inline code (`` `x` ``) is bold dark green, like the old site.
- `numbered: true` in the frontmatter numbers the page's `##` sections.
`wide: true` gives a page of cards the full width (Resources); every other
page keeps the text column.
- `tocDepth: 3` in the frontmatter also lists the `###` headings in
  "On this page", indented under their section.
- `heading:` sets the page's main heading when it differs from its menu
  title (e.g. menu "CSV to BFF", heading "Conversion from CSV to BFF").
- `resources:` adds "Resources" links beside the page: `true` for the
  section's (from its Introduction banner), or a list of `{ label, href }`.
- Regular pages show the product name (from the section's Introduction
  banner) above the page title automatically.
- Tables: write a plain JSX `<table>` (Markdown tables are not enabled).

## Styling rules

- Plain CSS: one CSS Module per component, no UI libraries.
- Every colour, size and spacing comes from `src/styles/tokens.css`. Never
  hard-code a hex value in a component.

## Google Search Console

`public/google4ed23f51e4252872.html` verifies the site in Google Search Console
(added 2026-12-03, for https://beacon-documentation-demo.ega-archive.org/).
Don't delete, rename or edit it: Google re-checks it, and the site becomes
unverified without it.

## Hosting note for DevOps

`yarn build` produces static files in `build/`. Until pages are pre-rendered,
the server must send `index.html` for unknown paths so that URLs like
`/resources` work on reload (nginx: `try_files $uri /index.html;`).
