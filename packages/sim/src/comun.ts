/** Duración de un paso de simulación, en segundos. */
export const PASO = 1 / 60;

export interface Vec {
  readonly x: number;
  readonly y: number;
}

/** Lo que hace quien juega en un paso. `x` e `y` van de -1 a 1. */
export interface Entradas {
  readonly x: number;
  readonly y: number;
  readonly accion: boolean;
}

export const SIN_ENTRADAS: Entradas = { x: 0, y: 0, accion: false };

export interface Resultado<E, V> {
  readonly estado: E;
  readonly eventos: readonly V[];
}

/** Generador con semilla (mulberry32). Devuelve el valor y el estado siguiente. */
export function azar(estado: number): [valor: number, siguiente: number] {
  const s = (estado + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return [((t ^ (t >>> 14)) >>> 0) / 4294967296, s];
}

/** Secuencia de azar para construir niveles. */
export function crearAzar(semilla: number): () => number {
  let s = semilla | 0;
  return () => {
    const [v, n] = azar(s);
    s = n;
    return v;
  };
}

export const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const mezclar = (a: number, b: number, t: number) => a + (b - a) * t;

export function escalonSuave(a: number, b: number, v: number): number {
  const t = limitar((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export const distancia = (a: Vec, b: Vec) => Math.hypot(a.x - b.x, a.y - b.y);

/** Limita la dirección pedida a longitud 1. */
export function direccion(e: Entradas): Vec {
  const l = Math.hypot(e.x, e.y);
  if (l < 0.12) return { x: 0, y: 0 };
  return l > 1 ? { x: e.x / l, y: e.y / l } : { x: e.x, y: e.y };
}

/** Gira `actual` hacia `meta` sin pasar de `maximo` radianes. */
export function girarHacia(actual: number, meta: number, maximo: number): number {
  let d = (meta - actual) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return actual + limitar(d, -maximo, maximo);
}
