// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// The public URL the site is deployed at. Used for canonical URLs, Open Graph
// tags, and the generated sitemap. The custom domain is configured via
// `public/CNAME`; if you ever revert to the GitHub Pages default, change this
// to 'https://white-cornerstone.github.io/paintnode-site'.
const SITE = 'https://paintnode.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // Emit `download.html` instead of `download/index.html` so every internal
  // link and asset reference can stay relative. That keeps the built site
  // portable: it works unchanged at a project-page subpath
  // (/paintnode-site/), a user/org root, or a custom domain — no `base` needed.
  build: { format: 'file' },
  integrations: [react(), sitemap()],
});
