import type { FiguraId } from "@biofloppy/content";
import type { Figura } from "@/features/tarjetas/trazos";
import { MODULO_1 } from "./modulo-1";
import { MODULO_2 } from "./modulo-2";
import { MODULO_3 } from "./modulo-3";
import { MODULO_4 } from "./modulo-4";
import { MODULO_5 } from "./modulo-5";
import { MODULO_6 } from "./modulo-6";
import { MODULO_7 } from "./modulo-7";
import { MODULO_8 } from "./modulo-8";

/** Ilustraciones del curso, en un lienzo de 200 × 130. Si falta una, no compila. */
export const FIGURAS: Record<FiguraId, Figura> = {
  ...MODULO_1,
  ...MODULO_2,
  ...MODULO_3,
  ...MODULO_4,
  ...MODULO_5,
  ...MODULO_6,
  ...MODULO_7,
  ...MODULO_8,
};
