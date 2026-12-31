import { z } from "zod";

export const TEMAS = [
  "patogenicidad",
  "motilidad",
  "tinciones",
  "diagnostico",
  "preanalitica",
  "epidemiologia",
] as const;
export type Tema = (typeof TEMAS)[number];

export const NOMBRE_TEMA: Record<Tema, string> = {
  patogenicidad: "Patogenicidad",
  motilidad: "Motilidad y quimiotaxis",
  tinciones: "Tinciones",
  diagnostico: "Diagnóstico de laboratorio",
  preanalitica: "Fase preanalítica",
  epidemiologia: "Epidemiología",
};

/** Únicas licencias que se pueden incorporar al producto. */
export const LICENCIAS_PERMITIDAS = [
  "dominio-publico",
  "CC0-1.0",
  "CC-BY-4.0",
  "CC-BY-2.5",
  "propia",
] as const;

const Slug = z.string().regex(/^[a-z0-9-]+$/);

export const Fuente = z.object({
  id: Slug,
  autores: z.string().min(3),
  anio: z.number().int().min(1850).max(2100),
  titulo: z.string().min(5),
  publicacion: z.string().min(3),
  url: z.url({ protocol: /^https$/ }),
  /** Qué parte se leyó para escribir el contenido. */
  lectura: z.enum(["completa", "resumen"]),
});
export type Fuente = z.infer<typeof Fuente>;

export const Revision = z.discriminatedUnion("estado", [
  z.object({ estado: z.literal("borrador") }),
  z.object({ estado: z.literal("aprobado"), revisor: z.string().min(3), fecha: z.iso.date() }),
]);

export const Pregunta = z
  .object({
    id: Slug,
    tema: z.enum(TEMAS),
    nivel: z.enum(["nivelacion", "fundamentos", "clinico"]),
    canal: z.enum(["juego", "laboratorio", "lectura"]),
    enunciado: z.string().min(10),
    opciones: z
      .array(
        z.object({ texto: z.string().min(1), correcta: z.boolean(), porque: z.string().min(10) }),
      )
      .min(3)
      .max(5),
    fuentes: z.array(Slug).min(1),
    revision: Revision,
  })
  .refine((p) => p.opciones.filter((o) => o.correcta).length === 1, {
    error: "Cada pregunta necesita exactamente una opción correcta",
  });
export type Pregunta = z.infer<typeof Pregunta>;

export const Dato = z.object({ texto: z.string().min(10), fuentes: z.array(Slug).min(1) });
export type Dato = z.infer<typeof Dato>;

export const Microbio = z.object({
  id: Slug,
  nombre: z.string(),
  ficticio: z.boolean(),
  gram: z.enum(["positivo", "negativo"]),
  forma: z.string(),
  rasgos: z.array(z.object({ nombre: z.string(), dato: Dato })),
  revision: Revision,
});
export type Microbio = z.infer<typeof Microbio>;

export const Region = z.object({
  id: Slug,
  nombre: z.string(),
  microbios: z.array(z.string()),
  mecanica: z.string(),
  materias: z.array(z.string()),
  disponible: z.boolean(),
  /** Nodos del modelo 3D que la representan. */
  organos: z.array(z.string()),
});
export type Region = z.infer<typeof Region>;

/** Una decisión del laboratorio con varias salidas posibles. */
export const Decision = z.object({
  id: Slug,
  titulo: z.string(),
  pregunta: z.string(),
  opciones: z
    .array(
      z.object({
        id: Slug,
        texto: z.string(),
        acierto: z.boolean(),
        respuesta: z.string().min(10),
      }),
    )
    .min(2),
  fuentes: z.array(Slug).min(1),
});
export type Decision = z.infer<typeof Decision>;

export const Caso = z.object({
  id: Slug,
  region: Slug,
  paciente: z.string(),
  motivo: z.string(),
  antecedente: z.string(),
  hallazgo: z.string(),
  encargo: z.string(),
  muestra: Decision,
  suspension: Decision,
  lecturaUreasa: Decision,
  lecturaGram: Decision,
  informe: Decision,
  revision: Revision,
});
export type Caso = z.infer<typeof Caso>;

export const PasoTincion = z.object({
  id: Slug,
  reactivo: z.string(),
  funcion: z.string(),
  segundos: z.number().positive(),
  efectoPositivo: z.string(),
  efectoNegativo: z.string(),
});
export type PasoTincion = z.infer<typeof PasoTincion>;

export const Recurso = z.object({
  id: Slug,
  titulo: z.string(),
  autor: z.string(),
  url: z.url({ protocol: /^https$/ }),
  licencia: z.enum(LICENCIAS_PERMITIDAS),
  cambios: z.string(),
});
export type Recurso = z.infer<typeof Recurso>;
