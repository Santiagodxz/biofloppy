import {
  LECCIONES,
  type Leccion,
  leccionesDe,
  TARJETAS_CURSO,
  type Tarjeta,
} from "@biofloppy/content";
import type { Progreso } from "@biofloppy/learning";

type Parte = Pick<Progreso, "lecciones"> | null;

export const estaHecha = (p: Parte, id: string): boolean => p?.lecciones.has(id) ?? false;

/** La primera lección sin hacer, o null si el curso está completo. */
export const leccionPendiente = (p: Parte): Leccion | null =>
  LECCIONES.find((l) => !estaHecha(p, l.id)) ?? null;

export const cuantasHechas = (p: Parte): number =>
  LECCIONES.filter((l) => estaHecha(p, l.id)).length;

export const moduloCompleto = (p: Parte, modulo: string): boolean =>
  leccionesDe(modulo).every((l) => estaHecha(p, l.id));

export const leccion = (id: string): Leccion => {
  const l = LECCIONES.find((x) => x.id === id);
  if (!l) throw new Error(`Lección desconocida: ${id}`);
  return l;
};

/** La tarjeta que da una lección. */
export const tarjetaDe = (l: Leccion): Tarjeta => {
  const t = TARJETAS_CURSO.find((x) => x.leccion === l.id);
  if (!t) throw new Error(`Lección sin tarjeta: ${l.id}`);
  return t;
};
