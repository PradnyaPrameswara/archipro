import { defineConfig, fontProviders } from 'astro/config';

import { satteri } from '@astrojs/markdown-satteri';
import node from '@astrojs/node';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import { clientDirectives } from './src/directives/index.ts';

// The GitHub Pages workflow sets both. Local and Node builds serve from the root.
const base = process.env.BASE_PATH || '/';

const withBase = (url: string) => url.startsWith('/') ? base.replace(/\/$/, '') + url : url;

// https://astro.build/config
const config = defineConfig({
  base,
  integrations: [react(), clientDirectives()],
  // Copied from the installed packages, with fallback metrics derived at build time.
  fonts: [
    {
      name: 'Sofia Sans Variable',
      cssVariable: '--font-sofia-sans',
      provider: fontProviders.npm({ remote: false }),
      weights: ['1 1000'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
    {
      name: 'Sofia Sans Condensed Variable',
      cssVariable: '--font-sofia-sans-condensed',
      provider: fontProviders.npm({ remote: false }),
      weights: ['1 1000'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
  ],
  markdown: {
    processor: satteri({
      mdastPlugins: [
        {
          // Astro leaves root-relative Markdown URLs as written.
          name: 'markdown-base',
          image(node, context) {
            context.setField(node, 'url', withBase(node.url));
          },
          link(node, context) {
            context.setField(node, 'url', withBase(node.url));
          },
        },
      ],
    }),
  },
  // Static pages plus on-demand /api/* form endpoints.
  // Pages stay prerendered; only the three endpoints run on the server.
  adapter: node({ mode: 'standalone' }),
  vite: {
    plugins: [tailwindcss()]
  }
});

if (process.env.SITE_URL) config.site = process.env.SITE_URL;

export default config;
