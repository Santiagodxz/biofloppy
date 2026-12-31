import type { ActividadCurso, FiguraId, Leccion, Pregunta, Tarjeta, Tema } from "../esquemas.ts";

type Opcion = [texto: string, porque: string];

/** Una lección con la tarjeta que entrega y la pregunta que la comprueba. */
export interface DatosLeccion {
  id: string;
  titulo: string;
  meta: string;
  minutos: number;
  ideas: {
    titulo: string;
    texto: string;
    figura: FiguraId;
    resuelto?: true;
    terminos?: Record<string, string>;
  }[];
  actividad: ActividadCurso;
  concepto: {
    id: string;
    tema: Tema;
    figura: FiguraId;
    titulo: string;
    pista: string;
    frente: string;
    reverso: string;
    orden?: string[];
    pregunta: string;
    /** La primera opción es la correcta. */
    opciones: [Opcion, ...Opcion[]];
  };
  fuentes: string[];
}

export interface PiezasLeccion {
  leccion: Leccion;
  tarjeta: Tarjeta;
  pregunta: Pregunta;
}

const revision = { estado: "borrador" } as const;

export function armar(modulo: string, d: DatosLeccion): PiezasLeccion {
  const { id, tema, pregunta, opciones, ...tarjeta } = d.concepto;
  return {
    leccion: {
      id: d.id,
      modulo,
      titulo: d.titulo,
      meta: d.meta,
      minutos: d.minutos,
      ideas: d.ideas.map((i) => ({
        titulo: i.titulo,
        texto: i.texto,
        figura: i.figura,
        resuelto: i.resuelto ?? false,
        terminos: Object.entries(i.terminos ?? {}).map(([termino, definicion]) => ({
          termino,
          definicion,
        })),
      })),
      actividad: d.actividad,
      fuentes: d.fuentes,
      revision,
    },
    tarjeta: { id, leccion: d.id, tema, ...tarjeta, fuentes: d.fuentes, revision },
    pregunta: {
      id,
      tema,
      nivel: "nivelacion",
      canal: "curso",
      enunciado: pregunta,
      opciones: opciones.map(([texto, porque], i) => ({ texto, porque, correcta: i === 0 })),
      fuentes: d.fuentes,
      revision,
    },
  };
}
