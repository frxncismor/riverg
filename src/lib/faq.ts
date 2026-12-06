/** Índice abierto tras pulsar `k` (-1 = ninguna). Una sola pregunta abierta a la vez. */
export function alternar(abierta: number, k: number): number {
  return abierta === k ? -1 : k;
}
