# AGENTS.md: Archipro website

> Read this file before any task. It is the single source of truth for the
> stack, the toolchain and the quality gates.

## Ground rules

1. **Always work in English**: code, comments, commits, docs, chat.
2. **Never change folder/file permissions** (no `icacls`, `chmod`, ACL edits).
3. **No React effect hooks** (`useEffect`, `useLayoutEffect`,
   `useInsertionEffect`). Use, in order of preference: CSS, an Astro
   `<script>`, React event handlers, state derived during render, ref
   callbacks, and `key`-based remounts.
4. **UI SDK only.** shadcn/ui components use the `ui-sdk-nova` style on
   `@ui-sdk/react`. Never add `@radix-ui/*` or `@base-ui/*`. Before using UI
   SDK, read `node_modules/@ui-sdk/react/docs/llms.txt`. Both `@ui-sdk`
   packages are betas: keep them pinned to the same exact version.
5. **No legacy code**: no Webflow runtime, markup or hotlinks, no jQuery, no
   class-based React, no CommonJS, no `var`.
6. **Images are WebP**, stored in `public/assets` and rendered with
   `src/components/site/Img.astro`. SVG stays SVG. Delete an asset when its
   last reference goes.
7. **Motion**: add a `data-motion` hook (listed in `src/scripts/motion.ts`)
   instead of a new animation script. GSAP loads when the page is idle, so motion
   visible at first paint is a CSS animation token such as `animate-rise`. Never put one inside a React island, and
   never hide content in CSS for an animation to reveal.
8. **Links and assets** go through `withBase` (`src/lib/url.ts`) unless a
   component such as `Link`, `SiteButton` or `Img` already does it. The site is
   deployed under a subpath on GitHub Pages.
9. **Styling** is Tailwind utilities and the tokens in `global.css`. No `<style>`
   blocks. Button-like links use `ButtonLink` or `SiteButton`; tabs use
   `components/ui/tabs`.
10. **Copy** is plain, specific American English about the example studio. No filler
    text, invented figures, awards or partner logos. Example contact details use
    `.example` addresses and 555-01xx numbers.
11. Everything is TypeScript, scripts, tests and config included. Node runs the
    scripts directly.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7: prerendered pages, `@astrojs/node` standalone adapter for `/api/*` |
| Language | TypeScript (`astro/tsconfigs/strictest`) |
| Islands | React 19 |
| Components | shadcn/ui, style `ui-sdk-nova` (`@ui-sdk/react`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), tokens in `src/styles/global.css` |
| Motion | GSAP with ScrollTrigger, in `src/scripts/motion.ts` only |
| Fonts | Sofia Sans for text, Sofia Sans Condensed for headings (`fonts` in `astro.config.ts`) |
| Icons | lucide-react; brand icons in `SocialIcon.astro` |
| Linting | oxlint + vendored `anti-slop` plugin (dmmulroy) |

## Island hydration

- `client:interaction` (`src/directives/interaction.ts`) for anything visible at
  first paint: header menus, hero forms, tabs near the top. It hydrates at the
  first input on the page, takes an optional media query, and repeats a button
  press that came too early.
- `client:visible` for islands further down.
- Never `client:load` or `client:idle`: the first load must stay free of React.

## Visual identity

A drawing sheet: cool paper background, navy ink, blueprint-blue primary,
yellow only as a small accent. Corners are square (radius tokens are 1 to 2px).
Sections open with a hairline (`Rule.astro`) and a left-aligned heading in
Sofia Sans Condensed. h1 to h3 get it from the base layer; other large labels
use `font-heading font-semibold`. Its narrow, sign-lettering shapes suit the
drawing sheet and keep the site apart from the ProForma site
(`property-landingpage-prototype`), which sets wide Archivo
headlines. Bands run the full width of the page. Change values in `global.css`,
not in components.

Layout follows the original reference design: 1180px content (`max-w-site`),
`px-gutter`, `py-section` between sections and `min-h-band` for photo bands.
Headings use the type tokens `text-display`, `text-title`, `text-subtitle`,
`text-heading` and `text-label`; each steps down for tablet and phone by itself,
so do not add breakpoint variants. Do not pass those tokens through `cn` next to
a text colour, because it treats both as the same property. Colours, square
corners, left-aligned headings and the typeface differ from the reference on
purpose.

## Layout of `src`

- `pages/`: routes. `pages/api/` holds the three server-rendered form endpoints.
- `content/`: Markdown collections (services, portfolio, posts, categories, team), schemas in `content.config.ts`.
- `components/home/`: home page compositions. `components/sections/`: sections shared by several pages.
- `components/islands/`: React islands. `components/ui/`: shadcn primitives.
- `lib/content.ts`: posts, projects and team in display order (`order` in the front matter).
- `lib/studio.ts`: contact details, offices, social profiles and common questions; the only place for them.
- `lib/navigation.ts`: menu links. `islands/DesktopNav` (Navigation Menu) and `islands/MobileNav` (Sheet) render them, and each hydrates only at its own widths.
- `components/site/`: header, footer, buttons, links, image wrapper.
- `server/`: request parsing and delivery for the form endpoints.
- `hooks/use-form-submission.ts`: submission state for every form. `lib/image.ts`: responsive image attributes for `Img` and islands.
- `layouts/Base.astro`: head, SEO metadata, header and footer; `minimal` for landing pages.

## Commands

```powershell
npm run dev                 # Astro dev server (agents: `npx astro dev --background`, then `astro dev stop`)
npm run build               # production build → dist/{client,server}
node dist/server/entry.mjs  # serve the production build (pages + /api/*)
npm run typecheck           # astro check (strict TypeScript for .astro/.ts/.tsx)
npm run lint                # bundles the vendored anti-slop plugin, then runs oxlint
npm run check:site          # legacy code, vendor leftovers, filler copy, broken or unused assets
npm run test:forms          # form endpoint contract
npm run test:browser        # navigation, tabs and accordion against a server on :4321
npm run build:lint-plugin   # re-bundle anti-slop plugin after editing vendored rules
```

Agent skills and MCP servers are configured per machine, never in this
repository. Astro guides: https://docs.astro.build

## Quality gates: run before calling any task done

1. `npm run lint`: 0 errors (anti-slop rules included).
2. `npm run typecheck`: 0 errors, and `npm run build` passes.
3. `npm run check:site -- --require-build` passes.
4. `npm run test:forms` passes when an endpoint or form changes.
5. Look at changed pages at 390px and 1440px, with reduced motion on and off.

## Dependency overrides

`package.json` overrides `css-select`, `css-what` and `domutils` because svgo 4.1
(an Astro dependency) still asks for versions with known advisories. Remove the
overrides once svgo moves past them.
