import type { Tema } from "@biofloppy/content";

export interface PropsSimulador {
  tema: Tema;
  /** Se cumplió lo que pedía la consigna. Se avisa una sola vez. */
  alLograr: () => void;
}
