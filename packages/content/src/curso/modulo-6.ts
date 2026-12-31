import type { DatosLeccion } from "./armar.ts";

/** Trabajar seguro. */
export const MODULO_6: DatosLeccion[] = [
  {
    id: "bioseguridad",
    titulo: "Entrar al laboratorio",
    meta: "Decidir qué se hace y qué no dentro del laboratorio.",
    minutos: 4,
    ideas: [
      {
        titulo: "Toda muestra se trata como infecciosa",
        texto:
          "No puedes saber a simple vista qué lleva un tubo de sangre. Por eso la regla es la misma para todos: se maneja como si pudiera infectarte. Un microbio puede llegar a ti por la boca, por el aire, por un pinchazo o por contacto con la piel y los ojos.",
        figura: "epp",
        terminos: {
          Bioseguridad: "Conjunto de normas para no infectarse ni infectar a otros al trabajar.",
        },
      },
      {
        titulo: "Cuatro grupos, cuatro niveles",
        texto:
          "Los microbios se agrupan por su riesgo, del 1 al 4. El 1 no suele enfermar a un adulto sano. El 4 causa enfermedades muy graves, casi siempre sin tratamiento ni vacuna. El laboratorio se construye según eso. La mayoría de los laboratorios clínicos trabaja en el nivel 2.",
        figura: "niveles",
        terminos: { "Nivel de bioseguridad": "Grado de protección de un laboratorio, del 1 al 4." },
      },
      {
        titulo: "Tu armadura de cada día",
        texto:
          "Bata cerrada, guantes, gafas y mascarilla cuando haga falta. Lo que pueda salpicar o formar aerosoles se abre en una cabina de bioseguridad. No se come, no se bebe y no se pipetea con la boca. Y antes de salir, siempre, las manos con agua y jabón.",
        figura: "epp",
        resuelto: true,
        terminos: {
          Aerosol: "Gotitas tan pequeñas que quedan flotando en el aire.",
          "Cabina de bioseguridad":
            "Mueble con aire filtrado que protege a quien trabaja y a la muestra.",
        },
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "Es tu primer día. ¿Lo haces o no lo haces?",
      grupos: ["Lo hago", "No lo hago"],
      piezas: [
        {
          texto: "Abrochar la bata antes de entrar",
          grupo: 0,
          porque: "Protege tu ropa y tu piel. Y no se usa fuera del laboratorio.",
        },
        {
          texto: "Dejar el café en la mesa de trabajo",
          grupo: 1,
          porque: "Comer o beber lleva lo que hay en la mesa a tu boca.",
        },
        {
          texto: "Avisar enseguida de un derrame",
          grupo: 0,
          porque: "Un derrame se informa de inmediato, aunque sea pequeño.",
        },
        {
          texto: "Llevar la bata a la cafetería",
          grupo: 1,
          porque: "Sacarías del laboratorio lo que se le haya pegado.",
        },
        {
          texto: "Lavarme las manos al salir",
          grupo: 0,
          porque: "Siempre, aunque hayas usado guantes y salgas un momento.",
        },
        {
          texto: "Pipetear con la boca",
          grupo: 1,
          porque: "Está prohibido: es una vía directa de infección.",
        },
      ],
      cierre:
        "Ninguna de estas reglas es un trámite. Cada una corta una de las vías por las que un microbio puede llegar a ti.",
    },
    concepto: {
      id: "nivel-dos",
      tema: "bioseguridad",
      figura: "niveles",
      titulo: "Nivel 2 de bioseguridad",
      pista: "Donde trabaja la mayoría de los laboratorios clínicos",
      frente: "Llega un tubo de sangre de alguien que parece sano. ¿Cómo lo manejas?",
      reverso:
        "Como si pudiera infectarte: guantes, bata y cuidado con los aerosoles. Es la regla para toda muestra en un laboratorio de nivel 2.",
      pregunta: "¿Por qué se tratan todas las muestras como si fueran infecciosas?",
      opciones: [
        [
          "Porque a simple vista no se sabe cuál lo es",
          "Ni el aspecto del tubo ni el de la persona lo dicen.",
        ],
        ["Porque todas lo son", "La mayoría no lo es, pero no hay forma de saberlo al recibirlas."],
        ["Porque así se analizan más rápido", "La norma no busca rapidez, sino evitar contagios."],
      ],
    },
    fuentes: ["reynoso-bioseguridad"],
  },
  {
    id: "esteril-y-limpio",
    titulo: "Estéril no es limpio",
    meta: "Elegir cómo eliminar microbios de cada cosa.",
    minutos: 4,
    ideas: [
      {
        titulo: "Esterilizar: no queda ninguno",
        texto:
          "Esterilizar es eliminar toda forma de vida, incluidas las endosporas, unas cápsulas resistentes que forman algunas bacterias. El método más usado es el autoclave: vapor a presión, a 121 °C durante 15 minutos. Así se preparan los medios de cultivo y se tratan los desechos.",
        figura: "autoclave",
        terminos: {
          Esterilizar: "Eliminar todos los microbios, incluidas las esporas.",
          Autoclave: "Olla a presión de laboratorio que esteriliza con vapor a 121 °C.",
          Endospora:
            "Forma muy resistente en la que algunas bacterias esperan mejores condiciones.",
        },
      },
      {
        titulo: "Desinfectar no es lo mismo",
        texto:
          "Un desinfectante, como el hipoclorito, elimina los microbios peligrosos de una superficie, pero puede dejar esporas. Es demasiado fuerte para la piel. Para eso está el antiséptico, que se usa sobre tejido vivo: por ejemplo, antes de sacar sangre.",
        figura: "desinfectar",
        terminos: {
          Desinfectante: "Sustancia que elimina microbios peligrosos de objetos y superficies.",
          Antiséptico: "Sustancia que frena o elimina microbios sobre la piel o las mucosas.",
        },
      },
      {
        titulo: "Trabajar junto a la llama",
        texto:
          "El ansa es un alambre con un aro que sirve para tomar bacterias. Antes y después de usarla se pasa por la llama hasta que se pone al rojo. Luego se deja enfriar, o quemaría la muestra. Trabajar así, sin que entren microbios ajenos, es la técnica aséptica.",
        figura: "mechero",
        terminos: {
          "Ansa de siembra": "Alambre con un aro para tomar y repartir bacterias.",
          "Técnica aséptica":
            "Forma de trabajar que evita contaminar la muestra y a quien la maneja.",
        },
      },
    ],
    actividad: {
      tipo: "emparejar",
      consigna: "Cada cosa se trata de una manera. Une cada una con la suya.",
      encabezados: ["Qué quieres tratar", "Qué usas"],
      parejas: [
        { a: "Un medio de cultivo recién hecho", b: "Autoclave, a 121 °C" },
        { a: "El ansa entre dos siembras", b: "La llama, hasta el rojo" },
        { a: "La piel antes de sacar sangre", b: "Un antiséptico" },
        { a: "La mesa después de trabajar", b: "Un desinfectante, como el hipoclorito" },
        { a: "Un suero que el calor daña", b: "Un filtro con poros muy pequeños" },
      ],
      cierre:
        "La pregunta es siempre la misma: qué es, si aguanta el calor y si está vivo. Según eso se elige el método.",
    },
    concepto: {
      id: "autoclave",
      tema: "bioseguridad",
      figura: "autoclave",
      titulo: "Autoclave",
      pista: "Vapor a presión: 121 °C durante 15 minutos",
      frente: "¿Cómo esterilizas un medio de cultivo y a qué temperatura?",
      reverso:
        "En autoclave: vapor a presión, a 121 °C durante 15 minutos. Elimina también las endosporas, que resisten el agua hirviendo.",
      pregunta: "Limpias la mesa con hipoclorito. ¿Quedó estéril?",
      opciones: [
        [
          "No, quedó desinfectada",
          "Se eliminan los microbios peligrosos, pero pueden quedar esporas.",
        ],
        ["Sí, el hipoclorito lo mata todo", "Un desinfectante no garantiza eliminar las esporas."],
        [
          "Sí, si se deja secar",
          "Secarse no cambia lo que hace el producto. Estéril significa que no queda ninguno.",
        ],
      ],
    },
    fuentes: ["reynoso-esterilizacion", "reynoso-desinfectantes", "reynoso-siembra"],
  },
  {
    id: "el-microscopio",
    titulo: "El microscopio",
    meta: "Calcular el aumento y elegir el objetivo.",
    minutos: 5,
    ideas: [
      {
        titulo: "Dos lentes que se multiplican",
        texto:
          "La luz atraviesa la muestra y pasa por el objetivo, la lente que está cerca de ella. Después llega al ocular, por donde miras. El aumento total se obtiene multiplicando: con un ocular de 10× y un objetivo de 40×, ves todo 400 veces más grande.",
        figura: "microscopio",
        terminos: {
          Objetivo: "Lente que está cerca de la muestra. Suele ser de 10×, 40× o 100×.",
          Ocular: "Lente por la que miras. Suele aumentar 10 veces.",
        },
      },
      {
        titulo: "El aceite no es un capricho",
        texto:
          "Con el objetivo de 100× se pone una gota de aceite sobre la lámina. Sin ella, la luz se desvía al pasar del vidrio al aire y la imagen pierde detalle. El aceite guía la luz hasta la lente. Por eso se llama objetivo de inmersión: es el de las bacterias.",
        figura: "aceite",
        terminos: {
          "Objetivo de inmersión": "El de 100×, que se usa con una gota de aceite sobre la lámina.",
        },
      },
      {
        titulo: "Aumentar no es ver mejor",
        texto:
          "La resolución es la distancia más corta a la que dos puntos aún se ven separados. En un microscopio de luz es de unos 200 nm. Más allá, ampliar solo da una mancha más grande. Por eso los virus necesitan un microscopio electrónico.",
        figura: "aceite",
        resuelto: true,
        terminos: { Resolución: "Distancia más corta a la que dos puntos se distinguen como dos." },
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "aumento",
      consigna: "Gira el revólver y encuentra el aumento que pide cada observación.",
      cierre:
        "Se empieza siempre con el menor aumento para ubicarse, y se sube poco a poco. Para bacterias teñidas: 100×, aceite y 1000 aumentos.",
    },
    concepto: {
      id: "aumento-total",
      tema: "bioseguridad",
      figura: "microscopio",
      titulo: "Aumento total",
      pista: "Aumento del ocular por aumento del objetivo",
      frente: "Ocular de 10× y objetivo de 100×. ¿Qué aumento tienes?",
      reverso:
        "1000 aumentos: se multiplican. Con el objetivo de 100× se usa una gota de aceite de inmersión.",
      pregunta: "Quieres ver bacterias teñidas. ¿Qué objetivo usas?",
      opciones: [
        [
          "El de 100×, con aceite de inmersión",
          "Da 1000 aumentos con un ocular de 10×, y el aceite conserva el detalle.",
        ],
        [
          "El de 10×, sin aceite",
          "Sirve para ubicarte. Las bacterias serían puntos casi invisibles.",
        ],
        ["El de 100×, sin aceite", "Sin aceite la luz se desvía y la imagen se ve borrosa."],
      ],
    },
    fuentes: ["reynoso-microscopio"],
  },
];
