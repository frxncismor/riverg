// Todo el texto visible del sitio. Los datos que cambian (contacto, precios, reseñas, fotos) viven en datos.json.
// Lo que va entre [corchetes] es un dato pendiente (HANDOFF §10).
import datosJson from './datos.json';
import { resolverFoto, type MapaFotos } from '../lib/fotos';

/** Forma de datos.json: si falta un campo o cambia de tipo, `astro check` falla. */
export interface Datos {
  sabadosLibres: string;
  whatsapp: string;                  // solo dígitos, con lada 52
  instagram: string;
  tiktok: string;
  precio: {
    casa: string; pista: string; horaExtra: string;
    desde: { bodas: string; xv: string; cumple: string; posadas: string; empresa: string };
  };
  invitados: { casa: string; pista: string };
  anticipacionMeses: string;
  anticipoPct: string;
  diasLiquidar: string;
  espacioCabina: string;
  resenas: { cita: string; nombre: string; evento: string; lugar: string }[];
  fotos: {
    hero: { horaLoca: string; vals: string; ultimoSet: string; cena: string };
    eventos: { bodas: string; xv: string; cumple: string; posadas: string; empresa: string };
  };
}

const datos: Datos = datosJson;

const modulosFotos = import.meta.glob('../assets/photos/*.{webp,jpg,jpeg,png,avif}', { eager: true }) as MapaFotos<ImageMetadata>;
const foto = (nombre: string) => resolverFoto(nombre, modulosFotos);

export const P = {
  sabadosLibres: datos.sabadosLibres,
  whatsapp: datos.whatsapp,
  instagram: datos.instagram,
  tiktok: datos.tiktok,
  precio: datos.precio,
  invitados: datos.invitados,
  anticipacionMeses: datos.anticipacionMeses,
  anticipoPct: datos.anticipoPct,
  diasLiquidar: datos.diasLiquidar,
  espacioCabina: datos.espacioCabina,
};

const F = {
  hero: {
    horaLoca: foto(datos.fotos.hero.horaLoca), vals: foto(datos.fotos.hero.vals),
    ultimoSet: foto(datos.fotos.hero.ultimoSet), cena: foto(datos.fotos.hero.cena),
  },
  eventos: {
    bodas: foto(datos.fotos.eventos.bodas), xv: foto(datos.fotos.eventos.xv), cumple: foto(datos.fotos.eventos.cumple),
    posadas: foto(datos.fotos.eventos.posadas), empresa: foto(datos.fotos.eventos.empresa),
  },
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
    { nombre: 'Hora loca',  bg: 'var(--naranja)', word: 'var(--hueso)',         ink: 'var(--negro)', foto: F.hero.horaLoca, alt: 'Pista con las manos arriba bajo luces rojas' },
    { nombre: 'Vals',       bg: 'var(--ambar)',   word: 'var(--rojo-profundo)', ink: 'var(--negro)', foto: F.hero.vals, alt: 'Humo bajo y luz blanca para el vals' },
    { nombre: 'Último set', bg: 'var(--azul)',    word: 'var(--ambar)',         ink: 'var(--hueso)', foto: F.hero.ultimoSet, alt: 'Pista con luces azules' },
    { nombre: 'Cena',       bg: 'var(--negro)',   word: 'var(--naranja)',       ink: 'var(--hueso)', foto: F.hero.cena, alt: 'Quinta de noche con focos colgantes' },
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
    { nombre: 'Bodas',      foto: F.eventos.bodas, desde: P.precio.desde.bodas,   texto: 'Cena tranquila, fiesta con todo. Coordino entradas, brindis y vals con tu planner.' },
    { nombre: 'XV años',    foto: F.eventos.xv, desde: P.precio.desde.xv,      texto: 'Lo que ella quiere escuchar y lo que baila la familia, con cada momento bien marcado.' },
    { nombre: 'Cumpleaños', foto: F.eventos.cumple, desde: P.precio.desde.cumple,  texto: 'De la carne asada al antro: empieza tranqui y sube cuando la gente lo pide.' },
    { nombre: 'Posadas',    foto: F.eventos.posadas, desde: P.precio.desde.posadas, texto: 'Música para convivir y una pista que se arma sola después de la cena.' },
    { nombre: 'Empresa',    foto: F.eventos.empresa, desde: P.precio.desde.empresa, texto: 'Cenas de equipo y lanzamientos: ambiente a volumen de plática y cierre con fiesta.' },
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
  lista: [ // who = `${nombre} · ${evento}, ${lugar}`; texto y nombres en datos.json, diseño aquí
    { ...datos.resenas[0], giro: '-5deg', dur: '5s',   cordon: '60px' },
    { ...datos.resenas[1], giro: '4deg',  dur: '6s',   cordon: '110px' },
    { ...datos.resenas[2], giro: '-3deg', dur: '5.5s', cordon: '40px' },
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
  credito: { texto: 'Hecho por @frxncismor', href: 'https://frxncismor.dev' },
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

export const noEncontrado = {
  title: 'Página no encontrada — River G.',
  descripcion: 'Esta página no existe.',
  eyebrow: 'Error 404',
  titulo: 'Esta página no existe',
  enlace: 'Volver al inicio',
};
