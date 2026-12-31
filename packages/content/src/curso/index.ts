import type { Leccion, Modulo, Pregunta, Tarjeta } from "../esquemas.ts";
import { armar, type DatosLeccion } from "./armar.ts";
import { MODULO_1 } from "./modulo-1.ts";
import { MODULO_2 } from "./modulo-2.ts";
import { MODULO_3 } from "./modulo-3.ts";
import { MODULO_4 } from "./modulo-4.ts";
import { MODULO_5 } from "./modulo-5.ts";
import { MODULO_6 } from "./modulo-6.ts";
import { MODULO_7 } from "./modulo-7.ts";
import { MODULO_8 } from "./modulo-8.ts";

const BLOQUES: readonly (Omit<Modulo, "numero"> & { lecciones: DatosLeccion[] })[] = [
  {
    id: "mundo-microbiano",
    titulo: "El mundo microbiano",
    resumen: "Qué es un microbio, qué tan pequeño es, cuáles viven contigo y quién los estudia.",
    figura: "gota",
    lecciones: MODULO_1,
  },
  {
    id: "la-celula",
    titulo: "La célula",
    resumen:
      "Con núcleo o sin él. Las partes de una bacteria, sus dos tipos de pared y sus formas.",
    figura: "bacteria-corte",
    lecciones: MODULO_2,
  },
  {
    id: "como-crecen",
    titulo: "Cómo viven y crecen",
    resumen:
      "Qué comen, a qué temperatura crecen, cómo se multiplican y cómo se hacen resistentes.",
    figura: "division",
    lecciones: MODULO_3,
  },
  {
    id: "virus-hongos-parasitos",
    titulo: "Virus, hongos y parásitos",
    resumen: "Los otros protagonistas: qué son, cómo se reconocen y dónde se buscan.",
    figura: "virus",
    lecciones: MODULO_4,
  },
  {
    id: "infeccion-y-defensa",
    titulo: "Infección y defensas",
    resumen: "Cómo viaja un microbio, cómo te proteges y qué hacen las vacunas y los antibióticos.",
    figura: "anticuerpos",
    lecciones: MODULO_5,
  },
  {
    id: "trabajar-seguro",
    titulo: "Trabajar en el laboratorio",
    resumen: "Bioseguridad, esterilización y el instrumento que lo empezó todo: el microscopio.",
    figura: "microscopio",
    lecciones: MODULO_6,
  },
  {
    id: "descubrir-un-microbio",
    titulo: "Descubrir un microbio",
    resumen:
      "Teñir, cultivar, identificar y elegir el antibiótico. El camino completo de una muestra.",
    figura: "petri",
    lecciones: MODULO_7,
  },
  {
    id: "bioanalisis",
    titulo: "Bioanálisis",
    resumen: "La sangre, la orina, los grupos sanguíneos y cuánto puedes confiar en un resultado.",
    figura: "sangre",
    lecciones: MODULO_8,
  },
];

const PIEZAS = BLOQUES.flatMap((b) => b.lecciones.map((l) => armar(b.id, l)));

export const MODULOS: readonly Modulo[] = BLOQUES.map(({ lecciones: _, ...m }, i) => ({
  ...m,
  numero: i + 1,
}));

/** En el orden en que se recorren. */
export const LECCIONES: readonly Leccion[] = PIEZAS.map((p) => p.leccion);
export const TARJETAS_CURSO: readonly Tarjeta[] = PIEZAS.map((p) => p.tarjeta);
export const PREGUNTAS_CURSO: readonly Pregunta[] = PIEZAS.map((p) => p.pregunta);

export const leccionesDe = (modulo: string): Leccion[] =>
  LECCIONES.filter((l) => l.modulo === modulo);

/** Lo que conviene haber visto antes de entrar en el estómago. */
export const PREVIAS_ESTOMAGO: readonly string[] = [
  "por-dentro-de-una-bacteria",
  "dos-tipos-de-pared",
  "temperatura-ph-y-sal",
  "el-microscopio",
  "tincion-de-gram",
];

export interface EntradaGlosario {
  readonly termino: string;
  readonly definicion: string;
  readonly leccion: string;
}

/** Los términos de todas las lecciones, en orden alfabético. */
export const GLOSARIO: readonly EntradaGlosario[] = LECCIONES.flatMap((l) =>
  l.ideas.flatMap((i) => i.terminos.map((t) => ({ ...t, leccion: l.id }))),
).sort((a, b) => a.termino.localeCompare(b.termino, "es"));
