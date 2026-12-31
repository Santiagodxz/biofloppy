import { z } from "zod";

export const TEMAS = [
  "patogenicidad",
  "motilidad",
  "tinciones",
  "diagnostico",
  "preanalitica",
  "epidemiologia",
  "fundamentos",
  "celula",
  "crecimiento",
  "virus-hongos-parasitos",
  "inmunidad",
  "bioseguridad",
  "cultivo",
  "clinico",
] as const;
export type Tema = (typeof TEMAS)[number];

export const NOMBRE_TEMA: Record<Tema, string> = {
  patogenicidad: "Patogenicidad",
  motilidad: "Motilidad y quimiotaxis",
  tinciones: "Tinciones",
  diagnostico: "Diagnóstico de laboratorio",
  preanalitica: "Fase preanalítica",
  epidemiologia: "Epidemiología",
  fundamentos: "Fundamentos",
  celula: "Célula bacteriana",
  crecimiento: "Crecimiento y genética",
  "virus-hongos-parasitos": "Virus, hongos y parásitos",
  inmunidad: "Infección y defensas",
  bioseguridad: "Bioseguridad y técnica",
  cultivo: "Cultivo e identificación",
  clinico: "Sangre, orina y resultados",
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
  lectura: z.enum(["completa", "secciones", "resumen"]),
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
    canal: z.enum(["juego", "laboratorio", "lectura", "curso"]),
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

/** Lo que comparten las actividades del laboratorio. */
const actividad = {
  id: Slug,
  titulo: z.string(),
  pregunta: z.string(),
  /** La respuesta en una frase, para el modo estudio. */
  solucion: z.string().min(10),
  explicacion: z.string().min(10),
  fuentes: z.array(Slug).min(1),
};

/** Elegir instrumento y tomar la muestra en todos los sitios. */
export const TomaMuestra = z.object({
  ...actividad,
  instrumentos: z
    .array(
      z.object({
        id: Slug,
        nombre: z.string(),
        acierto: z.boolean(),
        respuesta: z.string().min(10),
      }),
    )
    .min(2),
  sitios: z.array(z.object({ id: Slug, nombre: z.string() })).min(2),
  /** Qué decir si se envía la muestra sin cubrir todos los sitios. */
  incompleta: z.string().min(10),
});
export type TomaMuestra = z.infer<typeof TomaMuestra>;

/** Encontrar en la historia el dato que altera la prueba y calcular la espera. */
export const Antecedente = z.object({
  ...actividad,
  historia: z
    .array(z.object({ texto: z.string(), clave: z.boolean(), respuesta: z.string().min(10) }))
    .min(3),
  espera: z.object({
    pregunta: z.string(),
    hoy: z.number().int().nonnegative(),
    minimo: z.number().int().positive(),
    maximo: z.number().int().positive(),
    corta: z.string().min(10),
  }),
});
export type Antecedente = z.infer<typeof Antecedente>;

/** Poner piezas en orden. Se escriben ya ordenadas. */
export const Secuencia = z.object({ ...actividad, piezas: z.array(z.string()).min(3).max(6) });
export type Secuencia = z.infer<typeof Secuencia>;

/** Describir lo que se ve, campo por campo. */
export const Lectura = z.object({
  ...actividad,
  campos: z
    .array(
      z.object({
        id: Slug,
        nombre: z.string(),
        opciones: z
          .array(z.object({ texto: z.string(), correcta: z.boolean(), porque: z.string().min(10) }))
          .min(2),
      }),
    )
    .min(2),
});
export type Lectura = z.infer<typeof Lectura>;

/** Armar un informe con frases sueltas. */
export const Informe = z.object({
  ...actividad,
  frases: z
    .array(
      z.object({ id: Slug, texto: z.string(), incluir: z.boolean(), porque: z.string().min(10) }),
    )
    .min(4),
});
export type Informe = z.infer<typeof Informe>;

export const Caso = z.object({
  id: Slug,
  region: Slug,
  paciente: z.string(),
  motivo: z.string(),
  antecedente: z.string(),
  hallazgo: z.string(),
  encargo: z.string(),
  muestra: TomaMuestra,
  medicacion: Antecedente,
  reaccion: Secuencia,
  lecturaGram: Lectura,
  informe: Informe,
  revision: Revision,
});
export type Caso = z.infer<typeof Caso>;

export const NIVELES_ID = ["placa", "lago", "moco", "epitelio", "laboratorio"] as const;
export type NivelId = (typeof NIVELES_ID)[number];

/** Un nivel del juego y cómo se supera. */
export const Nivel = z.object({
  id: z.enum(NIVELES_ID),
  numero: z.number().int().nonnegative(),
  nombre: z.string().max(24),
  meta: z.string().max(60),
  como: z.array(z.string().min(10).max(120)).min(2).max(4),
  cuidado: z.string().min(10).max(130),
});
export type Nivel = z.infer<typeof Nivel>;

export const PASOS_LABORATORIO = ["muestra", "medicacion", "ureasa", "gram", "informe"] as const;
export type PasoLaboratorio = (typeof PASOS_LABORATORIO)[number];

/** Dibujos del curso. La web tiene que saber pintarlos todos. */
export const FIGURAS = [
  "gota",
  "grupos",
  "regla",
  "tamanos",
  "cuerpo-microbios",
  "balanza",
  "patogenos",
  "laboratorio",
  "areas",
  "pro-eu",
  "blanco",
  "bacteria-corte",
  "bacteria-fuera",
  "bacteria-corte-muda",
  "malla",
  "paredes",
  "formas",
  "agrupaciones",
  "campo-formas",
  "nutrientes",
  "tubos-oxigeno",
  "division",
  "curva",
  "termometro",
  "ph",
  "sal",
  "adn",
  "conjugacion",
  "virus",
  "ciclo-viral",
  "levadura",
  "moho",
  "parasitos",
  "mosquito",
  "colonizar",
  "cadena",
  "barrera",
  "anticuerpos",
  "vacuna",
  "antibiotico",
  "epp",
  "niveles",
  "autoclave",
  "desinfectar",
  "mechero",
  "microscopio",
  "aceite",
  "frotis",
  "gram-cuatro",
  "petri",
  "medios",
  "catalasa",
  "maldi",
  "pcr",
  "discos",
  "tabla-halo",
  "fases",
  "rotulo",
  "sangre",
  "celulas-sangre",
  "glucosa",
  "rinon",
  "tira",
  "grupos-rojos",
  "aglutinacion",
  "intervalo",
  "cien",
] as const;
export type FiguraId = (typeof FIGURAS)[number];

/**
 * Una idea para recordar. Comparte `id` con la pregunta que la comprueba: las
 * dos cuentan como el mismo concepto en el repaso y en el dominio.
 */
export const Tarjeta = z.object({
  id: Slug,
  /** Dónde se consigue: en un nivel del juego o en una lección del curso. */
  nivel: z.enum(NIVELES_ID).optional(),
  leccion: Slug.optional(),
  /** Dibujo del curso que la ilustra. Las del juego tienen uno propio con su id. */
  figura: z.enum(FIGURAS).optional(),
  /** En qué paso del laboratorio se consigue. */
  paso: z.enum(PASOS_LABORATORIO).optional(),
  titulo: z.string().min(3).max(34),
  /** Definición corta, para emparejarla con el título. */
  pista: z.string().min(10).max(80),
  frente: z.string().min(10).max(100),
  reverso: z.string().min(10).max(210),
  /** Si la idea es una secuencia, sus partes en orden. */
  orden: z.array(z.string()).min(3).max(6).optional(),
  tema: z.enum(TEMAS),
  fuentes: z.array(Slug).min(1),
  revision: Revision,
});
export type Tarjeta = z.infer<typeof Tarjeta>;

/** Un bloque del curso de introducción. */
export const Modulo = z.object({
  id: Slug,
  numero: z.number().int().positive(),
  titulo: z.string().max(34),
  resumen: z.string().min(20).max(150),
  figura: z.enum(FIGURAS),
});
export type Modulo = z.infer<typeof Modulo>;

/** Una pantalla de una lección: una sola idea, con su dibujo. */
export const Idea = z.object({
  titulo: z.string().min(5).max(60),
  texto: z.string().min(60).max(430),
  figura: z.enum(FIGURAS),
  /** Muestra el dibujo en su segundo estado. */
  resuelto: z.boolean(),
  terminos: z.array(z.object({ termino: z.string(), definicion: z.string().min(10).max(150) })),
});
export type Idea = z.infer<typeof Idea>;

export const SIMULADORES = [
  "escala",
  "crecimiento",
  "ambiente",
  "aumento",
  "tincion",
  "halo",
  "centrifuga",
  "grupos",
  "cien",
] as const;
export type SimuladorId = (typeof SIMULADORES)[number];

const base = {
  /** Qué hay que hacer. */
  consigna: z.string().min(10).max(170),
  /** Qué significa lo que se hizo. */
  cierre: z.string().min(20).max(280),
};
export const ActividadCurso = z.discriminatedUnion("tipo", [
  z.object({
    ...base,
    tipo: z.literal("emparejar"),
    encabezados: z.tuple([z.string(), z.string()]),
    parejas: z
      .array(z.object({ a: z.string().max(40), b: z.string().max(90) }))
      .min(3)
      .max(5),
  }),
  z.object({
    ...base,
    tipo: z.literal("ordenar"),
    piezas: z.array(z.string().max(70)).min(3).max(6),
  }),
  z.object({
    ...base,
    tipo: z.literal("clasificar"),
    grupos: z.array(z.string().max(34)).min(2).max(3),
    piezas: z
      .array(
        z.object({
          texto: z.string().max(80),
          grupo: z.number().int().nonnegative(),
          porque: z.string().min(10).max(160),
        }),
      )
      .min(5)
      .max(8),
  }),
  z.object({
    ...base,
    tipo: z.literal("senalar"),
    figura: z.enum(FIGURAS),
    /** Posición en el dibujo, de 200 × 130. */
    puntos: z
      .array(
        z.object({
          nombre: z.string().max(34),
          pista: z.string().min(10).max(110),
          x: z.number().min(0).max(200),
          y: z.number().min(0).max(130),
        }),
      )
      .min(3)
      .max(7),
  }),
  z.object({ ...base, tipo: z.literal("simulador"), simulador: z.enum(SIMULADORES) }),
]);
export type ActividadCurso = z.infer<typeof ActividadCurso>;

export const Leccion = z.object({
  id: Slug,
  modulo: Slug,
  titulo: z.string().min(5).max(44),
  /** Qué sabrás hacer al terminar. */
  meta: z.string().min(10).max(110),
  minutos: z.number().int().min(2).max(9),
  ideas: z.array(Idea).min(3).max(5),
  actividad: ActividadCurso,
  fuentes: z.array(Slug).min(1),
  revision: Revision,
});
export type Leccion = z.infer<typeof Leccion>;

export const PasoTincion = z.object({
  id: Slug,
  reactivo: z.string(),
  funcion: z.string(),
  /** Qué hace, en palabras de quien lo usa por primera vez. */
  descripcion: z.string().min(10).max(110),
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
