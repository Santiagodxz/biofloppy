import type { Progreso } from "./motor.ts";

/** Una actividad de repaso. Todas trabajan los mismos conceptos. */
export type Actividad =
  | { readonly tipo: "voltear"; readonly id: string }
  | { readonly tipo: "emparejar"; readonly ids: readonly string[] }
  | { readonly tipo: "ordenar"; readonly id: string }
  | { readonly tipo: "comprobar"; readonly id: string };

export interface ConceptoMinimo {
  readonly id: string;
  /** Tiene partes que se pueden ordenar. */
  readonly secuencia: boolean;
}

/** Cuántas parejas caben sin dejar la sesión sin tarjetas para voltear. */
const parejasPara = (quedan: number) => (quedan >= 7 ? 4 : quedan >= 5 ? 3 : 0);

/**
 * Reparte los conceptos en actividades distintas. Recordar sin opciones a la
 * vista es lo principal, así que casi todo se voltea. Una pregunta de opciones
 * aparece como mucho cada cinco conceptos, y solo para comprobar lo que la
 * persona dice que ya sabe.
 */
export function armarSesion(
  conceptos: readonly ConceptoMinimo[],
  progreso: Pick<Progreso, "fichas">,
): Actividad[] {
  const resto = [...conceptos];
  const sacar = (cumple: (c: ConceptoMinimo) => boolean, cuantos: number) => {
    const fuera: ConceptoMinimo[] = [];
    for (let i = resto.length - 1; i >= 0 && fuera.length < cuantos; i--) {
      const c = resto[i];
      if (c && cumple(c)) fuera.unshift(...resto.splice(i, 1));
    }
    return fuera;
  };
  const seguro = (c: ConceptoMinimo) => {
    const f = progreso.fichas.get(c.id);
    return !!f && f.acierto && f.repasos >= 2;
  };
  const ordenar = sacar((c) => c.secuencia, 1);
  const comprobar = sacar(seguro, Math.floor(conceptos.length / 5));
  const parejas = sacar(() => true, parejasPara(resto.length));

  const voltear: Actividad[] = resto.map((c) => ({ tipo: "voltear", id: c.id }));
  const otras: Actividad[] = [
    ...(parejas.length ? [{ tipo: "emparejar" as const, ids: parejas.map((c) => c.id) }] : []),
    ...ordenar.map((c) => ({ tipo: "ordenar" as const, id: c.id })),
    ...comprobar.map((c) => ({ tipo: "comprobar" as const, id: c.id })),
  ];
  // Intercala: cada pocas tarjetas, una actividad distinta.
  const paso = Math.max(1, Math.ceil(voltear.length / (otras.length + 1)));
  const sesion: Actividad[] = [];
  while (voltear.length || otras.length) {
    sesion.push(...voltear.splice(0, paso));
    const otra = otras.shift();
    if (otra) sesion.push(otra);
  }
  return sesion;
}
