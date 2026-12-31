import { NIVELES, type Nivel, type NivelId, type Tarjeta } from "@biofloppy/content";
import type { Progreso } from "@biofloppy/learning";

type Parte = Pick<Progreso, "niveles" | "completas" | "tutorial" | "tarjetas" | "lecciones"> | null;

/** Quien completó la misión antes de que hubiera niveles los tiene todos. */
export const estaSuperado = (p: Parte, id: NivelId): boolean =>
  id === "placa"
    ? (p?.tutorial ?? false)
    : (p?.niveles.has(id) ?? false) || (p?.completas.has("estomago") ?? false);

export const NIVELES_MISION = NIVELES.filter((n) => n.numero > 0);

/** La placa y el primer nivel siempre están abiertos; los demás, al superar el anterior. */
export function estaAbierto(p: Parte, n: Nivel): boolean {
  if (n.numero <= 1 || estaSuperado(p, n.id)) return true;
  const anterior = NIVELES.find((x) => x.numero === n.numero - 1);
  return !!anterior && estaSuperado(p, anterior.id);
}

/** El primer nivel sin superar, o null si la región está completa. */
export const nivelPendiente = (p: Parte): Nivel | null =>
  NIVELES_MISION.find((n) => !estaSuperado(p, n.id)) ?? null;

export const estaConseguida = (p: Parte, t: Tarjeta): boolean =>
  (p?.tarjetas.has(t.id) ?? false) ||
  (t.nivel !== undefined && estaSuperado(p, t.nivel)) ||
  (t.leccion !== undefined && (p?.lecciones.has(t.leccion) ?? false));

export const nivel = (id: NivelId): Nivel => {
  const n = NIVELES.find((x) => x.id === id);
  if (!n) throw new Error(`Nivel desconocido: ${id}`);
  return n;
};

/** El nombre dentro de una frase: "El moco" pasa a "el moco". */
export const enFrase = (nombre: string): string => nombre.charAt(0).toLowerCase() + nombre.slice(1);
