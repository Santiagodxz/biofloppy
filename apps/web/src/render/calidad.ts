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
  { dpr: [number, number]; particulas: number; postproceso: boolean; muestras: number }
> = {
  alta: { dpr: [1, 1.75], particulas: 900, postproceso: true, muestras: 4 },
  media: { dpr: [1, 1.25], particulas: 400, postproceso: true, muestras: 0 },
  baja: { dpr: [0.75, 1], particulas: 150, postproceso: false, muestras: 0 },
};
