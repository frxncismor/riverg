import { describe, it, expect } from 'vitest';
import { siguiente, etiquetaPausa } from './hero';

describe('siguiente', () => {
  it('avanza al siguiente índice', () => expect(siguiente(0, 4)).toBe(1));
  it('vuelve a 0 al final', () => expect(siguiente(3, 4)).toBe(0));
  it('con total 0 devuelve 0', () => expect(siguiente(0, 0)).toBe(0));
});

describe('etiquetaPausa', () => {
  const t = { pausar: 'Pausar animación', reanudar: 'Reanudar animación' };
  it('en marcha ofrece pausar', () => expect(etiquetaPausa(false, t)).toBe('Pausar animación'));
  it('en pausa ofrece reanudar', () => expect(etiquetaPausa(true, t)).toBe('Reanudar animación'));
});
