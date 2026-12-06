import { fecha, P } from '../content/site';

export type Campos = { fecha: string; evento: string; invitados: string; salon: string };
export type Errores = Partial<Record<'fecha' | 'evento' | 'invitados', string>>;

/** Parsea YYYY-MM-DD como fecha local (no UTC). */
export function parseFecha(valor: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

export function validar(c: Campos, ahora: Date = new Date()): Errores {
  const e: Errores = {};
  const d = parseFecha(c.fecha);
  if (!d) e.fecha = fecha.errores.fechaVacia;
  else if (d < new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate())) e.fecha = fecha.errores.fechaPasada;
  if (!c.evento.trim()) e.evento = fecha.errores.evento;
  const n = Number(c.invitados);
  if (c.invitados.trim() === '' || !Number.isFinite(n) || n <= 0) e.invitados = fecha.errores.invitados;
  return e;
}

export function fechaLarga(valor: string): string {
  const d = parseFecha(valor);
  if (!d) return '';
  return new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

export function urlWhatsApp(c: Campos): string {
  const mensaje = fecha.mensaje({
    evento: c.evento,
    fechaLarga: fechaLarga(c.fecha),
    invitados: c.invitados,
    salon: c.salon.trim(),
  });
  return `https://wa.me/${P.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
