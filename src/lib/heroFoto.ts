import { getImage } from 'astro:assets';
import { hero } from '../content/site';

/** Medidas de las fotos del hero (300×390 a 2x). Compartidas por <Image> y el preload. */
export const HERO_ANCHO = 600;
export const HERO_ALTO = 780;
/** Anchos servidos (srcset) y `sizes`: 230 px en móvil, 300 px en escritorio. */
export const HERO_WIDTHS = [300, 460, 600];
export const HERO_SIZES = '(max-width:760px) 230px, 300px';

/** Imagen optimizada de la 1.ª foto, con los mismos parámetros que el <Image> del Hero. */
export function heroFotoPrincipal() {
  return getImage({ src: hero.momentos[0].foto, width: HERO_ANCHO, height: HERO_ALTO, widths: HERO_WIDTHS, sizes: HERO_SIZES });
}
