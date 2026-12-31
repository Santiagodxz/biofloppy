import type { SimuladorId } from "@biofloppy/content";
import type { ComponentType } from "react";
import { Ambiente } from "./Ambiente";
import { Aumento } from "./Aumento";
import { Centrifuga } from "./Centrifuga";
import { Cien } from "./Cien";
import { Crecimiento } from "./Crecimiento";
import { Escala } from "./Escala";
import { Grupos } from "./Grupos";
import { Halo } from "./Halo";
import { Tincion } from "./Tincion";
import type { PropsSimulador } from "./tipo";

export const SIMULADOR: Record<SimuladorId, ComponentType<PropsSimulador>> = {
  escala: Escala,
  crecimiento: Crecimiento,
  ambiente: Ambiente,
  aumento: Aumento,
  tincion: Tincion,
  halo: Halo,
  centrifuga: Centrifuga,
  grupos: Grupos,
  cien: Cien,
};
