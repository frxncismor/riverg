import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` debe coincidir con P.dominio en src/content/site.ts.
export default defineConfig({
  site: 'https://riverg.c19de1c.workers.dev',
  output: 'static',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 8192 } },
});
