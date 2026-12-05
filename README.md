# River G.

Sitio de una sola página para **River G.**, DJ de bodas, XV años y fiestas en Monterrey. Astro 100 % estático, CSS propio, JS vanilla mínimo. Despliegue en Cloudflare Workers (Static Assets).

Documentos de referencia: `docs/decisiones.md` (aprobado, manda), `docs/HANDOFF.md`, `design/prototipo-motion.dc.html` y `specs/001-sitio-riverg/` (spec, plan y tareas).

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm test` | Tests (vitest) |
| `npm run check` | Chequeo de tipos de Astro |
| `npm run deploy` | `astro build && wrangler deploy` (requiere `wrangler login`) |
| `node scripts/og.mjs` | Regenera `public/og.jpg` (1200×630) desde `bokeh.webp` |

## Dónde editar los textos

Todo el texto visible y los datos pendientes (`[N]`, `$[PRECIO]`, WhatsApp, redes, reseñas, dominio) están en **`src/content/site.ts`**. Lo que va entre `[corchetes]` es un dato pendiente. Al tener la URL real, cámbiala en `P.dominio` y en `site` de `astro.config.mjs`.

Las fotos de `src/assets/photos/` son de prueba y se reemplazan por fotos reales con el mismo nombre.

## Despliegue en Cloudflare Workers (Static Assets)

`wrangler.jsonc` define el Worker `riverg` sin `main`, solo con `assets.directory: "./dist"`.

Deploy manual: `npm run deploy` (hace el build y `wrangler deploy`).

### Conectar Workers Builds a GitHub (lo hace Paco en el dashboard)

1. Cloudflare dashboard → **Workers & Pages** → **riverg** → **Settings** → **Builds** → **Connect** repositorio `frxncismor/riverg`.
2. Build command: `npm run build`.
3. Deploy command: `npx wrangler deploy`.
4. Rama de producción: `main`.
5. Previews de ramas y PRs: comando de versión no productiva `npx wrangler versions upload`.

> Los nombres exactos de los menús pueden variar; si no coinciden, revisa la documentación de Workers Builds. El primer deploy debe existir (o crearse desde el dashboard) para poder abrir **riverg → Settings**.
