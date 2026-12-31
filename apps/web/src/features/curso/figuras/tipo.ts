import type { FiguraId } from "@biofloppy/content";
import type { Figura } from "@/features/tarjetas/trazos";

/** Las figuras de un módulo. Entre todas cubren la lista del contenido. */
export type Figuras = Partial<Record<FiguraId, Figura>>;
