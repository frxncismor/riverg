import { describe, it, expect } from 'vitest';
import { construirJsonLd as build } from './jsonld';

const construirJsonLd = (i: Parameters<typeof build>[0]) => {
  const g = build(i)['@graph'] as any[];
  return { negocio: g[0], faq: g.find((n) => n['@type'] === 'FAQPage') };
};

const base = {
  url: 'https://x.test', ogImagen: 'https://x.test/og.jpg', name: 'N', description: 'D',
  areaServida: ['Monterrey'], whatsapp: '52[NUMERO]', redes: [] as string[], precio: { casa: '$[P]', pista: '$[P]' },
};
const faq = [
  { q: 'Completa', a: 'Respuesta real.' },
  { q: 'Pendiente', a: 'Cuesta $[PRECIO].' },
];

describe('construirJsonLd', () => {
  it('incluye address e inLanguage', () => {
    const j = construirJsonLd({ ...base, faq: [] }).negocio;
    expect(j.inLanguage).toBe('es-MX');
    expect(j.address).toEqual({ '@type': 'PostalAddress', addressLocality: 'Monterrey', addressRegion: 'Nuevo León', addressCountry: 'MX' });
  });
  it('FAQPage solo con respuestas sin marcador', () => {
    const f = construirJsonLd({ ...base, faq }).faq.mainEntity as any[];
    expect(f).toHaveLength(1);
    expect(f[0].name).toBe('Completa');
    expect(f[0].acceptedAnswer.text).toBe('Respuesta real.');
  });
  it('sin FAQ válidas no emite mainEntity', () => {
    expect(construirJsonLd({ ...base, faq: [faq[1]] }).faq).toBeUndefined();
  });
  it('no filtra teléfono ni precio marcadores', () => {
    const j = construirJsonLd({ ...base, faq: [] }).negocio;
    expect('telephone' in j).toBe(false);
    expect('priceRange' in j).toBe(false);
  });
});
