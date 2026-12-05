import { describe, it, expect } from 'vitest';
import { validar, fechaLarga, urlWhatsApp, parseFecha } from './fecha';
import { fecha, P } from '../content/site';

const hoy = new Date(2027, 0, 15, 18, 30);
const ok = { fecha: '2027-03-20', evento: 'Boda', invitados: '120', salon: '' };

describe('validar', () => {
  it('acepta datos correctos', () => expect(validar(ok, hoy)).toEqual({}));
  it('fecha vacía', () => expect(validar({ ...ok, fecha: '' }, hoy).fecha).toBe(fecha.errores.fechaVacia));
  it('fecha pasada', () => expect(validar({ ...ok, fecha: '2027-01-14' }, hoy).fecha).toBe(fecha.errores.fechaPasada));
  it('hoy es válido aunque ya sea tarde', () => expect(validar({ ...ok, fecha: '2027-01-15' }, hoy).fecha).toBeUndefined());
  it('evento vacío', () => expect(validar({ ...ok, evento: '' }, hoy).evento).toBe(fecha.errores.evento));
  it.each(['0', '-3', '', 'abc'])('invitados inválidos (%s)', (v) =>
    expect(validar({ ...ok, invitados: v }, hoy).invitados).toBe(fecha.errores.invitados));
  it('salón es opcional', () => expect(validar({ ...ok, salon: '' }, hoy)).toEqual({}));
  it('reúne varios errores', () =>
    expect(Object.keys(validar({ fecha: '', evento: '', invitados: '0', salon: '' }, hoy))).toEqual(['fecha', 'evento', 'invitados']));
});

describe('parseFecha', () => {
  it('usa hora local', () => {
    const d = parseFecha('2027-03-20')!;
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2027, 2, 20, 0]);
  });
  it('rechaza formato inválido', () => expect(parseFecha('x')).toBeNull());
});

describe('fechaLarga', () => {
  it('en español', () => expect(fechaLarga('2027-03-20')).toBe('sábado, 20 de marzo de 2027'));
});

describe('urlWhatsApp', () => {
  it('codifica el mensaje y usa el número', () => {
    const u = urlWhatsApp({ fecha: '2027-03-20', evento: 'XV años', invitados: '120', salon: 'Quinta Los Pinos' });
    expect(u.startsWith(`https://wa.me/${P.whatsapp}?text=`)).toBe(true);
    const texto = decodeURIComponent(u.split('?text=')[1]);
    expect(texto).toBe('Hola River, quiero revisar disponibilidad: XV años el sábado, 20 de marzo de 2027, 120 invitados en Quinta Los Pinos.');
    expect(u).not.toContain(' ');
  });
  it('sin salón termina en punto', () => {
    const u = urlWhatsApp({ fecha: '2027-03-20', evento: 'Boda', invitados: '80', salon: '  ' });
    expect(decodeURIComponent(u)).toMatch(/80 invitados\.$/);
  });
});
