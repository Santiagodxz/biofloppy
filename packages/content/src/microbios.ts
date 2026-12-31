import type { Microbio } from "./esquemas.ts";

export const MICROBIOS: readonly Microbio[] = [
  {
    id: "helicobacter-pylori",
    nombre: "*Helicobacter pylori*",
    ficticio: false,
    gram: "negativo",
    forma: "Bacilo curvo o en espiral",
    rasgos: [
      {
        nombre: "Morfología",
        dato: {
          texto: "Bacilo gramnegativo, curvo o en espiral, con flagelos.",
          fuentes: ["marshall-1984", "adinortey-2018"],
        },
      },
      {
        nombre: "Atmósfera",
        dato: {
          texto: "Microaerófilo: crece con menos oxígeno que el del aire.",
          fuentes: ["marshall-1984"],
        },
      },
      {
        nombre: "Pruebas",
        dato: { texto: "Ureasa, catalasa y oxidasa positivas.", fuentes: ["adinortey-2018"] },
      },
      {
        nombre: "Ureasa",
        dato: {
          texto: "Hidroliza la urea, libera amoníaco y sube el pH de su entorno.",
          fuentes: ["celli-2009"],
        },
      },
      {
        nombre: "UreI",
        dato: {
          texto:
            "Canal de urea de la membrana interna que se abre en medio ácido. Sin él no se activa la ureasa del citoplasma.",
          fuentes: ["weeks-2000"],
        },
      },
      {
        nombre: "BabA",
        dato: {
          texto: "Adhesina que se une al antígeno Lewis b del epitelio gástrico.",
          fuentes: ["ilver-1998"],
        },
      },
      {
        nombre: "Orientación",
        dato: {
          texto: "Vive en lo profundo del moco y se orienta con su gradiente de pH.",
          fuentes: ["schreiber-2004"],
        },
      },
    ],
    revision: { estado: "borrador" },
  },
];
