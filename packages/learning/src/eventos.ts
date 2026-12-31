export type Canal = "juego" | "laboratorio" | "lectura" | "curso";
export type Valoracion = "olvido" | "dificil" | "bien" | "facil";

interface Base {
  /** Lo genera el navegador: reenviar un evento no lo duplica. */
  readonly id: string;
  readonly ocurrido: number;
}

export type EventoAprendizaje =
  | (Base & {
      readonly tipo: "respuesta";
      readonly preguntaId: string;
      readonly tema: string;
      readonly canal: Canal;
      readonly acierto: boolean;
      readonly valoracion: Valoracion;
    })
  | (Base & {
      readonly tipo: "mision";
      readonly misionId: string;
      readonly segundos: number;
      readonly lisis: number;
      readonly aciertosLaboratorio: number;
      readonly totalLaboratorio: number;
      /** Falso si se vio la demostración o se saltó el recorrido. */
      readonly jugada: boolean;
    })
  | (Base & {
      readonly tipo: "nivel";
      readonly nivelId: string;
      /** Falso si se pasó con la demostración. */
      readonly jugada: boolean;
    })
  | (Base & { readonly tipo: "leccion"; readonly leccionId: string })
  | (Base & { readonly tipo: "tarjetas"; readonly ids: readonly string[] })
  | (Base & { readonly tipo: "tutorial" });

type SinBase<T> = T extends unknown ? Omit<T, "id" | "ocurrido"> : never;
export type NuevoEvento = SinBase<EventoAprendizaje>;

export function crearEvento(datos: NuevoEvento, ahora = Date.now()): EventoAprendizaje {
  return { ...datos, id: crypto.randomUUID(), ocurrido: ahora } as EventoAprendizaje;
}
