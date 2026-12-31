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
    pregunta:
      "La paciente está en endoscopia. Elige un instrumento y toma la muestra donde haga falta.",
    solucion: "Biopsias con pinza, una del antro y una del cuerpo.",
    explicacion:
      "La bacteria se reparte de forma desigual, así que un solo fragmento puede salir limpio. Con uno de antro y uno de cuerpo, lejos de la úlcera, la ureasa rápida rinde más.",
    instrumentos: [
      {
        id: "pinza",
        nombre: "Pinza de biopsia",
        acierto: true,
        respuesta: "La pinza toma un fragmento de mucosa, que es donde vive la bacteria.",
      },
      {
        id: "sonda",
        nombre: "Sonda de aspiración",
        acierto: false,
        respuesta:
          "La sonda saca jugo gástrico. La bacteria vive en lo profundo del moco, no flotando en la luz, y ahí puede haber otras bacterias con ureasa.",
      },
      {
        id: "tubo",
        nombre: "Tubo para suero",
        acierto: false,
        respuesta:
          "Con suero buscarías anticuerpos. No distinguen una infección activa de una pasada, y esa es justo la pregunta.",
      },
    ],
    sitios: [
      { id: "cuerpo", nombre: "Cuerpo" },
      { id: "antro", nombre: "Antro" },
    ],
    incompleta:
      "Con un solo sitio puedes caer en una zona sin bacterias y dar un falso negativo. Falta otra biopsia.",
    fuentes: ["yang-hu-2021", "siwiec-2026", "schreiber-2004", "imperial-2024", "osaki-2008"],
  },
  medicacion: {
    id: "medicacion",
    titulo: "Fase preanalítica",
    pregunta: "Antes de procesar, lee la historia. Toca el dato que puede arruinar la prueba.",
    solucion: "El omeprazol que suspendió ayer: puede causar un falso negativo.",
    explicacion:
      "El omeprazol reduce las bacterias activas y con ellas la ureasa. Hoy la muestra se procesa igual, pero anotas el dato: un resultado negativo no descartaría la infección.",
    historia: [
      {
        texto: "Mujer de 46 años.",
        clave: false,
        respuesta: "La edad no cambia la reacción de la ureasa.",
      },
      {
        texto: "Ardor en la boca del estómago desde hace tres meses.",
        clave: false,
        respuesta: "Es el motivo de la consulta. No altera la prueba.",
      },
      {
        texto: "Toma omeprazol por su cuenta. Lo suspendió ayer.",
        clave: true,
        respuesta: "Los inhibidores de la bomba de protones bajan la sensibilidad de la prueba.",
      },
      {
        texto: "La endoscopia muestra gastritis y una úlcera duodenal.",
        clave: false,
        respuesta: "Orienta el diagnóstico, pero no impide leer la prueba.",
      },
    ],
    espera: {
      pregunta:
        "Si hubiera que confirmar con una prueba de aliento, ¿cuántos días sin omeprazol esperarías?",
      hoy: 1,
      minimo: 14,
      maximo: 28,
      corta:
        "Es pronto: aún puede haber pocas bacterias activas y salir un falso negativo. Alarga la espera.",
    },
    fuentes: ["yang-hu-2021", "siwiec-2026", "el-nujumi-1998"],
  },
  reaccion: {
    id: "reaccion",
    titulo: "Ureasa rápida",
    pregunta: "El pocillo se puso rosado. Ordena lo que pasó dentro.",
    solucion: "Positiva: la ureasa de la biopsia libera amoníaco, sube el pH y vira el indicador.",
    explicacion:
      "La prueba es positiva: hay actividad de ureasa en la biopsia. Es la misma reacción con la que te protegiste del ácido.",
    piezas: [
      "La biopsia aporta ureasa",
      "La ureasa parte la urea",
      "Se libera amoníaco",
      "Sube el pH",
      "El rojo de fenol vira a rosado",
    ],
    fuentes: ["siwiec-2026", "celli-2009"],
  },
  lecturaGram: {
    id: "lectura-gram",
    titulo: "Lectura del Gram",
    pregunta: "Describe el campo de la muestra. El otro campo es un control grampositivo.",
    solucion: "Bacilos curvos, rosados: gramnegativos.",
    explicacion:
      "Perdieron el violeta con el alcohol y tomaron la safranina. La forma curva orienta, pero no identifica la especie por sí sola.",
    campos: [
      {
        id: "forma",
        nombre: "Forma",
        opciones: [
          {
            texto: "Bacilos curvos",
            correcta: true,
            porque: "Son alargados y con una curva, a veces en espiral.",
          },
          {
            texto: "Cocos en racimo",
            correcta: false,
            porque: "Los cocos en racimo son los del control. Mira el campo de la muestra.",
          },
        ],
      },
      {
        id: "color",
        nombre: "Color",
        opciones: [
          { texto: "Rosado", correcta: true, porque: "Es el color que aporta la safranina." },
          {
            texto: "Violeta",
            correcta: false,
            porque: "El violeta quedó en el control. La muestra lo perdió con el alcohol.",
          },
        ],
      },
      {
        id: "gram",
        nombre: "Gram",
        opciones: [
          {
            texto: "Negativo",
            correcta: true,
            porque: "Rosado al final significa que no retuvo el cristal violeta.",
          },
          {
            texto: "Positivo",
            correcta: false,
            porque: "Una grampositiva habría conservado el violeta, como el control.",
          },
        ],
      },
    ],
    fuentes: ["reynoso-gram", "marshall-1984", "beveridge-1983"],
  },
  informe: {
    id: "informe",
    titulo: "Informe",
    pregunta: "Arma el informe. Incluye solo lo que estas pruebas permiten afirmar.",
    solucion:
      "Ureasa rápida positiva y bacilos gramnegativos curvos, compatibles con *H. pylori*. Correlacionar con histología.",
    explicacion:
      "Dices lo que viste, lo que sugiere y qué falta para confirmarlo. Usar al menos dos pruebas mejora la sensibilidad y la especificidad.",
    frases: [
      {
        id: "ureasa",
        texto: "Ureasa rápida: positiva.",
        incluir: true,
        porque: "Es un resultado que obtuviste.",
      },
      {
        id: "gram",
        texto: "Se observan bacilos gramnegativos curvos.",
        incluir: true,
        porque: "Describe forma y tinción, que es lo que se ve en la lámina.",
      },
      {
        id: "compatible",
        texto: "Hallazgos compatibles con *Helicobacter pylori*.",
        incluir: true,
        porque: "Une las dos pruebas sin afirmar más de lo que muestran.",
      },
      {
        id: "histologia",
        texto: "Correlacionar con histología.",
        incluir: true,
        porque: "Dice qué falta para confirmar.",
      },
      {
        id: "resistente",
        texto: "Cepa resistente a claritromicina.",
        incluir: false,
        porque: "Ninguna de las dos pruebas mide resistencia. Eso pide una prueba de sensibilidad.",
      },
      {
        id: "tratamiento",
        texto: "Iniciar tratamiento antibiótico.",
        incluir: false,
        porque: "El tratamiento lo decide el equipo clínico, no el informe del laboratorio.",
      },
      {
        id: "vago",
        texto: "Se observan bacterias.",
        incluir: false,
        porque: "Es cierto, pero no ayuda a decidir: faltan la forma y el Gram.",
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
    descripcion: "Entra en todas las bacterias y las tiñe de violeta.",
    segundos: 60,
    efectoPositivo: "Violeta",
    efectoNegativo: "Violeta",
  },
  {
    id: "lugol",
    reactivo: "Lugol",
    funcion: "Mordiente: forma un complejo grande con el cristal violeta",
    descripcion: "Se une al cristal violeta y forma un complejo grande, difícil de sacar.",
    segundos: 60,
    efectoPositivo: "Violeta",
    efectoNegativo: "Violeta",
  },
  {
    id: "alcohol-acetona",
    reactivo: "Alcohol-acetona",
    funcion: "Decolorante: altera la membrana externa de las gramnegativas",
    descripcion: "Les quita el violeta a las gramnegativas. Las grampositivas lo retienen.",
    segundos: 10,
    efectoPositivo: "Violeta",
    efectoNegativo: "Incoloro",
  },
  {
    id: "safranina",
    reactivo: "Safranina",
    funcion: "Colorante de contraste",
    descripcion: "Tiñe de rosado las bacterias que quedaron sin color.",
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
