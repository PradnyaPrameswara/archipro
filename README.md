# Archipro

Website for an architecture studio: home page variants, services, portfolio,
blog, team and contact pages.

**Live preview:** https://pradnyaprameswara.github.io/archipro/

Archipro is an example studio: its team, projects, client quotes and contact
details are fictional, and the photographs need a licence before commercial use.
Edit contact details and social links in `src/lib/studio.ts`. The remaining
steps are in [docs/release-readiness.md](docs/release-readiness.md).

## Stack

| Part | Choice |
| --- | --- |
| Framework | Astro 7, prerendered pages, Node adapter for the form endpoints |
| Language | TypeScript, strict |
| Interactive parts | React 19 islands |
| Components | shadcn/ui (`ui-sdk-nova`) on UI SDK |
| Styling | Tailwind CSS 4, tokens in `src/styles/global.css` |
| Motion | GSAP with ScrollTrigger |
| Fonts | Sofia Sans and Sofia Sans Condensed, bundled by Astro |

## Get started

Use Node 22.18 or newer.

```sh
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 4321 |
| `npm run build` | Production build in `dist/` |
| `node dist/server/entry.mjs` | Serve the production build, form endpoints included |
| `npm run lint` | oxlint with the vendored anti-slop rules |
| `npm run typecheck` | Strict type-check of `.astro`, `.ts` and `.tsx` files |
| `npm run check:site -- --require-build` | Broken links, unused assets, filler copy, legacy code |
| `npm run test:forms` | Form endpoint contract |
| `npm run test:browser` | Menus, tabs and accordion against a server on port 4321 |

Run `npx playwright install chromium` once before `test:browser`.

## Project layout

```text
.github/workflows/   verify (pull requests and main), GitHub Pages deployment
docs/                form delivery and release notes
public/assets/       WebP photographs, SVG logos and icons
scripts/             site and form configuration checks
src/
  components/
    home/            compositions of the three home pages
    islands/         React islands
    sections/        page sections shared by several pages
    site/            header, footer, links, images, buttons
    ui/              shadcn/ui primitives
  content/           Markdown: services, portfolio, posts, categories, team
  directives/        client:interaction, the custom hydration directive
  hooks/             React hooks
  layouts/           document head, header and footer
  lib/               helpers and shared data
  pages/             routes; pages/api holds the form endpoints
  scripts/           page motion
  server/            request parsing and delivery for the form endpoints
  styles/            design tokens and base styles
tests/               form contract and browser tests
tools/oxlint/        vendored anti-slop lint plugin
```

## Deployment

`.github/workflows/deploy-pages.yml` publishes `dist/client` on every push to
`main`. It reads the site URL and subpath from the Pages settings, so a custom
domain needs no code change. To build the same output locally:

```sh
SITE_URL=https://pradnyaprameswara.github.io BASE_PATH=/archipro npm run build
```

GitHub Pages cannot run the form endpoints, so forms there show their error
message. Hosting that runs Node needs `FORM_WEBHOOK_URL` and
`FORM_WEBHOOK_TOKEN`; see [form delivery](docs/form-delivery.md) and
[release readiness](docs/release-readiness.md).

## Conventions

- Write links and asset paths from the root and pass them through `withBase` in
  `src/lib/url.ts`. `Link`, `SiteButton`, `Img` and the cards already do, and
  Markdown is handled in `astro.config.ts`.
- Photographs are WebP in `public/assets/img`, rendered with `Img.astro`. When a
  `name-960.webp` file sits next to `name.webp`, it is added to `srcset`.
- Motion is opt-in: add a `data-motion` attribute listed in
  `src/scripts/motion.ts`. Visitors who prefer reduced motion get none.

[AGENTS.md](AGENTS.md) holds the full rules for contributors and coding agents.
