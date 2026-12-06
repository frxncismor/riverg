import { defineConfig } from 'astro/config';

// `site` debe coincidir con P.dominio en src/content/site.ts.
export default defineConfig({
  site: 'https://riverg.c19de1c.workers.dev',
  output: 'static',
  build: { inlineStylesheets: 'always' },
});
