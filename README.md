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

Los textos visibles están en **`src/content/site.ts`**. Los datos que cambian con el negocio están aparte, en **`src/content/datos.json`**.

## Datos del sitio (`src/content/datos.json`)

| Clave | Qué es | Ejemplo | Dónde se ve |
|---|---|---|---|
| `sabadosLibres` | Sábados libres de 2027 | `"12"` | Barra de agenda del menú |
| `whatsapp` | Número, solo dígitos con lada 52 | `"5218112345678"` | Todos los botones de WhatsApp, pie, JSON-LD |
| `instagram`, `tiktok` | URL del perfil (`"#"` = pendiente) | `"https://instagram.com/riverg"` | Pie de página, JSON-LD (`sameAs`) |
| `precio.casa`, `precio.pista` | Precio de los paquetes | `"$4,500"` | Tarjetas de Paquetes, JSON-LD (`priceRange`) |
| `precio.horaExtra` | Precio de la hora extra | `"$800"` | Pregunta frecuente de la fiesta que se alarga |
| `precio.desde.bodas`, `xv`, `cumple`, `posadas`, `empresa` | Precio "Desde" por evento | `"$4,500"` | Sección de eventos |
| `invitados.casa`, `invitados.pista` | Tope de invitados por paquete | `"80"` | Tarjetas de Paquetes |
| `anticipacionMeses` | Meses de anticipación ideales | `"3"` | Preguntas frecuentes |
| `anticipoPct` | Porcentaje de anticipo | `"30%"` | Preguntas frecuentes |
| `diasLiquidar` | Días antes del evento para liquidar | `"7"` | Preguntas frecuentes |
| `espacioCabina` | Espacio que necesita la cabina | `"3×2 m"` | Preguntas frecuentes |
| `resenas[]` | Tres reseñas: `cita`, `nombre`, `evento`, `lugar` | ver archivo | Gafetes de reseñas |
| `fotos.hero.*` | Foto de cada momento del hero (`horaLoca`, `vals`, `ultimoSet`, `cena`) | `"vals.webp"` | Hero |
| `fotos.eventos.*` | Foto de cada evento (`bodas`, `xv`, `cumple`, `posadas`, `empresa`) | `"xv.webp"` | Sección de eventos |

**Cambiar un dato:** edita el JSON, guarda y corre `npm run build` (o haz push: Workers Builds redepliega). Todos los valores son texto.

**Cambiar una foto:** copia el archivo (`.webp`, `.jpg`, `.png` o `.avif`) a `src/assets/photos/` y pon su nombre en `fotos.*` del JSON. Las fotos siguen optimizándose con `astro:assets`. Si el nombre no existe, el build falla con un mensaje claro.

**Pendientes:** un valor con `[corchetes]` (o `"#"` en redes) cuenta como pendiente y no sale en el JSON-LD. Si falta un campo o tiene otro tipo, `npx astro check` falla.

El dominio no está en el JSON: sale de `site` en `astro.config.mjs` (ver abajo).

Las fotos de `src/assets/photos/` son de prueba y se reemplazan por fotos reales.

## Dominio final e indexación

Mientras el sitio viva en `*.workers.dev`, `public/_headers` manda `X-Robots-Tag: noindex, nofollow` en todas las rutas (regla `/*`), para que no se indexe una URL provisional. `robots.txt` y el sitemap siguen publicados.

El dominio sale de una sola fuente: `site` en `astro.config.mjs` (canonical, `og:url`, `og:image`, JSON-LD, sitemap y robots).

**Al conectar el dominio final:**
1. En `astro.config.mjs`, fija `site` con la URL real (p. ej. `https://riverg.mx`).
2. Borra la regla `/*` con `X-Robots-Tag` de `public/_headers` (deja las reglas de caché).
3. Redeploya (`npm run deploy` o push a `main`).
4. Envía `<dominio>/sitemap-index.xml` en Google Search Console.

## Despliegue en Cloudflare Workers (Static Assets)

`wrangler.jsonc` define el Worker `riverg` sin `main`, solo con `assets.directory: "./dist"`.

Deploy manual: `npm run deploy` (hace el build y `wrangler deploy`).

### Conectar Workers Builds a GitHub (lo hace Paco en el dashboard)

Acceso: Cloudflare dashboard → **Workers & Pages** → **riverg** → **Settings** → **Builds** → **Connect**, repositorio `frxncismor/riverg`.

> El primer deploy debe existir (o crearse desde el dashboard) para poder abrir **riverg → Settings**.

**Pestaña Production**

| Campo | Valor |
| --- | --- |
| Repositorio | `frxncismor/riverg` |
| Production branch | `main` (se elige de la lista) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Disable builds | Apagado |

Si la lista de ramas sale vacía ("No labels found"), da acceso a `riverg` a la GitHub App **Cloudflare Workers and Pages**: GitHub → **Settings** → **Applications** → **Installed GitHub Apps** → **Configure** → **Repository access**.

**Pestaña Previews Base**

| Campo | Valor |
| --- | --- |
| Builds for Preview branches | Activado |
| Build command | `npm run build` |
| Preview command | `npx wrangler preview` (Workers Previews, open beta; sustituye a `npx wrangler versions upload`) |
| Root directory | `/` |
| API token | Creado por Workers Builds |
| Variables y secretos | Ninguno |

`wrangler.jsonc` lleva el bloque `"previews": {}` porque `npx wrangler preview` lo requiere.

**Qué pasa al hacer push**

- Push a `main` → producción en https://riverg.c19de1c.workers.dev.
- Push a otra rama o PR → preview con URL propia.
