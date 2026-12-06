import { esMarcador } from './marcador';

interface Entrada {
  url: string; ogImagen: string; name: string; description: string; areaServida: string[];
  whatsapp: string; redes: string[]; precio: { casa: string; pista: string };
  faq: { q: string; a: string }[];
}

/** JSON-LD: teléfono, redes, precios y FAQ solo cuando ya no son marcadores. */
export function construirJsonLd(e: Entrada): Record<string, unknown> {
  const sameAs = e.redes.filter((h) => h.startsWith('http') && !esMarcador(h) && !h.includes('wa.me'));
  const negocio: Record<string, unknown> = {
    '@type': 'EntertainmentBusiness',
    name: e.name,
    description: e.description,
    url: e.url,
    image: e.ogImagen,
    inLanguage: 'es-MX',
    address: { '@type': 'PostalAddress', addressLocality: 'Monterrey', addressRegion: 'Nuevo León', addressCountry: 'MX' },
    areaServed: e.areaServida.map((name) => ({ '@type': 'Place', name })),
  };
  if (!esMarcador(e.whatsapp)) negocio.telephone = `+${e.whatsapp}`;
  if (sameAs.length) negocio.sameAs = sameAs;
  if (!esMarcador(e.precio.casa) && !esMarcador(e.precio.pista)) negocio.priceRange = `${e.precio.casa}–${e.precio.pista}`;

  const graph: Record<string, unknown>[] = [negocio];
  const preguntas = e.faq.filter((f) => !esMarcador(f.a));
  if (preguntas.length) {
    graph.push({
      '@type': 'FAQPage',
      inLanguage: 'es-MX',
      mainEntity: preguntas.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
