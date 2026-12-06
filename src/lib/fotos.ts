/** Módulos de `import.meta.glob('../assets/photos/*', { eager: true })`, con la clave relativa a src/content/. */
export type MapaFotos<T> = Record<string, { default: T }>;

/** Resuelve el nombre de archivo del JSON a la imagen importada (sigue pasando por astro:assets). */
export function resolverFoto<T>(nombre: string, mapa: MapaFotos<T>): T {
  const mod = mapa[`../assets/photos/${nombre}`];
  if (!mod) {
    throw new Error(`datos.json: la foto "${nombre}" no existe en src/assets/photos/. Pon el archivo ahí o corrige el nombre.`);
  }
  return mod.default;
}
