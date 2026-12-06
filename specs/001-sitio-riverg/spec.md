# Especificación: Sitio River G.

**Rama**: orq/12051300 · **Estado**: aprobada · **Fuentes**: `docs/decisiones.md` (manda), `docs/HANDOFF.md`, `design/prototipo-motion.dc.html`.

Esta spec **cita** las decisiones aprobadas; no las reabre. Regla de Paco: no cambiar colores, textos ni tamaños sin preguntarle.

## Objetivo

Sitio de una sola página para **River G.**, DJ de bodas, XV años y fiestas en Monterrey (variante de diseño *Motion*). Convierte visitas en mensajes de WhatsApp con la fecha del evento.

## Historias de usuario

1. **Visitante** ve el hero con temas que rotan (Hora loca, Vals, Último set, Cena), puede pausar la animación y elegir el momento. (HANDOFF §3.1, §4)
2. **Visitante** navega a Eventos, Cómo trabajo, Paquetes y Preguntas desde el nav (en móvil, desde el menú desplegable). (§3, §5)
3. **Visitante** explora qué se festeja (selector con foto y "Desde $…"), el setlist de ejemplo, los 3 paquetes, las reseñas y la FAQ en acordeón. (§3.4–3.8)
4. **Visitante** llena el formulario (fecha, evento, invitados, salón); si es válido se abre WhatsApp con el mensaje. Si no, ve errores junto al campo. (§6, decisiones "Formulario → WhatsApp")
5. **Visitante móvil** ve la barra fija que abre WhatsApp directo con un mensaje genérico. (decisión 1)
6. **Paco** edita todos los textos y marcadores en `src/content/site.ts` sin tocar componentes. (§10)

## Requisitos funcionales

- RF-1 Salida 100 % estática (`output: 'static'`), sin adapter. CSS propio, JS vanilla mínimo en `<script>` de Astro. (decisiones: Stack)
- RF-2 Secciones en el orden de HANDOFF §3 con ids `inicio`, `celebras`, `setlist`, `paquetes`, `preguntas`, `fecha`.
- RF-3 Textos y marcadores únicamente desde `src/content/site.ts` (copia literal aprobada).
- RF-4 Temas del hero vía `--bg`, `--word`, `--ink`; fotos apiladas con crossfade; primera foto `eager` + `fetchpriority="high"` + precarga; las otras `lazy`.
- RF-5 Botón de pausa pone `.paused` en `<html>`; con `prefers-reduced-motion` el hero arranca en pausa.
- RF-6 Validación de formulario: fecha requerida y no pasada (hora local, `new Date(y, m-1, d)`), evento requerido, invitados > 0; `aria-describedby`, `aria-invalid`, foco al primer error. Fecha larga con `Intl.DateTimeFormat('es-MX', …)`. Abre `https://wa.me/${P.whatsapp}?text=…` en pestaña nueva.
- RF-7 Sin JS: se ve el tema 1, el evento Bodas y la FAQ 1 abierta. Sin `animation-timeline`, todo en estado final.
- RF-8 SEO: title, description, canonical, Open Graph (`og.jpg` 1200×630 + `ogAlt`), Twitter card, favicon, JSON-LD `EntertainmentBusiness`.
- RF-9 Footer en ≤760px con ~76px de `padding-bottom` (único cambio de tamaño aprobado).
- RF-10 Select "Evento" con "Boda" preseleccionada y sin opción vacía (decisión 2).

## Requisitos no funcionales

- Accesibilidad AA (contrastes auditados; no tocar grises ni `#A82E14`, `#7D776F`, `#DCE1FA`), foco visible, áreas táctiles ≥ 44px, `lang="es"`, un solo `<h1>`.
- `@media (prefers-reduced-motion: reduce)` apaga animaciones y transiciones.
- Objetivos: LCP < 2.5 s en 4G, CLS < 0.1, Lighthouse ≥ 95 (a11y, SEO, buenas prácticas), ≥ 85 rendimiento móvil.

## Fuera de alcance

Datos pendientes (HANDOFF §10: precios, número de WhatsApp, redes, reseñas reales, fotos reales) y el dominio real: se quedan como marcadores en `site.ts`.

## Criterios de aceptación

HANDOFF §11, más: `npm run build` y `npm test` en verde.

## Decisión: datos pendientes en un JSON (2026-12-05, Paco)

Los datos por definir (HANDOFF §10: WhatsApp, redes, precios, invitados por paquete, sábados libres, anticipación, anticipo, días para liquidar, espacio de cabina, reseñas y fotos) salen de `src/content/datos.json`; el sitio los toma de ahí. Un valor con `[...]` es pendiente y no entra al JSON-LD.
