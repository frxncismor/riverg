import { defineConfig } from 'astro/config';

// `site` es un marcador válido (Astro rechaza 'https://[DOMINIO]'): reemplázalo por la URL real *.workers.dev
// (debe coincidir con P.dominio en src/content/site.ts).
export default defineConfig({
  site: 'https://dominio-pendiente.example',
  output: 'static',
});
