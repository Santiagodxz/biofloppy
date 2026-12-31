import type { Caso, Dato, PasoTincion } from "./esquemas.ts";

export const CASO_ESTOMAGO: Caso = {
  id: "caso-estomago",
  region: "estomago",
  paciente: "Mujer de 46 años, caso ficticio",
  motivo: "Ardor en la boca del estómago desde hace tres meses, peor en ayunas.",
  antecedente: "Toma omeprazol por su cuenta. Lo suspendió ayer.",
  hallazgo: "La endoscopia muestra gastritis y una úlcera duodenal.",
  encargo: "¿Hay una infección activa por *Helicobacter pylori*?",
  muestra: {
    id: "muestra",
    titulo: "Toma de muestra",
    pregunta: "La paciente ya está en endoscopia. ¿Qué muestra pides?",
    opciones: [
      {
        id: "biopsia",
        texto: "Biopsias gástricas de más de un sitio",
        acierto: true,
        respuesta:
          "La colonización es irregular: un solo fragmento puede caer en una zona sin bacterias. La misma toma sirve para ureasa rápida, histología y cultivo.",
      },
      {
        id: "jugo",
        texto: "Jugo gástrico aspirado",
        acierto: false,
        respuesta:
          "La bacteria vive en lo profundo del moco, junto al epitelio, no flotando en la luz. Además, otras bacterias con ureasa pueden aparecer ahí. Pide biopsias.",
      },
      {
        id: "suero",
        texto: "Suero para anticuerpos",
        acierto: false,
        respuesta:
          "Una serología positiva no distingue infección activa de pasada, y esa es justo la pregunta. Aprovecha la endoscopia y pide biopsias.",
      },
    ],
    fuentes: ["siwiec-2026", "schreiber-2004", "imperial-2024", "osaki-2008"],
  },
  suspension: {
    id: "suspension",
    titulo: "Antes de procesar",
    pregunta: "La paciente tomó omeprazol hasta ayer. ¿Cómo afecta a la ureasa rápida?",
    opciones: [
      {
        id: "falso-negativo",
        texto: "Puede dar un falso negativo",
        acierto: true,
        respuesta:
          "Los inhibidores de la bomba de protones, los antibióticos y el bismuto bajan la sensibilidad. Un negativo hoy no descartaría la infección.",
      },
      {
        id: "falso-positivo",
        texto: "Siempre da un falso positivo",
        acierto: false,
        respuesta:
          "El problema principal es el contrario: con menos bacterias activas hay menos ureasa y la prueba puede salir negativa aunque haya infección.",
      },
      {
        id: "nada",
        texto: "No afecta, porque es una prueba enzimática",
        acierto: false,
        respuesta:
          "Justo por ser enzimática depende de cuántas bacterias activas haya en el fragmento. El tratamiento reciente la reduce.",
      },
    ],
    fuentes: ["siwiec-2026", "el-nujumi-1998"],
  },
  lecturaUreasa: {
    id: "lectura-ureasa",
    titulo: "Ureasa rápida",
    pregunta: "El indicador pasó de amarillo a rosado. ¿Cómo lo lees?",
    opciones: [
      {
        id: "positiva",
        texto: "Positiva: hay actividad de ureasa en la biopsia",
        acierto: true,
        respuesta:
          "La ureasa del microbio partió la urea del reactivo y el amoníaco subió el pH. Es la misma reacción con la que te protegiste del ácido.",
      },
      {
        id: "negativa",
        texto: "Negativa: el color normal es el rosado",
        acierto: false,
        respuesta:
          "Es al revés. Con rojo de fenol, el amarillo es el punto de partida y el rosado indica que el pH subió.",
      },
      {
        id: "acido",
        texto: "Inválida: el ácido de la biopsia cambió el color",
        acierto: false,
        respuesta:
          "El ácido mantendría el amarillo. El rosado aparece cuando el medio se alcaliniza.",
      },
    ],
    fuentes: ["siwiec-2026", "celli-2009"],
  },
  lecturaGram: {
    id: "lectura-gram",
    titulo: "Lectura del Gram",
    pregunta: "Compara la muestra con el control grampositivo. ¿Qué ves en la muestra?",
    opciones: [
      {
        id: "curvos-negativos",
        texto: "Bacilos curvos, rosados: gramnegativos",
        acierto: true,
        respuesta:
          "Perdieron el violeta con el alcohol y tomaron la safranina. La forma curva orienta, pero no identifica la especie por sí sola.",
      },
      {
        id: "cocos-positivos",
        texto: "Cocos en racimo, violetas: grampositivos",
        acierto: false,
        respuesta: "Eso es el control. Mira el otro campo: la forma y el color son distintos.",
      },
      {
        id: "curvos-positivos",
        texto: "Bacilos curvos, violetas: grampositivos",
        acierto: false,
        respuesta:
          "La forma es correcta. El color no: después del alcohol ya no retenían el cristal violeta.",
      },
    ],
    fuentes: ["reynoso-gram", "marshall-1984", "beveridge-1983"],
  },
  informe: {
    id: "informe",
    titulo: "Informe",
    pregunta: "Ureasa rápida positiva y bacilos gramnegativos curvos. ¿Qué informas?",
    opciones: [
      {
        id: "completo",
        texto:
          "Ureasa rápida positiva y bacilos gramnegativos curvos, compatibles con *H. pylori*. Correlacionar con histología.",
        acierto: true,
        respuesta:
          "Dices lo que viste, lo que sugiere y qué falta para confirmarlo. Usar al menos dos pruebas mejora la sensibilidad y la especificidad.",
      },
      {
        id: "excesivo",
        texto: "Infección por *H. pylori* resistente. Iniciar tratamiento.",
        acierto: false,
        respuesta:
          "Ninguna de las dos pruebas mide resistencia: eso requiere una prueba de sensibilidad. Y el tratamiento lo decide el equipo clínico, no el informe.",
      },
      {
        id: "escaso",
        texto: "Se observan bacterias.",
        acierto: false,
        respuesta:
          "Es cierto, pero inútil para decidir. Faltan la morfología, el Gram, el resultado de la ureasa y qué sugieren juntos.",
      },
    ],
    fuentes: ["urgessa-2023", "siwiec-2026", "malfertheiner-2022"],
  },
  revision: { estado: "borrador" },
};

/** Tiempos del protocolo del manual de la UNRC (fuente `reynoso-gram`). */
export const PASOS_GRAM: readonly PasoTincion[] = [
  {
    id: "cristal-violeta",
    reactivo: "Cristal violeta",
    funcion: "Colorante primario",
    segundos: 60,
    efectoPositivo: "Violeta",
    efectoNegativo: "Violeta",
  },
  {
    id: "lugol",
    reactivo: "Lugol",
    funcion: "Mordiente: forma un complejo grande con el cristal violeta",
    segundos: 60,
    efectoPositivo: "Violeta",
    efectoNegativo: "Violeta",
  },
  {
    id: "alcohol-acetona",
    reactivo: "Alcohol-acetona",
    funcion: "Decolorante: altera la membrana externa de las gramnegativas",
    segundos: 10,
    efectoPositivo: "Violeta",
    efectoNegativo: "Incoloro",
  },
  {
    id: "safranina",
    reactivo: "Safranina",
    funcion: "Colorante de contraste",
    segundos: 30,
    efectoPositivo: "Violeta",
    efectoNegativo: "Rosado a rojo",
  },
];

/** Cómo se dibujan los receptores del recorrido. */
export const LEYENDA_RECEPTOR: Dato = {
  texto:
    "El antígeno Lewis b lleva dos fucosas. En la notación SNFG la fucosa es un triángulo rojo, la galactosa un círculo amarillo y la N-acetilglucosamina un cuadrado azul.",
  fuentes: ["ilver-1998", "neelamegham-2019"],
};

/** Qué deja ver el laboratorio de lo que se usó en el recorrido. */
export const PISTAS: readonly { recorrido: string; laboratorio: string }[] = [
  {
    recorrido: "Encendiste la ureasa para neutralizar el ácido",
    laboratorio: "La ureasa rápida vira a rosado",
  },
  {
    recorrido: "Nadaste con un cuerpo en espiral",
    laboratorio: "Se ven bacilos curvos al microscopio",
  },
  {
    recorrido: "Te envolvía una membrana externa",
    laboratorio: "El alcohol la altera, pierdes el violeta y quedas rosada",
  },
  {
    recorrido: "Te anclaste con BabA a Lewis b",
    laboratorio: "Estas pruebas no lo muestran: no todo lo que hace un microbio se ve en la lámina",
  },
];
