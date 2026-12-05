/** Siguiente índice de la rotación del hero (circular). */
export function siguiente(i: number, total: number): number {
  return total > 0 ? (i + 1) % total : 0;
}

/** Texto del botón de pausa según el estado. */
export function etiquetaPausa(pausado: boolean, t: { pausar: string; reanudar: string }): string {
  return pausado ? t.reanudar : t.pausar;
}
