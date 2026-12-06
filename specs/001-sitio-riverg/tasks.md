# Tareas: Sitio River G.

Formato: `T-xxx [dueño] descripción (archivos)`. Cada bloque toca solo sus archivos.

## Bloque A — base (implementador-1)

- [x] T-001 Spec Kit inicializado (`.specify/`, `.claude/skills`) y `specs/001-sitio-riverg/{spec,plan,tasks}.md`.
- [x] T-002 Andamiaje Astro: `package.json` (dev, build, preview, test, deploy), `astro.config.mjs` (`output: 'static'`, `site`), `tsconfig.json`, `vitest` con `--passWithNoTests`.
- [x] T-003 `wrangler.jsonc` Workers Static Assets sin `main`.
- [x] T-004 Mover `assets/mock/*.webp` a `src/assets/photos/` (`git mv`).
- [x] T-005 `src/content/site.ts` literal de decisiones.md.
- [x] T-006 `src/styles/tokens.css`, `base.css`, `motion.css` copiados del prototipo.
- [x] T-007 `src/layouts/Base.astro` (fuente, SEO, OG, Twitter, favicon, JSON-LD, slot `head`).
- [x] T-008 `src/pages/index.astro` con el orden de §3 y los 10 componentes como stubs con su `id`.
- [x] T-009 `public/favicon.svg`, `public/og.jpg` y `scripts/og.mjs`.
- [x] T-010 `README.md`.
- [x] T-011 Verificación: `npm install`, `npm run build`, `npm test`.

## Bloque B — cabecera (dueño: implementador de cabecera)

- [x] T-020 `Hero.astro` (`#inicio`): h1, foto flotante, temas rotativos (3.8 s), chips `aria-pressed`, pausa (`.paused` en `<html>`), reduced-motion, precarga de la primera foto.
- [x] T-021 `Nav.astro` + menú móvil (`#menu-movil`, `aria-expanded`, cierra al tocar un enlace).
- [x] T-022 `GenreTicker.astro` (cinta con `.vh` y `aria-hidden`).
- [x] T-023 `LogoBuild.astro` (letras `.L`/`.beat`, vinilo, lema; `aria-hidden`).
- [x] T-024 `MobileCta.astro` (WhatsApp directo con mensaje genérico).
- [ ] T-025 Verificar a 1440px y 390px contra el prototipo.

## Bloque C — secciones (dueño: implementador de secciones)

- [x] T-030 `src/lib/fecha.ts`: validación (fecha requerida/no pasada en hora local, evento, invitados > 0), fecha larga `es-MX`, armado de URL de WhatsApp. Tests vitest primero (TDD).
- [x] T-031 `Events.astro` (`#celebras`): selector con clic y hover, crossfade, `aria-pressed`; sin JS se ve Bodas.
- [x] T-032 `Setlist.astro` (`#setlist`): horarios, renglón destacado con ecualizador, barra `grow`.
- [x] T-033 `Packages.astro` (`#paquetes`): 3 tarjetas, sticker, `fan`, hover.
- [x] T-034 `Reviews.astro`: 3 gafetes con `drop` y `sway`.
- [x] T-035 `Faq.astro` (`#preguntas`): acordeón `aria-expanded`, `visibility:hidden` en cerradas, primera abierta sin JS.
- [x] T-036 `DateForm.astro` (`#fecha`) + footer: formulario con errores `aria-describedby`/`aria-invalid`, foco al primer error, `wa.me` en pestaña nueva, `padding-bottom` 76px en ≤760px.
- [ ] T-037 `npm test` verde y revisión visual a 1440px y 390px.

## Bloque D — datos en JSON (implementador-6)

- [x] T-040 `src/content/datos.json` con los valores actuales y tipos `Datos` en `site.ts`.
- [x] T-041 `src/lib/fotos.ts` (`resolverFoto`, error claro si no existe) con tests.
- [x] T-042 `esMarcador` en `src/lib/marcador.ts` con tests; `Base.astro` lo importa.
- [x] T-043 README: sección "Datos del sitio" (campos, cómo cambiarlos, fotos, pendientes).
- [x] T-044 Verificado: `dist/index.html` con texto, alts y JSON-LD idénticos a antes.
