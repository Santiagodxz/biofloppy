import type { Recurso } from "./esquemas.ts";

export const RECURSOS: readonly Recurso[] = [
  {
    id: "hra-organos",
    titulo: "Órganos 3D de referencia, versión 1.2",
    autor: "Human Reference Atlas, consorcio HuBMAP",
    url: "https://humanatlas.io/3d-reference-library",
    licencia: "CC-BY-4.0",
    cambios: "Piezas unidas, malla reducida y colores nuevos. Rostro y pelvis alisados.",
  },
  {
    id: "estomago-propio",
    titulo: "Estómago y esófago",
    autor: "BioFloppy",
    url: "https://github.com/Santiagodxz/biofloppy",
    licencia: "propia",
    cambios: "Modelados con código: el atlas no incluye estos órganos.",
  },
];
