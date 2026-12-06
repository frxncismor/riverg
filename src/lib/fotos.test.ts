import { describe, it, expect } from 'vitest';
import { resolverFoto } from './fotos';

const mapa = { '../assets/photos/vals.webp': { default: 'IMG-VALS' } } as Record<string, { default: string }>;

describe('resolverFoto', () => {
  it('resuelve una foto existente', () => expect(resolverFoto('vals.webp', mapa)).toBe('IMG-VALS'));
  it('lanza un error claro si la foto no existe', () => {
    expect(() => resolverFoto('no-existe.webp', mapa)).toThrow(/no-existe\.webp.*src\/assets\/photos/);
  });
});
