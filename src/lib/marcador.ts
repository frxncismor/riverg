/** Un valor pendiente de definir: lleva [corchetes] o es el enlace vacío '#'. No debe salir en el JSON-LD. */
export const esMarcador = (v: string): boolean => v.includes('[') || v === '#';
