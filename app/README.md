# Archipro

Website for an architecture studio, built with:

- Astro 7 and TypeScript, with the Astro Node adapter for the form endpoints
- React 19 islands for the menus, forms, tabs, accordion and lightbox
- Sofia Sans and Sofia Sans Condensed, bundled by Astro (`fonts` in `astro.config.ts`)
- Tailwind CSS 4
- GSAP with ScrollTrigger for motion, in `src/scripts/motion.ts`
- shadcn/ui components (`ui-sdk-nova`) built on UI SDK

## Run and verify

Use Node 22.18 or newer, from the `app/` directory:

```sh
npm ci
npm run dev
```

Before opening a pull request:

```sh
npm run typecheck
npm run lint
npm run build
npm run check:site -- --require-build
npm run test:forms
```

`npm run test:browser` checks navigation, tabs and the accordion against a server
on port 4321. Run `npx playwright install chromium` once before it.

To serve the production build, run `node dist/server/entry.mjs` from `app/`.

## GitHub Pages

`.github/workflows/deploy-pages.yml` publishes `dist/client` on every push to
`main`. It reads the site URL and subpath from the Pages settings, so a custom
domain needs no code change. To build the same output locally:

```sh
SITE_URL=https://pradnyaprameswara.github.io BASE_PATH=/archipro npm run build
```

Write links and asset paths from the root and pass them through `withBase` in
`src/lib/url.ts`. `Link`, `SiteButton`, `Img` and the cards already do this, and
Markdown is handled in `astro.config.ts`.

Pages cannot run the form endpoints, so forms there show their error message.

## Images

Photographs live in `public/assets/img` as WebP. Render them with
`src/components/site/Img.astro`. When a `name-960.webp` file sits next to
`name.webp`, the component adds it to `srcset` for small screens.
`npm run check:site` fails on missing files, unused files and PNG or JPEG
photographs. The only PNG is `apple-touch-icon.png`, which iOS requires.

## Motion

Add a `data-motion` attribute to use an existing effect; `src/scripts/motion.ts`
lists them. Visitors who prefer reduced motion get no GSAP animation.

## Forms

The contact, quote and newsletter endpoints forward submissions to the webhook
in `FORM_WEBHOOK_URL` and answer 503 until it is set. See
`docs/form-delivery.md`. Launch steps are in `docs/release-readiness.md`.
