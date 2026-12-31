import type { Valoracion } from "@biofloppy/learning";

/** Cómo le fue a un concepto en una actividad. */
export interface Resultado {
  readonly id: string;
  readonly acierto: boolean;
  readonly valoracion: Valoracion;
}

export const segunAcierto = (id: string, acierto: boolean): Resultado => ({
  id,
  acierto,
  valoracion: acierto ? "bien" : "olvido",
});
