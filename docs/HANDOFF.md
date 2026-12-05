# River G. — Especificación del sitio (handoff para Claude Code)

Sitio de una sola página para **River G.**, DJ de bodas, XV años y fiestas en Monterrey.
Diseño aprobado: variante **Motion**. Diseño vivo: https://claude.ai/artifact/84RRH1bEyMtRYWUgh7byk8

`design/prototipo-motion.dc.html` es el prototipo exacto: markup, CSS y comportamiento de referencia. Está en el formato de Claude Design (`{{holes}}`, `<sc-for>`, `<sc-if>`, una clase `DCLogic`). **No se usa tal cual**: es la fuente de verdad para copiar estilos, textos, keyframes y lógica.

---

## 1. Stack recomendado

- **Astro** (salida estática), CSS propio (sin Tailwind ni librerías de animación), JS vanilla mínimo en `<script>` de Astro para el hero, el acordeón, el selector de eventos y el menú móvil.
- Fuente: **Archivo** variable de Google Fonts, ejes `wdth 62..125` y `wght 400..900`, también itálica. Preferir self-hosting (`@fontsource-variable/archivo`) con `font-display: swap`.
- Imágenes con `astro:assets` (`<Image>`) en AVIF/WebP, `loading="lazy"` salvo la foto del hero.
- Despliegue sugerido: Vercel o Netlify.

## 2. Tokens de diseño

| Token | Valor | Uso |
| --- | --- | --- |
| `--negro` | `#141210` | Fondo oscuro, texto sobre claros |
| `--hueso` | `#F2EEE8` | Fondo claro, texto sobre oscuros, inputs |
| `--naranja` | `#E4572E` | Acento de marca, CTA principal |
| `--ambar` | `#F2B134` | Secciones, resaltados |
| `--azul` | `#2F49D1` | Sección setlist, letras del logo |
| `--rojo-profundo` | `#A82E14` | Énfasis sobre ámbar (nombre en tema "Vals", "preguntan.") |
| `--gris-texto` | `#57534D` | Texto secundario sobre hueso, placeholders |
| `--gris-oscuro` | `#B3ACA2` | Texto secundario sobre negro |
| `--gris-inactivo` | `#7D776F` | Opciones inactivas sobre negro |
| `--azul-claro` | `#DCE1FA` | Texto secundario sobre azul |
| `--panel` | `#1F1C19` | Tarjeta de evento |
| `--footer` | `#8F897F` | Texto del footer |

**No cambiar estos valores**: todos los pares texto/fondo ya pasan WCAG AA (ver §7).

Tipografía (clases del prototipo):

| Clase | Estilo | Uso |
| --- | --- | --- |
| `.d` | Archivo 900, `font-stretch:125%`, MAYÚSCULAS, `letter-spacing:-0.03em`, `line-height:0.85` | Nombre gigante, nombres de paquetes, "¿Qué fecha traes?" |
| `.h` | Archivo 800, `font-stretch:112%`, `letter-spacing:-0.02em`, `line-height:0.98` | Títulos de sección (h2 = 72px escritorio / 44px móvil) |
| `.ey` | 13px, 700, MAYÚSCULAS, `letter-spacing:0.04em` | Etiquetas pequeñas |
| Cuerpo | Archivo 400–600, 16–18px, `line-height:1.55` | Texto |

Otros: radios 10–24px (píldoras `999px`), contenedor `max-width:1240px` con padding 40px (20px en móvil), secciones con 120px de padding vertical.

## 3. Estructura (en orden)

1. **Hero** (`#inicio`)
   - Menú flotante en píldora (fondo hueso 92%): logo "River G." con punto naranja · Eventos · Cómo trabajo · Paquetes · Preguntas · punto naranja pulsante + "Agenda 2027: quedan [N] sábados" · botón negro "Revisa tu fecha".
   - `<h1>` "River G." gigante y centrado: `clamp(56px,14vw,220px)`.
   - Foto flotante de 300×390 girada, centrada sobre la parte baja del nombre.
   - Abajo a la izquierda: etiqueta "DJ para bodas, XV y fiestas · Monterrey", el texto "Tú pones la fecha, yo pongo la pista. Armamos la música juntos y leo a la gente toda la noche." y el botón "Revisa si tu fecha está libre →".
   - Abajo a la derecha: "Momento: {nombre}", 4 botones de color de 44px y el botón "Pausar animación".
   - **Temas que rotan cada 3.8 s** (fondo, color del nombre, color de texto y foto):

     | Momento | Fondo | Nombre | Texto | Foto |
     | --- | --- | --- | --- | --- |
     | Hora loca | `#E4572E` | `#F2EEE8` | `#141210` | `pista-roja` |
     | Vals | `#F2B134` | `#A82E14` | `#141210` | `vals` |
     | Último set | `#2F49D1` | `#F2B134` | `#F2EEE8` | `pista-azul` |
     | Cena | `#141210` | `#E4572E` | `#F2EEE8` | `quinta` |

     El botón "Revisa si tu fecha está libre" usa fondo = color de texto y texto = color de fondo del tema, para que nunca desaparezca.
2. **Cinta de géneros**: fondo negro, texto ámbar, 28px (20px en móvil), con desplazamiento infinito. Texto: "Reggaetón ✦ Cumbia ✦ Pop en español ✦ House ✦ 2000s ✦ Rock en tu idioma ✦", duplicado para el loop. Va `aria-hidden` y con un texto equivalente oculto visualmente.
3. **Logo que se arma**: fondo ámbar. Las letras R·I·V·E·R G llegan volando con el scroll, en colores naranja / negro / azul / naranja / negro / azul, y un vinilo pequeño que gira hace de punto. Debajo: "Una noche buena se arma pieza por pieza." Todo el logo es decorativo (`aria-hidden`).
4. **¿Qué se festeja?** (`#celebras`): fondo negro.
   - Izquierda: lista de botones Bodas / XV años / Cumpleaños / Posadas / Empresa; la opción activa va en hueso con "→".
   - Derecha: tarjeta con foto (crossfade), nombre, descripción y "Desde $[PRECIO]".
   - Cambia con clic y con hover. Textos en el prototipo (`evs`).
5. **Setlist** (`#setlist`): fondo azul.
   - Título "Tu noche, *rola por rola.*" y un párrafo.
   - Lista de horarios: Recepción y cóctel 20:00 · Entrada de novios 21:30 · Vals y humo 22:45 · **Se abre la pista 23:00** (renglón ámbar con ecualizador) · Hora loca 00:30 · Último set 02:00.
   - Nota: "Ejemplo de una boda de 150 invitados."
6. **Paquetes** (`#paquetes`): fondo hueso. Título "Precios claros, *sin letra chiquita.*" y 3 tarjetas:
   - Casa (negra): hasta [80] invitados · 4 h · sonido y luces · $[PRECIO].
   - Pista (naranja, sticker "El más pedido"): bodas y XV hasta [150] · 5 h · humo y coordinación de momentos · $[PRECIO].
   - Full (ámbar): 6 h o más · pista iluminada o pantalla con aliados · "A cotizar".
7. **Reseñas**: fondo naranja.
   - Título "Lo que dicen en la pista." con la nota "Reseñas de ejemplo…".
   - 3 gafetes "River G. · Acceso total" colgando de cordones de 60, 110 y 40px, con giros de −5°, 4° y −3°.
8. **Preguntas** (`#preguntas`): fondo ámbar.
   - Título "Lo que todos *preguntan.*" con un párrafo.
   - Acordeón de 6 preguntas con la primera abierta; el "+" gira a "×" dentro de un círculo negro. Textos en el prototipo (`faqs`).
9. **¿Qué fecha traes?** (`#fecha`) + footer: fondo negro.
   - Formulario: Fecha (date), Evento (select), Invitados (number), Salón (text) y el botón naranja "Enviar por WhatsApp →".
   - Footer: "Hecho en Monterrey · Toda el área metropolitana" · Instagram · TikTok · WhatsApp.
10. **Solo móvil**: barra fija abajo, "Revisa tu fecha por WhatsApp →".

## 4. Animaciones

Todas existen en el prototipo; los keyframes están en su `<style>`.

| Elemento | Disparo | Detalle |
| --- | --- | --- |
| Hero: tema | Temporizador 3.8 s | Transición de `background-color` y `color` de 0.7 s; fotos apiladas con crossfade de opacidad de 0.7 s |
| Hero: foto | Loop | `float` 6 s (sube 12px y oscila entre −4° y −2°) |
| Punto de agenda | Loop | `pulse` 1.4 s |
| Cinta de géneros | Loop | `tick` 26 s lineal, `translateX(-50%)` |
| Letras del logo | Scroll | `build`: desde `translate(var(--x),var(--y)) rotate(var(--r))` con opacidad 0; `animation-timeline: --b` (view timeline de la sección), rango `entry 5% cover 45%` |
| Letras del logo | Loop | `beat` 1 s, ola con 0.12 s de desfase por letra; en hover la letra se pone hueso y va a 0.5 s |
| Vinilo | Loop | `spin` 1.6 s |
| Títulos h2 | Scroll | `rise`: 40px y opacidad, rango `entry 0% entry 60%` |
| Lista de eventos / FAQ | Scroll | `sl`: −90px desde la izquierda |
| Tarjeta de evento | Scroll | `sr`: 140px desde la derecha con 4° de giro |
| Foto de evento | Loop | `kb` (Ken Burns) 9 s, escala 1.1 alternada |
| Barra del setlist | Scroll | `grow`: `scaleY` de 0 a 1, rango `cover 15% cover 75%` |
| Ecualizador | Loop | 4 barras `eq` 0.9 s con desfases |
| Tarjetas de paquetes | Scroll | `fan`: desde 90px abajo con giros −8°/0°/8° |
| Tarjetas de paquetes | Hover | Suben 10px y giran −1° |
| Gafetes | Scroll + loop | `drop` desde −56px; `sway` alrededor de `--r` (5 s, 6 s y 5.5 s) |
| Acordeón | Clic | `grid-template-rows: 0fr → 1fr` en 0.4 s; el "+" rota 45° |
| "¿Qué fecha traes?" | Scroll | Una palabra por lado: `sl`, `sr`, `rise` |
| CTAs | Hover | `scale(1.05) rotate(-1deg)` |

**Reglas obligatorias:**
- Las animaciones por scroll van dentro de `@supports (animation-timeline: view())`. En navegadores sin soporte, el contenido debe verse en su estado final; nunca invisible. Opcional: un fallback con IntersectionObserver.
- `@media (prefers-reduced-motion: reduce)` apaga **todas** las animaciones y transiciones, y el hero arranca en pausa.
- El botón "Pausar animación" agrega `.paused` a la raíz y pausa todo lo que tenga la clase `.loop` (cumple WCAG 2.2.2). También detiene la rotación del hero.

## 5. Responsive (≤ 760px)

Las reglas exactas están en el `@media (max-width:760px)` del prototipo.
- La píldora muestra el punto pulsante + "Agenda 2027 abierta" y un botón "Menú/Cerrar"; el logo y los enlaces se ocultan.
- El menú abre un panel hueso con los 4 enlaces, la línea de agenda y el botón "Revisa tu fecha →". Se cierra al tocar un enlace.
- Hero: el nombre a `12.5vw`, la foto en flujo (230×290) debajo del nombre, y el texto, los botones y los colores alineados a la izquierda.
- El logo armado a `12vw`, las opciones de eventos a 26px, la foto del evento a 240px de alto, el FAQ a 18px y "¿Qué fecha traes?" a `15vw`.
- El formulario va en 1 columna. Barra fija inferior `.m-cta`.
- El `input[type=date]` en iOS necesita `appearance:none; min-width:0; height:48px; text-align:left` (ya resuelto en el prototipo).

## 6. Formulario → WhatsApp

- Al enviar, validar: fecha requerida y no pasada, evento requerido, invitados > 0. Mostrar los errores junto al campo y enlazados con `aria-describedby`.
- Abrir `https://wa.me/52[NUMERO]?text=` con un mensaje codificado, por ejemplo: `Hola River, quiero revisar disponibilidad: {Evento} el {fecha larga en español}, {invitados} invitados en {salón}.`
- Todos los botones "Revisa tu fecha" llevan a `#fecha`; el de la barra móvil puede abrir WhatsApp directo con un mensaje genérico.

## 7. Accesibilidad (ya auditado, mantener)

- Contrastes verificados (AA): texto normal ≥ 4.5:1, texto grande ≥ 3:1. No aclarar grises ni cambiar `#A82E14`, `#7D776F` ni `#DCE1FA`.
- Foco visible en todo: `outline:3px solid #F2EEE8` + `box-shadow:0 0 0 6px #141210`.
- Lectores de pantalla:
  - Las fotos inactivas del hero y de eventos llevan `aria-hidden`.
  - El logo animado y la cinta de géneros son decorativos, con texto equivalente oculto visualmente (clase `.vh`, **no** usar `.sr` porque choca con la animación).
  - Los botones de momento y de evento llevan `aria-pressed`; el acordeón lleva `aria-expanded`, y las respuestas cerradas `visibility:hidden`.
- Áreas táctiles de 44px como mínimo. `lang="es"`. Un solo `<h1>`.
- Pendientes: probar con VoiceOver y NVDA, y validar con axe.

## 8. SEO y rendimiento

- `<title>`: "River G. — DJ para bodas, XV años y fiestas en Monterrey". Meta description, Open Graph e imagen OG de 1200×630.
- JSON-LD `LocalBusiness` (tipo `EntertainmentBusiness`) con nombre, área (Monterrey y área metropolitana), teléfono, redes y rango de precios cuando existan.
- Objetivos: LCP < 2.5 s en 4G, CLS < 0.1, Lighthouse ≥ 95 en accesibilidad, SEO y buenas prácticas.
- Precargar solo la primera foto del hero; las otras 3 con `loading="lazy"`.

## 9. Assets

`assets/mock/*.webp` son **fotos de prueba generadas** (siluetas y luces) y deben reemplazarse por fotos reales de River.

| Archivo | Usada en | ID en el prototipo |
| --- | --- | --- |
| `pista-roja.webp` | Hero "Hora loca", evento Cumpleaños | `4ffb79a3…` |
| `vals.webp` | Hero "Vals", evento Bodas | `109d93e8…` |
| `pista-azul.webp` | Hero "Último set" | `b3842524…` |
| `quinta.webp` | Hero "Cena", evento Posadas | `21145a5c…` |
| `xv.webp` | Evento XV años | `da1e6532…` |
| `cabina.webp` | Evento Empresa | `2f616f2f…` |
| `bokeh.webp` | Libre (fondos, OG) | `244b0790…` |

## 10. Datos pendientes (marcadores en el diseño)

- `[N]` sábados disponibles en 2027
- `$[PRECIO]` de cada paquete, de la hora extra y "Desde" de cada evento
- `[80]` / `[150]` invitados por paquete
- `[3]` meses de anticipación · `[X]%` de anticipo · `[X]` días para liquidar · `[3×2 m]` de espacio para la cabina
- Número de WhatsApp, links de Instagram y TikTok
- 3 reseñas reales (texto, nombre, evento, salón)
- Fotos reales

Guárdalos en un solo archivo de contenido (p. ej. `src/content/site.ts`) para que se editen sin tocar los componentes.

## 11. Criterios de aceptación

- [ ] Se ve igual que el prototipo a 1440px y a 390px.
- [ ] Todas las animaciones de §4 funcionan en Chrome y Safari recientes; en Firefox el contenido se ve completo.
- [ ] "Reducir movimiento" y "Pausar animación" detienen todo lo que se mueve en loop.
- [ ] Navegación completa con teclado y foco siempre visible.
- [ ] El formulario valida y abre WhatsApp con el mensaje correcto.
- [ ] Lighthouse ≥ 95 en accesibilidad, SEO y buenas prácticas; ≥ 85 en rendimiento en móvil.
- [ ] Sin texto, logos ni imágenes de terceros.
