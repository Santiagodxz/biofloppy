import type { Nivel } from "./esquemas.ts";

/** Los niveles de la región del estómago, en orden, y cómo se supera cada uno. */
export const NIVELES: readonly Nivel[] = [
  {
    id: "placa",
    numero: 0,
    nombre: "La placa de Petri",
    meta: "Llega a la fuente de alimento sin verla",
    como: [
      "Nada hasta la glucosa para conocer los controles.",
      "Suelta los controles y mira cómo te detienes.",
      "Avanza mientras la señal suba y gira cuando deje de mejorar.",
    ],
    cuidado: "Es la práctica: aquí no hay peligro y puedes repetirla cuando quieras.",
  },
  {
    id: "lago",
    numero: 1,
    nombre: "El lago ácido",
    meta: "Baja hasta la capa de moco",
    como: [
      "Nada hacia abajo y rodea los restos de alimento.",
      "Mantén encendida la ureasa: su nube de amoníaco te protege del ácido.",
      "Recoge moléculas de urea. Sin urea, la ureasa se apaga.",
    ],
    cuidado: "Si la integridad llega a cero hay lisis y vuelves al último punto seguro.",
  },
  {
    id: "moco",
    numero: 2,
    nombre: "El moco",
    meta: "Cruza el gel hasta el epitelio",
    como: [
      "Enciende la ureasa: al subir el pH, el gel se vuelve fluido y puedes nadar.",
      "Observa los canales de ácido. Parpadean antes de soltar el chorro.",
      "Cruza cuando el chorro se apague, o con la nube encendida.",
    ],
    cuidado: "Sin ureasa, el moco ácido te atrapa y casi no avanzas.",
  },
  {
    id: "epitelio",
    numero: 3,
    nombre: "El epitelio",
    meta: "Ánclate a tres receptores Lewis b",
    como: [
      "Busca los receptores con dos triángulos rojos: son las dos fucosas de Lewis b.",
      "Acércate y mantén la acción hasta que se cierre el anillo.",
      "Pasa de largo los que no tienen triángulos: BabA no los reconoce.",
    ],
    cuidado: "Aquí el pH es casi neutro y la ureasa no responde. No la necesitas.",
  },
  {
    id: "laboratorio",
    numero: 4,
    nombre: "El laboratorio",
    meta: "Firma el informe del caso",
    como: [
      "Toma la muestra y busca en la historia lo que puede arruinar la prueba.",
      "Haz la ureasa rápida, tiñe la lámina y describe lo que ves.",
      "Arma un informe que diga solo lo que las pruebas permiten.",
    ],
    cuidado: "Si te equivocas, sabrás por qué y podrás corregirlo. Cuenta el primer intento.",
  },
];
