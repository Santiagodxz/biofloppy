import { z } from "zod";
import { CASO_ESTOMAGO, LEYENDA_RECEPTOR, PASOS_GRAM } from "./caso-estomago.ts";
import { Caso, Fuente, Microbio, PasoTincion, Pregunta, Recurso, Region } from "./esquemas.ts";
import { FUENTES } from "./fuentes.ts";
import { MICROBIOS } from "./microbios.ts";
import { PREGUNTAS } from "./preguntas.ts";
import { RECURSOS } from "./recursos.ts";
import { REGIONES } from "./regiones.ts";

export interface Contenido {
  readonly fuentes: readonly unknown[];
  readonly preguntas: readonly unknown[];
  readonly microbios: readonly unknown[];
  readonly regiones: readonly unknown[];
  readonly casos: readonly unknown[];
  readonly pasosGram: readonly unknown[];
  readonly recursos: readonly unknown[];
}

export const CONTENIDO: Contenido = {
  fuentes: FUENTES,
  preguntas: PREGUNTAS,
  microbios: MICROBIOS,
  regiones: REGIONES,
  casos: [CASO_ESTOMAGO],
  pasosGram: PASOS_GRAM,
  recursos: RECURSOS,
};

/** Revisa esquemas, referencias cruzadas e identificadores. Devuelve los problemas. */
export function validarContenido(c: Contenido = CONTENIDO): string[] {
  const problemas: string[] = [];
  const leer = <T extends { id: string }>(
    nombre: string,
    esquema: z.ZodType<T>,
    datos: readonly unknown[],
  ): T[] => {
    const vistos = new Set<string>();
    return datos.flatMap((d, i) => {
      const r = esquema.safeParse(d);
      if (!r.success) {
        problemas.push(`${nombre}[${i}]: ${z.prettifyError(r.error)}`);
        return [];
      }
      if (vistos.has(r.data.id)) problemas.push(`${nombre}: id repetido "${r.data.id}"`);
      vistos.add(r.data.id);
      return [r.data];
    });
  };

  const ids = new Set(leer("fuentes", Fuente, c.fuentes).map((f) => f.id));
  const citar = (donde: string, fuentes: readonly string[]) => {
    for (const f of fuentes) if (!ids.has(f)) problemas.push(`${donde}: fuente desconocida "${f}"`);
  };
  for (const p of leer("preguntas", Pregunta, c.preguntas)) citar(`pregunta ${p.id}`, p.fuentes);
  for (const m of leer("microbios", Microbio, c.microbios))
    for (const r of m.rasgos) citar(`microbio ${m.id}`, r.dato.fuentes);
  const regiones = new Set(leer("regiones", Region, c.regiones).map((r) => r.id));
  for (const k of leer("casos", Caso, c.casos)) {
    if (!regiones.has(k.region)) problemas.push(`caso ${k.id}: región desconocida`);
    for (const d of [k.muestra, k.suspension, k.lecturaUreasa, k.lecturaGram, k.informe]) {
      citar(`caso ${k.id}`, d.fuentes);
      if (d.opciones.filter((o) => o.acierto).length !== 1)
        problemas.push(`caso ${k.id}: "${d.id}" necesita un solo acierto`);
    }
  }
  citar("leyenda del receptor", LEYENDA_RECEPTOR.fuentes);
  leer("pasosGram", PasoTincion, c.pasosGram);
  leer("recursos", Recurso, c.recursos);
  return problemas;
}

/** Cuántas piezas siguen sin el visto bueno de una persona del área. */
export function pendientesDeRevision(): number {
  return [...PREGUNTAS, ...MICROBIOS, CASO_ESTOMAGO].filter((x) => x.revision.estado === "borrador")
    .length;
}
