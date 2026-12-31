import { z } from "zod";
import { CASO_ESTOMAGO, LEYENDA_RECEPTOR, PASOS_GRAM } from "./caso-estomago.ts";
import { LECCIONES, MODULOS } from "./curso/index.ts";
import {
  type ActividadCurso,
  Caso,
  Fuente,
  Leccion,
  Microbio,
  Modulo,
  Nivel,
  PasoTincion,
  Pregunta,
  Recurso,
  Region,
  Tarjeta,
} from "./esquemas.ts";
import { FUENTES } from "./fuentes.ts";
import { MICROBIOS } from "./microbios.ts";
import { NIVELES } from "./niveles.ts";
import { PREGUNTAS } from "./preguntas.ts";
import { RECURSOS } from "./recursos.ts";
import { REGIONES } from "./regiones.ts";
import { TARJETAS } from "./tarjetas.ts";

export interface Contenido {
  readonly fuentes: readonly unknown[];
  readonly preguntas: readonly unknown[];
  readonly tarjetas: readonly unknown[];
  readonly niveles: readonly unknown[];
  readonly microbios: readonly unknown[];
  readonly regiones: readonly unknown[];
  readonly casos: readonly unknown[];
  readonly pasosGram: readonly unknown[];
  readonly recursos: readonly unknown[];
  readonly modulos: readonly unknown[];
  readonly lecciones: readonly unknown[];
}

export const CONTENIDO: Contenido = {
  fuentes: FUENTES,
  preguntas: PREGUNTAS,
  tarjetas: TARJETAS,
  niveles: NIVELES,
  microbios: MICROBIOS,
  regiones: REGIONES,
  casos: [CASO_ESTOMAGO],
  pasosGram: PASOS_GRAM,
  recursos: RECURSOS,
  modulos: MODULOS,
  lecciones: LECCIONES,
};

/** Lo que el esquema no puede ver: grupos que existen y piezas que no se confunden. */
function revisarActividad(a: ActividadCurso): string[] {
  const repetidas = (textos: readonly string[]) =>
    new Set(textos).size === textos.length ? [] : ["hay piezas repetidas"];
  if (a.tipo === "emparejar")
    return [...repetidas(a.parejas.map((p) => p.a)), ...repetidas(a.parejas.map((p) => p.b))];
  if (a.tipo === "ordenar") return repetidas(a.piezas);
  if (a.tipo === "senalar") return repetidas(a.puntos.map((p) => p.nombre));
  if (a.tipo !== "clasificar") return [];
  const vacios = a.grupos.filter((_, i) => !a.piezas.some((p) => p.grupo === i));
  return [
    ...repetidas(a.piezas.map((p) => p.texto)),
    ...vacios.map((g) => `el grupo "${g}" no tiene piezas`),
    ...a.piezas.filter((p) => !a.grupos[p.grupo]).map((p) => `"${p.texto}" no tiene grupo`),
  ];
}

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
  const preguntas = leer("preguntas", Pregunta, c.preguntas);
  for (const p of preguntas) citar(`pregunta ${p.id}`, p.fuentes);
  const tarjetas = leer("tarjetas", Tarjeta, c.tarjetas);
  const modulos = new Set(leer("modulos", Modulo, c.modulos).map((m) => m.id));
  const lecciones = leer("lecciones", Leccion, c.lecciones);
  for (const l of lecciones) {
    citar(`lección ${l.id}`, l.fuentes);
    if (!modulos.has(l.modulo)) problemas.push(`lección ${l.id}: módulo desconocido`);
    if (tarjetas.filter((t) => t.leccion === l.id).length !== 1)
      problemas.push(`lección ${l.id}: debe entregar una tarjeta`);
    for (const p of revisarActividad(l.actividad)) problemas.push(`lección ${l.id}: ${p}`);
  }
  const conocidas = new Set(lecciones.map((l) => l.id));
  for (const t of tarjetas) {
    citar(`tarjeta ${t.id}`, t.fuentes);
    if ((t.nivel === undefined) === (t.leccion === undefined))
      problemas.push(`tarjeta ${t.id}: se consigue en un nivel o en una lección`);
    if (t.leccion !== undefined && !conocidas.has(t.leccion))
      problemas.push(`tarjeta ${t.id}: lección desconocida`);
    if ((t.nivel === "laboratorio") !== (t.paso !== undefined))
      problemas.push(`tarjeta ${t.id}: solo las del laboratorio llevan paso`);
  }
  // Cada concepto tiene su tarjeta y su pregunta de comprobación.
  const conPregunta = new Set(preguntas.map((p) => p.id));
  const conTarjeta = new Set(tarjetas.map((t) => t.id));
  for (const id of new Set([...conPregunta, ...conTarjeta]))
    if (!conPregunta.has(id) || !conTarjeta.has(id))
      problemas.push(`concepto ${id}: le falta la tarjeta o la pregunta`);
  leer("niveles", Nivel, c.niveles);
  for (const m of leer("microbios", Microbio, c.microbios))
    for (const r of m.rasgos) citar(`microbio ${m.id}`, r.dato.fuentes);
  const regiones = new Set(leer("regiones", Region, c.regiones).map((r) => r.id));
  for (const k of leer("casos", Caso, c.casos)) {
    if (!regiones.has(k.region)) problemas.push(`caso ${k.id}: región desconocida`);
    for (const a of [k.muestra, k.medicacion, k.reaccion, k.lecturaGram, k.informe])
      citar(`caso ${k.id}`, a.fuentes);
    const unSolo = (donde: string, marcas: readonly boolean[]) => {
      if (marcas.filter(Boolean).length !== 1)
        problemas.push(`caso ${k.id}: "${donde}" necesita un solo acierto`);
    };
    unSolo(
      k.muestra.id,
      k.muestra.instrumentos.map((i) => i.acierto),
    );
    unSolo(
      k.medicacion.id,
      k.medicacion.historia.map((h) => h.clave),
    );
    for (const f of k.lecturaGram.campos)
      unSolo(
        f.id,
        f.opciones.map((o) => o.correcta),
      );
  }
  citar("leyenda del receptor", LEYENDA_RECEPTOR.fuentes);
  leer("pasosGram", PasoTincion, c.pasosGram);
  leer("recursos", Recurso, c.recursos);
  return problemas;
}

/** Cuántas piezas siguen sin el visto bueno de una persona del área. */
export function pendientesDeRevision(): number {
  return [...PREGUNTAS, ...TARJETAS, ...LECCIONES, ...MICROBIOS, CASO_ESTOMAGO].filter(
    (x) => x.revision.estado === "borrador",
  ).length;
}
