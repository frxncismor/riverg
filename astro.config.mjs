import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` es la única fuente del dominio (canonical, og:url, og:image, JSON-LD, sitemap, robots).
// Al conectar el dominio final, cámbialo aquí (ver README, "Dominio final e indexación").
export default defineConfig({
  site: 'https://riverg.c19de1c.workers.dev',
  output: 'static',
  integrations: [sitemap({ filter: (pagina) => !pagina.endsWith('/404') && !pagina.endsWith('/404/') })],
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 8192 } },
});
