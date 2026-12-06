import { describe, it, expect } from 'vitest';
import { alternar } from './faq';

describe('alternar (una sola pregunta abierta)', () => {
  it('abrir otra cierra la actual', () => expect(alternar(0, 2)).toBe(2));
  it('pulsar la abierta la cierra', () => expect(alternar(2, 2)).toBe(-1));
  it('con todas cerradas abre la pulsada', () => expect(alternar(-1, 1)).toBe(1));
});
