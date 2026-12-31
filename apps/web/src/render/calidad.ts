import { create } from "zustand";

export type Calidad = "alta" | "media" | "baja";
const ORDEN: readonly Calidad[] = ["baja", "media", "alta"];

interface EstadoCalidad {
  calidad: Calidad;
  bajar: () => void;
}

/** Empieza alta y baja sola si el equipo no sostiene los cuadros. */
export const useCalidad = create<EstadoCalidad>((set) => ({
  calidad: "alta",
  bajar: () =>
    set((s) => ({ calidad: ORDEN[Math.max(0, ORDEN.indexOf(s.calidad) - 1)] ?? "baja" })),
}));

export const AJUSTES: Record<
  Calidad,
  {
    /** Densidad de píxeles máxima que se aprovecha. */
    densidad: number;
    /** Parte de esa resolución que se dibuja. El navegador la amplía. */
    escala: number;
    particulas: number;
    postproceso: boolean;
  }
> = {
  alta: { densidad: 1.75, escala: 1, particulas: 900, postproceso: true },
  media: { densidad: 1.25, escala: 0.85, particulas: 400, postproceso: true },
  baja: { densidad: 1, escala: 0.75, particulas: 150, postproceso: false },
};
