import { describe, it, expect } from 'vitest';
import { P, hero, eventos, resenas } from './site';

describe('site.ts toma los datos de datos.json', () => {
  it('P conserva los valores de siempre', () => {
    expect(P).toEqual({
      sabadosLibres: '[N]', whatsapp: '52[NUMERO]', instagram: '#', tiktok: '#',
      dominio: 'https://riverg.c19de1c.workers.dev',
      precio: { casa: '$[PRECIO]', pista: '$[PRECIO]', horaExtra: '$[PRECIO]',
        desde: { bodas: '$[PRECIO]', xv: '$[PRECIO]', cumple: '$[PRECIO]', posadas: '$[PRECIO]', empresa: '$[PRECIO]' } },
      invitados: { casa: '[80]', pista: '[150]' },
      anticipacionMeses: '[3]', anticipoPct: '[X]%', diasLiquidar: '[X]', espacioCabina: '[3×2 m]',
    });
  });
  it('las reseñas conservan texto y diseño', () => {
    expect(resenas.lista).toHaveLength(3);
    expect(resenas.lista[0]).toMatchObject({ cita: '[Lo que pasó en la pista y por qué lo recomiendan.]', nombre: '[Nombre]', evento: 'Boda', lugar: '[Salón]', giro: '-5deg', dur: '5s', cordon: '60px' });
    expect(resenas.lista[2]).toMatchObject({ evento: 'Posada', lugar: '[Empresa]', giro: '-3deg', dur: '5.5s', cordon: '40px' });
  });
  it('las fotos del hero y los eventos están asignadas en el mismo orden', () => {
    expect(hero.momentos.map((m) => m.nombre)).toEqual(['Hora loca', 'Vals', 'Último set', 'Cena']);
    expect(eventos.lista.map((e) => e.nombre)).toEqual(['Bodas', 'XV años', 'Cumpleaños', 'Posadas', 'Empresa']);
    expect(hero.momentos[0].foto).toBe(eventos.lista[2].foto); // pista roja
    expect(hero.momentos[1].foto).toBe(eventos.lista[0].foto); // vals
    expect(hero.momentos[3].foto).toBe(eventos.lista[3].foto); // quinta
  });
  it('desde de cada evento sale de P.precio.desde', () => {
    expect(eventos.lista.map((e) => e.desde)).toEqual(Array(5).fill('$[PRECIO]'));
  });
});
