# AGENTS.md: Archipro website

> Read this file before any task. It is the single source of truth for the
> stack, the toolchain and the quality gates. `app/AGENTS.md` adds
> Astro-specific dev-server notes.

## Ground rules

1. **Always work in English**: code, comments, commits, docs, chat.
2. **Never change folder/file permissions** (no `icacls`, `chmod`, ACL edits).
3. **No React effect hooks** (`useEffect`, `useLayoutEffect`,
   `useInsertionEffect`). Use, in order of preference: CSS, an Astro
   `<script>`, React event handlers, state derived during render, ref
   callbacks, and `key`-based remounts.
4. **UI SDK only.** shadcn/ui components use the `ui-sdk-nova` style on
   `@ui-sdk/react`. Never add `@radix-ui/*` or `@base-ui/*`. Before using UI
   SDK, read `app/node_modules/@ui-sdk/react/docs/llms.txt`. Both `@ui-sdk`
   packages are betas: keep them pinned to the same exact version.
5. **No legacy code**: no Webflow runtime, markup or hotlinks, no jQuery, no
   class-based React, no CommonJS, no `var`.
6. **Images are WebP**, stored in `app/public/assets` and rendered with
   `src/components/site/Img.astro`. SVG stays SVG. Delete an asset when its
   last reference goes.
7. **Motion**: add a `data-motion` hook (listed in `src/scripts/motion.ts`)
   instead of a new animation script. Never put one inside a React island, and
   never hide content in CSS for an animation to reveal.
8. **Links and assets** go through `withBase` (`src/lib/url.ts`) unless a
   component such as `Link`, `SiteButton` or `Img` already does it. The site is
   deployed under a subpath on GitHub Pages.
9. **Styling** is Tailwind utilities and the tokens in `global.css`. No `<style>`
   blocks. Button-like links use `ButtonLink` or `SiteButton`; tabs use
   `components/ui/tabs`.
10. All code lives in `app/` (the Astro project) and is TypeScript, scripts and
    config included. Node runs the scripts directly.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7: prerendered pages, `@astrojs/node` standalone adapter for `/api/*` |
| Language | TypeScript (`astro/tsconfigs/strict`) |
| Islands | React 19 |
| Components | shadcn/ui, style `ui-sdk-nova` (`@ui-sdk/react`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), tokens in `src/styles/global.css` |
| Motion | GSAP with ScrollTrigger, in `src/scripts/motion.ts` only |
| Fonts | Sofia Sans for text, Sofia Sans Condensed for headings (`fonts` in `astro.config.ts`) |
| Icons | lucide-react; brand icons in `SocialIcon.astro` |
| Linting | oxlint + vendored `anti-slop` plugin (dmmulroy) |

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

## Layout of `app/src`

- `pages/`: routes. `pages/api/` holds the three server-rendered form endpoints.
- `content/`: Markdown collections (services, portfolio, posts, categories, team), schemas in `content.config.ts`.
- `components/pages/`: home page compositions. `components/sections/`: page sections.
- `components/islands/`: React islands. `components/ui/`: shadcn primitives.
- `lib/navigation.ts`: menu links. `islands/DesktopNav` (Navigation Menu) and `islands/MobileNav` (Sheet) render them, and each hydrates only at its own widths.
- `components/site/`: header, footer, buttons, links, image wrapper.
- `hooks/use-form-submission.ts`: submission state for every form. `lib/image.ts`: responsive image attributes for `Img` and islands.
- `layouts/Base.astro`: head, SEO metadata, header and footer.

## Installed agent tooling (verified working)

### Agent skills — `.agents/skills/` (project-level, 51 skills)

| Source repo | Skills installed |
| --- | --- |
| `miqdadbadjuber/anti-slop` | `antislop`, `antislop-ui`, `antislop-code`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile` — core rules in `.agents/rules/antislop.md` (R-01…R-38). Apply `antislop-ui` for every UI task. |
| `addyosmani/agent-skills` | 25 lifecycle skills: `idea-refine`, `spec-driven-development`, `planning-and-task-breakdown`, `test-driven-development`, `code-review-and-quality`, `security-and-hardening`, `performance-optimization`, `shipping-and-launch`, etc. |
| `JuliusBrussee/caveman` | `caveman`, `caveman-compress`, `caveman-explore`, `caveman-review`, `cavecrew`, `investigate-first`, `lean-build`, `migration`, `safe-refactor`, `surgical-patch`, `verify-and-stop`, … (token-efficient workflows) |
| `dmmulroy/anti-slop` | vendored as an **Oxlint plugin** at `app/tools/oxlint/anti-slop/` (see `UPSTREAM.md` there for provenance) |

### MCP servers — `.mcp.json` (project root)

| Server | Command | Verified |
| --- | --- | --- |
| `playwright` (microsoft/playwright-mcp) | `npx -y @playwright/mcp@0.0.82` | ✅ `--help` OK |
| `lexa` (anvia-hq/lexa) | `lexa mcp .` (binary at `%LOCALAPPDATA%\Lexa\bin\lexa.exe`) | ✅ indexed `app/src` (154 symbols) |
| `codedb` (justrach/codedb) | `codedb mcp` (binary at `%LOCALAPPDATA%\Programs\codedb\codedb.exe`) | ✅ CLI OK |

### Local CLIs

- `lexa 0.10.1` — local code-graph intelligence (`lexa index .`, `lexa brief "<task>"`).
- `codedb 0.2.5856` — code intelligence + MCP toolset.
- `lsp-ai 0.7.1` — LSP server for editor AI features, at
  `%LOCALAPPDATA%\Programs\lsp-ai\lsp-ai.exe` (added to user PATH). It is an
  **editor-side** tool: point your editor's LSP client at `lsp-ai` and
  configure a model backend per the project wiki; it is not an MCP server.

## Commands

```powershell
cd app
npm run dev                 # Astro dev server (use `astro dev --background` for agents)
npm run build               # production build → app/dist/{client,server}
node dist/server/entry.mjs  # serve the production build (pages + /api/*)
npm run typecheck           # astro check (strict TypeScript for .astro/.ts/.tsx)
npm run lint                # bundles the vendored anti-slop plugin, then runs oxlint
npm run check:site          # legacy code, vendor leftovers, broken or unused assets
npm run test:forms          # form endpoint contract
npm run test:browser        # navigation, tabs and accordion against a server on :4321
npm run build:lint-plugin   # re-bundle anti-slop plugin after editing vendored rules
```

## Quality gates: run before calling any task done

1. `npm run lint`: 0 errors (anti-slop rules included).
2. `npm run typecheck`: 0 errors, and `npm run build` passes.
3. `npm run check:site -- --require-build` passes.
4. `npm run test:forms` passes when an endpoint or form changes.
5. Look at changed pages at 390px and 1440px, with reduced motion on and off.
