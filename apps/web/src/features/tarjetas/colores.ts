import type { Tema } from "@biofloppy/content";

/** Un color por tema: la luz para bordes y letras, el fondo para la ventana del dibujo. */
export const COLOR_TEMA: Record<Tema, readonly [luz: string, fondo: string]> = {
  patogenicidad: ["#ff8db3", "#4a0f2b"],
  motilidad: ["#7cc8f7", "#0b3150"],
  tinciones: ["#b9a2ff", "#2c1163"],
  diagnostico: ["#5fe3bd", "#07402f"],
  preanalitica: ["#ffc470", "#4a2a05"],
  epidemiologia: ["#d9cdf2", "#2b2144"],
  fundamentos: ["#8fd0ff", "#0d3250"],
  celula: ["#ff9dbb", "#4a1236"],
  crecimiento: ["#c4f07a", "#22380e"],
  "virus-hongos-parasitos": ["#5fe3bd", "#07402f"],
  inmunidad: ["#ffab8a", "#4f1c0c"],
  bioseguridad: ["#ffd75e", "#3d300c"],
  cultivo: ["#e6b3ff", "#3d1157"],
  clinico: ["#ff9d9d", "#4d0f18"],
};
