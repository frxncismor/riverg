# Decisiones aprobadas (2026-12-05)

Complementan `docs/HANDOFF.md`. Ante conflicto, manda este archivo; después, el prototipo
`design/prototipo-motion.dc.html` (estilos, textos, keyframes y lógica).

**Regla de Paco:** no cambiar colores, textos ni tamaños sin preguntarle. Están auditados para contraste.

## Stack y despliegue

- Astro con salida 100 % estática (`output: 'static'`), sin adapter. CSS propio, sin Tailwind ni librerías
  de animación. JS vanilla mínimo con `<script>` de Astro: hero, selector de eventos, acordeón, menú móvil
  y formulario.
- Fuente: Archivo variable, self-hosted; originalmente `@fontsource-variable/archivo` importando `wdth.css` y
  `wdth-italic.css` (wdth 62–125 + wght 400–900, itálica para los `<em>` de los h2). `font-display: swap`.
  **Cambio aprobado por Paco 2026-12-06: woff2 propios recortados (F-2)** en `src/assets/fonts/` con
  `src/styles/fonts.css` (normal wght 400–900 / wdth 100–125; cursiva solo 800 / 112), precarga de la normal.
- Fotos: `assets/mock/*.webp` se mueven a `src/assets/photos/` y se sirven con `astro:assets` (AVIF/WebP).
- **Despliegue: Cloudflare Workers con Static Assets** (no Pages). `wrangler.jsonc` sin `main`, con
  `assets.directory: "./dist"`, `not_found_handling` según convenga. Build: `npm run build`, salida `dist/`.
  Conexión con GitHub por Workers Builds: producción en `main` y previews en PRs.
- Dominio provisional: el `*.workers.dev` que asigne Cloudflare. Única fuente: `site` de
  `astro.config.mjs` (Base.astro y robots.txt lo leen de `Astro.site`; ya no hay `P.dominio`).

## Estructura

```
src/
├─ pages/index.astro        monta las secciones en el orden de HANDOFF §3
├─ layouts/Base.astro       <html lang="es-MX">, head, SEO, OG, JSON-LD y fuente
├─ content/site.ts          TODOS los textos y marcadores (abajo)
├─ assets/photos/*.webp
├─ styles/tokens.css        §2: colores, radios, contenedor y espaciado
├─ styles/base.css          .d .h .ey .wrap .vh .cta, foco, inputs y body
├─ styles/motion.css        keyframes, @supports(animation-timeline), .paused .loop, reduced-motion
└─ components/
   Hero.astro (+Nav.astro) · GenreTicker · LogoBuild · Events · Setlist · Packages
   Reviews · Faq · DateForm (formulario + footer) · MobileCta
public/ favicon.svg ("R." naranja sobre negro) · og.jpg (1200×630, a partir de bokeh.webp)
```

- Los estilos inline del prototipo pasan a clases en `<style>` con alcance por componente. Los keyframes y las
  clases de scroll compartidas (`rise`, `sl`, `sr`, `fan`, `drop`, `grow`, `build`/`L`) y `.loop` van globales
  en `motion.css`. Los valores se copian tal cual.
- **Hero:** el JS cambia las variables `--bg`, `--word` y `--ink` en la sección, más la opacidad y el
  `aria-hidden` de las fotos. La primera foto lleva `eager`, `fetchpriority="high"` y precarga; las otras 3, `lazy`.
- **Pausa:** el botón pone `.paused` en `<html>` y detiene el intervalo. Con `prefers-reduced-motion`
  el hero arranca en pausa.
- **Sin JS:** se ven el tema 1, el evento Bodas y la FAQ 1 abierta. Sin `animation-timeline`, todo se ve en su estado final.
- `id="inicio"` en el hero y el logo del nav apunta a `#inicio` (en el prototipo era `#`).

## Decisiones de Paco

1. **Barra móvil (`.m-cta`)**: abre WhatsApp directo (`https://wa.me/${P.whatsapp}?text=` + mensaje genérico);
   no va a `#fecha`.
2. **Select "Evento"**: se queda como en el prototipo, con "Boda" preseleccionado y sin opción vacía. La
   validación de evento requerido sí se implementa (§6).
3. **Footer en ≤760px**: lleva unos 76px de `padding-bottom` para que la barra fija no tape las redes.
   Es el único cambio de tamaño aprobado.
4. **Textos nuevos aprobados**: los errores del formulario, el mensaje genérico de WhatsApp, la meta
   description y el alt de OG, tal como están en `site.ts`.
5. Push inicial a `main` autorizado una sola vez. Todo lo demás llega por rama y PR.

## Formulario → WhatsApp (HANDOFF §6)

- Validar al enviar: fecha requerida y no pasada (comparar en hora local; parsear `YYYY-MM-DD` como
  `new Date(y, m-1, d)`), evento requerido e invitados > 0. Errores junto al campo con `aria-describedby`,
  `aria-invalid` y foco en el primer campo con error.
- La fecha larga se da con `Intl.DateTimeFormat('es-MX', { weekday:'long', day:'numeric', month:'long', year:'numeric' })`.
- Abrir `https://wa.me/${P.whatsapp}?text=${encodeURIComponent(mensaje)}` en una pestaña nueva.

## `src/content/site.ts` (aprobado)

```ts
// Todo el texto visible del sitio. Lo que va entre [corchetes] es un dato pendiente (HANDOFF §10).
import pistaRoja from '../assets/photos/pista-roja.webp';
import vals from '../assets/photos/vals.webp';
import pistaAzul from '../assets/photos/pista-azul.webp';
import quinta from '../assets/photos/quinta.webp';
import xv from '../assets/photos/xv.webp';
import cabina from '../assets/photos/cabina.webp';

export const P = {
  sabadosLibres: '[N]',
  whatsapp: '52[NUMERO]',            // solo dígitos, con lada 52
  instagram: '#',
  tiktok: '#',
  precio: {
    casa: '$[PRECIO]', pista: '$[PRECIO]', horaExtra: '$[PRECIO]',
    desde: { bodas: '$[PRECIO]', xv: '$[PRECIO]', cumple: '$[PRECIO]', posadas: '$[PRECIO]', empresa: '$[PRECIO]' },
  },
  invitados: { casa: '[80]', pista: '[150]' },
  anticipacionMeses: '[3]',
  anticipoPct: '[X]%',
  diasLiquidar: '[X]',
  espacioCabina: '[3×2 m]',
};

export const nav = {
  marca: 'River G',                  // + punto naranja
  links: [
    { href: '#celebras', label: 'Eventos' },
    { href: '#setlist', label: 'Cómo trabajo' },
    { href: '#paquetes', label: 'Paquetes' },
    { href: '#preguntas', label: 'Preguntas' },
  ],
  agenda: `Agenda 2027: quedan ${P.sabadosLibres} sábados`,
  agendaMovil: 'Agenda 2027 abierta',
  cta: 'Revisa tu fecha',
  ctaMovil: 'Revisa tu fecha →',
  menu: 'Menú', cerrar: 'Cerrar',
  ariaLabel: 'Principal',
};

export const hero = {
  titulo: 'River G.',
  etiqueta: 'DJ para bodas, XV y fiestas · Monterrey',
  texto: 'Tú pones la fecha, yo pongo la pista. Armamos la música juntos y leo a la gente toda la noche.',
  cta: 'Revisa si tu fecha está libre →',
  momentoPrefijo: 'Momento: ',
  grupoAria: 'Cambiar momento de la noche',
  pausar: 'Pausar animación', reanudar: 'Reanudar animación',
  intervaloMs: 3800,
  momentos: [ // colores = tokens §2, no cambiar
    { nombre: 'Hora loca',  bg: 'var(--naranja)', word: 'var(--hueso)',         ink: 'var(--negro)', foto: pistaRoja, alt: 'Pista con las manos arriba bajo luces rojas' },
    { nombre: 'Vals',       bg: 'var(--ambar)',   word: 'var(--rojo-profundo)', ink: 'var(--negro)', foto: vals,      alt: 'Humo bajo y luz blanca para el vals' },
    { nombre: 'Último set', bg: 'var(--azul)',    word: 'var(--ambar)',         ink: 'var(--hueso)', foto: pistaAzul, alt: 'Pista con luces azules' },
    { nombre: 'Cena',       bg: 'var(--negro)',   word: 'var(--naranja)',       ink: 'var(--hueso)', foto: quinta,    alt: 'Quinta de noche con focos colgantes' },
  ],
};

export const generos = {
  cinta: 'Reggaetón ✦ Cumbia ✦ Pop en español ✦ House ✦ 2000s ✦ Rock en tu idioma ✦',
  textoOculto: 'Géneros: reggaetón, cumbia, pop en español, house, 2000s y rock en tu idioma.',
};
export const logo = { lema: 'Una noche buena se arma pieza por pieza.' };

export const eventos = {
  titulo: '¿Qué se festeja?',
  desdePrefijo: 'Desde ',
  lista: [ // alt = `${nombre}: ${texto}` (como en el prototipo)
    { nombre: 'Bodas',      foto: vals,      desde: P.precio.desde.bodas,   texto: 'Cena tranquila, fiesta con todo. Coordino entradas, brindis y vals con tu planner.' },
    { nombre: 'XV años',    foto: xv,        desde: P.precio.desde.xv,      texto: 'Lo que ella quiere escuchar y lo que baila la familia, con cada momento bien marcado.' },
    { nombre: 'Cumpleaños', foto: pistaRoja, desde: P.precio.desde.cumple,  texto: 'De la carne asada al antro: empieza tranqui y sube cuando la gente lo pide.' },
    { nombre: 'Posadas',    foto: quinta,    desde: P.precio.desde.posadas, texto: 'Música para convivir y una pista que se arma sola después de la cena.' },
    { nombre: 'Empresa',    foto: cabina,    desde: P.precio.desde.empresa, texto: 'Cenas de equipo y lanzamientos: ambiente a volumen de plática y cierre con fiesta.' },
  ],
};

export const setlist = {
  titulo: 'Tu noche,', tituloEm: 'rola por rola.',
  texto: 'Antes de tu evento armamos juntos el plan: qué suena en la cena, en el vals y cuándo se prende la pista.',
  horarios: [
    { momento: 'Recepción y cóctel', hora: '20:00' },
    { momento: 'Entrada de novios',  hora: '21:30' },
    { momento: 'Vals y humo',        hora: '22:45' },
    { momento: 'Se abre la pista',   hora: '23:00', destacado: true },
    { momento: 'Hora loca',          hora: '00:30' },
    { momento: 'Último set',         hora: '02:00' },
  ],
  nota: 'Ejemplo de una boda de 150 invitados.',
};

export const paquetes = {
  titulo: 'Precios claros,', tituloEm: 'sin letra chiquita.',
  lista: [
    { nombre: 'Casa',  tema: 'negro',   giro: '-8deg', precio: P.precio.casa,
      texto: `Fiestas en casa hasta ${P.invitados.casa} invitados · 4 h · sonido y luces.` },
    { nombre: 'Pista', tema: 'naranja', giro: '0deg',  precio: P.precio.pista, sticker: 'El más pedido',
      texto: `Bodas y XV hasta ${P.invitados.pista} invitados · 5 h · humo y coordinación de momentos.` },
    { nombre: 'Full',  tema: 'ambar',   giro: '8deg',  precio: 'A cotizar',
      texto: 'Eventos grandes · 6 h o más · pista iluminada o pantalla con aliados.' },
  ],
};

export const resenas = {
  titulo: 'Lo que dicen en la pista.',
  nota: 'Reseñas de ejemplo. Se reemplazan por reseñas reales.',
  gafete: { marca: 'River G.', acceso: 'Acceso total' },
  lista: [ // who = `${nombre} · ${evento}, ${lugar}`
    { cita: '[Lo que pasó en la pista y por qué lo recomiendan.]', nombre: '[Nombre]', evento: 'Boda',    lugar: '[Salón]',   giro: '-5deg', dur: '5s',   cordon: '60px' },
    { cita: '[Testimonio corto de unos XV.]',                       nombre: '[Nombre]', evento: 'XV años', lugar: '[Salón]',   giro: '4deg',  dur: '6s',   cordon: '110px' },
    { cita: '[Testimonio de una fiesta privada o posada.]',         nombre: '[Nombre]', evento: 'Posada',  lugar: '[Empresa]', giro: '-3deg', dur: '5.5s', cordon: '40px' },
  ],
};

export const faq = {
  titulo: 'Lo que todos', tituloEm: 'preguntan.',
  texto: '¿Algo más? Escríbeme por WhatsApp y te contesto el mismo día.',
  lista: [
    { q: '¿Con cuánta anticipación debo apartar?',      a: `Lo ideal son ${P.anticipacionMeses} meses para bodas y XV. Si tu fecha es antes, escríbeme: puede estar libre.` },
    { q: '¿Cuánto es el anticipo y cuándo se liquida?', a: `${P.anticipoPct} para apartar tu fecha y el resto ${P.diasLiquidar} días antes del evento. Todo va por contrato.` },
    { q: '¿Qué necesitas del salón?',                   a: `Un espacio de ${P.espacioCabina} cerca de la pista, una toma de corriente y acceso 2 horas antes para montar y probar.` },
    { q: '¿Puedo elegir las canciones?',                a: 'Claro. En la plática de música me das tus imprescindibles y tus prohibidas; el resto lo armo leyendo la pista.' },
    { q: '¿Qué pasa si la fiesta se alarga?',           a: `Se puede extender ahí mismo: la hora extra cuesta ${P.precio.horaExtra} y se paga al final del evento.` },
    { q: '¿Cobras traslado fuera de Monterrey?',        a: 'El área metropolitana va incluida. Santiago, Allende y fuera de Nuevo León se cotizan aparte.' },
  ],
};

export const fecha = {
  titulo: ['¿Qué', 'fecha', 'traes?'],
  campos: {
    fecha: 'Fecha', evento: 'Evento', invitados: 'Invitados', salon: 'Salón',
    invitadosPlaceholder: '120', salonPlaceholder: 'Salón o quinta',
  },
  opcionesEvento: ['Boda', 'XV años', 'Fiesta privada', 'Empresa'],
  enviar: 'Enviar por WhatsApp →',
  errores: {
    fechaVacia: 'Elige la fecha de tu evento.',
    fechaPasada: 'Esa fecha ya pasó. Elige una fecha futura.',
    evento: 'Elige el tipo de evento.',
    invitados: 'Escribe cuántos invitados esperas (más de 0).',
  },
  mensaje: ({ evento, fechaLarga, invitados, salon }: Record<string, string>) =>
    `Hola River, quiero revisar disponibilidad: ${evento} el ${fechaLarga}, ${invitados} invitados` +
    (salon ? ` en ${salon}.` : '.'),
};

export const footer = {
  texto: 'Hecho en Monterrey · Toda el área metropolitana',
  redes: [
    { label: 'Instagram', href: P.instagram },
    { label: 'TikTok', href: P.tiktok },
    { label: 'WhatsApp', href: `https://wa.me/${P.whatsapp}` },
  ],
};

export const mobileCta = {
  texto: 'Revisa tu fecha por WhatsApp →',
  mensajeGenerico: 'Hola River, quiero revisar si mi fecha está libre.',
};

export const seo = {
  title: 'River G. — DJ para bodas, XV años y fiestas en Monterrey',
  description: 'DJ para bodas, XV años y fiestas en Monterrey y su área metropolitana. Armamos la música juntos y leo a la pista toda la noche. Revisa si tu fecha está libre.',
  ogAlt: 'River G., DJ de eventos en Monterrey',
  areaServida: ['Monterrey', 'Área metropolitana de Monterrey'],
};
```


## Nota de implementación (ronda 5, SEO)

- `<html lang="es-MX">` (antes `es`): el sitio es para México; coincide con `og:locale` y el JSON-LD.
- `sitemap-index.xml`/`sitemap-0.xml` vía `@astrojs/sitemap` (usa `site`); `robots.txt` lo genera `src/pages/robots.txt.ts`.
- Iconos (`favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`) generados desde `public/favicon.svg`; `manifest.webmanifest` con `#141210`.
- JSON-LD en `src/lib/jsonld.ts`: `address`, `inLanguage` y `FAQPage` solo con respuestas sin marcador.
