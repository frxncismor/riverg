import { describe, it, expect } from 'vitest';
import { esMarcador } from './marcador';

describe('esMarcador', () => {
  it('detecta corchetes', () => {
    expect(esMarcador('52[NUMERO]')).toBe(true);
    expect(esMarcador('$[PRECIO]')).toBe(true);
    expect(esMarcador('[3×2 m]')).toBe(true);
  });
  it('detecta el enlace vacío #', () => expect(esMarcador('#')).toBe(true));
  it('un valor real no es marcador', () => {
    expect(esMarcador('5218112345678')).toBe(false);
    expect(esMarcador('$4,500')).toBe(false);
    expect(esMarcador('https://instagram.com/riverg')).toBe(false);
  });
});
