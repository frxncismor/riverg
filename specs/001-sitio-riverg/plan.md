# Plan de implementación: Sitio River G.

Spec: [spec.md](./spec.md). Decisiones: `docs/decisiones.md` (aprobado).

## Stack

Astro (estático, sin adapter) · CSS propio · `@fontsource-variable/archivo` (`wdth.css`, `wdth-italic.css`, `font-display: swap`) · `astro:assets` para fotos · vitest para la lógica del formulario · npm.

## Despliegue

Cloudflare **Workers con Static Assets** (no Pages): `wrangler.jsonc` sin `main`, `name: "riverg"`, `assets.directory: "./dist"`, `not_found_handling: "404-page"`. Se ofrece `404-page` porque el sitio es de una sola página y un 404 propio es más correcto que servir `index.html` (que sería para SPA); si no existe `404.html`, Cloudflare responde su 404 por defecto. Conexión con GitHub por Workers Builds: producción en `main`, previews en ramas/PRs. Dominio provisional: `*.workers.dev` en `P.dominio` y `site`.

## Estructura

```
src/
├─ pages/index.astro        secciones en el orden de HANDOFF §3
├─ layouts/Base.astro       html lang="es", head, SEO, OG, JSON-LD, fuente
├─ content/site.ts          todos los textos y marcadores
├─ assets/photos/*.webp
├─ lib/fecha.ts             validación y mensaje de WhatsApp (testeable)
├─ styles/tokens.css        colores, radios, contenedor, espaciado
├─ styles/base.css          .d .h .ey .wrap .vh .cta, foco, inputs, body
├─ styles/motion.css        keyframes, @supports(animation-timeline), .paused .loop, reduced-motion
└─ components/
   Hero · Nav · GenreTicker · LogoBuild · Events · Setlist · Packages
   Reviews · Faq · DateForm (formulario + footer) · MobileCta
public/ favicon.svg · og.jpg (1200×630 desde bokeh.webp)
scripts/ og.mjs (genera og.jpg con sharp)
```

## Decisiones de diseño técnico

- Estilos inline del prototipo → clases en `<style>` con alcance por componente. Keyframes y clases de scroll compartidas (`rise`, `sl`, `sr`, `fan`, `drop`, `grow`, `build`/`L`) y `.loop` globales en `motion.css`; valores copiados tal cual.
- Colores solo vía tokens (mismo hex que el prototipo).
- Hero: el JS cambia `--bg`, `--word`, `--ink` en la sección, más opacidad y `aria-hidden` de las fotos.
- `id="inicio"` en el hero; el logo del nav apunta a `#inicio`.
- Barra móvil: WhatsApp directo con `mobileCta.mensajeGenerico`.

## Reparto

- **Bloque A (base)**: andamiaje, `site.ts`, estilos globales, layout, index con stubs, public, wrangler, README.
- **Bloque B (cabecera)**: Hero, Nav, GenreTicker, LogoBuild, MobileCta.
- **Bloque C (secciones)**: Events, Setlist, Packages, Reviews, Faq, DateForm + `src/lib/fecha.ts` con tests.

Cada bloque edita solo sus archivos para no pisarse.

## Verificación

`npm run build` limpio, `npm test`, revisión visual a 1440px y 390px contra el prototipo.

## Datos en JSON

`src/content/datos.json` guarda los datos editables; `site.ts` lo importa tipado con la interfaz `Datos` (`astro check` falla si falta un campo o cambia de tipo). Las fotos se nombran en el JSON y `site.ts` las resuelve con `import.meta.glob` sobre `src/assets/photos/` (siguen pasando por `astro:assets`; nombre inexistente = error de build, `src/lib/fotos.ts`). `esMarcador` vive en `src/lib/marcador.ts`.
