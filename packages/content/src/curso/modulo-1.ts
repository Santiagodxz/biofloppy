import type { DatosLeccion } from "./armar.ts";

/** El mundo microbiano. */
export const MODULO_1: DatosLeccion[] = [
  {
    id: "que-es-un-microbio",
    titulo: "Qué es un microbio",
    meta: "Reconocer los grandes grupos de microorganismos.",
    minutos: 4,
    ideas: [
      {
        titulo: "Hay vida que no se ve",
        texto:
          "En una gota de agua de charco viven seres que tus ojos no alcanzan a distinguir. Los llamamos microbios o microorganismos: seres tan pequeños que hace falta un microscopio para verlos. La microbiología es la ciencia que los estudia.",
        figura: "gota",
        terminos: {
          Microorganismo:
            "Ser tan pequeño que solo se ve con un microscopio. También se dice microbio.",
          Microbiología: "Ciencia que estudia los microorganismos.",
        },
      },
      {
        titulo: "Una sola célula puede ser un ser completo",
        texto:
          "La célula es la pieza básica de todo ser vivo. Tú estás hecho de billones de ellas, cada una con su trabajo. Una bacteria, en cambio, es una sola célula que lo hace todo: come, se mueve, se defiende y se reproduce por su cuenta.",
        figura: "gota",
        resuelto: true,
        terminos: {
          Célula: "Unidad básica de los seres vivos. Puede vivir sola o formar parte de un cuerpo.",
        },
      },
      {
        titulo: "Cuatro grupos que vas a oír siempre",
        texto:
          "Las bacterias son células sencillas, sin núcleo. Los hongos, como las levaduras, y los protozoos, como la ameba, son células con núcleo, igual que las tuyas. Los virus son otra cosa: un paquete de instrucciones que necesita una célula ajena para copiarse.",
        figura: "grupos",
        terminos: {
          Bacteria: "Ser de una sola célula, sin núcleo.",
          Hongo: "Ser con células con núcleo. Las levaduras y los mohos son hongos.",
          Protozoo: "Ser de una sola célula con núcleo. Algunos son parásitos.",
        },
      },
      {
        titulo: "El virus no es una célula",
        texto:
          "Un virus es material genético dentro de una cubierta de proteína. No come, no crece y no se divide. Por eso se discute si está vivo. Aun así lo estudia la microbiología, porque es diminuto y puede enfermar a personas, animales, plantas y hasta bacterias.",
        figura: "grupos",
        resuelto: true,
        terminos: {
          Virus:
            "Material genético con una cubierta de proteína. Solo se copia dentro de una célula.",
        },
      },
    ],
    actividad: {
      tipo: "emparejar",
      consigna: "Une cada grupo con lo que lo distingue.",
      encabezados: ["Grupo", "Cómo es"],
      parejas: [
        { a: "Bacteria", b: "Una célula sin núcleo que vive por su cuenta" },
        { a: "Levadura", b: "Un hongo de una sola célula, con núcleo" },
        { a: "Ameba", b: "Un protozoo: una célula con núcleo" },
        { a: "Virus de la gripe", b: "Instrucciones con cubierta; necesita una célula ajena" },
      ],
      cierre:
        "La primera pregunta ante un microbio es si es una célula. La segunda, si tiene núcleo. Con esas dos ya separas virus, bacterias y los demás.",
    },
    concepto: {
      id: "microorganismo",
      tema: "fundamentos",
      figura: "gota",
      titulo: "Microorganismo",
      pista: "Ser tan pequeño que solo se ve con microscopio",
      frente: "¿Qué tienen en común una bacteria, una levadura y una ameba?",
      reverso:
        "Las tres son microorganismos hechos de una sola célula. La bacteria no tiene núcleo; la levadura y la ameba, sí.",
      pregunta: "¿Cuál de estos microbios no está hecho de células?",
      opciones: [
        [
          "El virus de la gripe",
          "Un virus es material genético con una cubierta. No es una célula y necesita una para copiarse.",
        ],
        ["Una levadura", "La levadura es un hongo: una célula completa, con núcleo."],
        ["Una bacteria intestinal", "Las bacterias son seres de una sola célula."],
      ],
    },
    fuentes: ["nhgri-celula", "nhgri-virus", "medline-hongos", "medline-parasitos"],
  },
  {
    id: "que-tan-pequenos-son",
    titulo: "Qué tan pequeños son",
    meta: "Usar el micrómetro y el nanómetro sin perderte.",
    minutos: 5,
    ideas: [
      {
        titulo: "Mil veces más chico que un milímetro",
        texto:
          "Mira la rayita más pequeña de una regla: es un milímetro. Divídela en mil partes. Cada parte es un micrómetro, y se escribe µm. Es la unidad de las bacterias y de tus propias células. Un cabello mide entre 80 y 100 µm de ancho.",
        figura: "regla",
        terminos: {
          "Micrómetro (µm)": "La milésima parte de un milímetro. También se dice micra.",
        },
      },
      {
        titulo: "Las bacterias se miden en micrómetros",
        texto:
          "Casi todas las bacterias miden entre 1 y 10 µm de largo. Un glóbulo rojo de tu sangre mide unos 8 µm. Es decir: una bacteria pequeña cabe varias veces a lo ancho de un glóbulo rojo, y decenas de ellas en fila apenas cruzarían un cabello.",
        figura: "tamanos",
      },
      {
        titulo: "Los virus, en nanómetros",
        texto:
          "Si divides un micrómetro en mil partes obtienes un nanómetro, nm. Los virus se miden así: el de la gripe y el de la COVID-19 rondan los 100 nm. El microscopio de luz no distingue nada menor de 200 nm, así que para verlos hace falta uno de electrones.",
        figura: "tamanos",
        resuelto: true,
        terminos: { "Nanómetro (nm)": "La milésima parte de un micrómetro." },
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "escala",
      consigna: "Acércate con el control hasta encontrar cada cosa. Fíjate en la regla que cambia.",
      cierre:
        "Un cabello, 100 µm. Un glóbulo rojo, unos 8. Una bacteria, 1 o 2. Un virus, 0,1. Cada paso es unas diez veces más pequeño que el anterior.",
    },
    concepto: {
      id: "micrometro",
      tema: "fundamentos",
      figura: "tamanos",
      titulo: "Micrómetro",
      pista: "La milésima parte de un milímetro",
      frente: "¿En qué unidad mides una bacteria y en cuál un virus?",
      reverso:
        "La bacteria, en micrómetros: de 1 a 10 µm. El virus, en nanómetros: el de la gripe ronda los 100 nm. Un µm son 1000 nm.",
      pregunta: "Una bacteria mide 2 µm. ¿Cuántos nanómetros son?",
      opciones: [
        ["2000 nm", "Un micrómetro son 1000 nanómetros, así que 2 µm son 2000 nm."],
        ["200 nm", "Eso son 0,2 µm: el límite de lo que distingue un microscopio de luz."],
        [
          "0,002 nm",
          "Aquí se dividió en vez de multiplicar. El nanómetro es la unidad más pequeña.",
        ],
      ],
    },
    fuentes: [
      "asu-bacterias",
      "norton-observar",
      "escala-universo",
      "numeros-covid",
      "reynoso-microscopio",
    ],
  },
  {
    id: "tus-microbios",
    titulo: "Los microbios que viven contigo",
    meta: "Distinguir entre microbiota y microbio que enferma.",
    minutos: 4,
    ideas: [
      {
        titulo: "No estás solo",
        texto:
          "Sobre tu piel, en tu boca y sobre todo en tu intestino viven bacterias todo el tiempo. A ese conjunto se le llama microbiota. La mayoría no te hace daño, y muchas ayudan: colaboran con la digestión, facilitan que absorbas vitaminas y ayudan a frenar a otras que sí enferman.",
        figura: "cuerpo-microbios",
        terminos: {
          Microbiota: "Conjunto de microbios que vive normalmente en el cuerpo sin enfermarlo.",
        },
      },
      {
        titulo: "Tantas como células tienes",
        texto:
          "Durante años se dijo que había diez bacterias por cada célula humana. Un cálculo más cuidadoso lo corrigió: son unos 38 billones, casi tantas como células tienes. Todas juntas pesan unos 200 gramos. En ciencia, hasta los datos famosos se revisan.",
        figura: "balanza",
      },
      {
        titulo: "Los que enferman son la excepción",
        texto:
          "Se conocen unas 1400 especies capaces de enfermar a las personas. Parece mucho, pero se calcula que en la Tierra hay cerca de un billón de especies de microbios. Al que causa enfermedad se le llama patógeno. Encontrarlo entre tantos inocentes es parte de tu futuro trabajo.",
        figura: "patogenos",
        terminos: { Patógeno: "Microbio capaz de causar una enfermedad." },
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "Todo esto se oye por ahí. Pon cada frase donde va.",
      grupos: ["Es cierto", "Es un mito"],
      piezas: [
        {
          texto: "En tu intestino viven bacterias ahora mismo",
          grupo: 0,
          porque: "Es donde más hay. Forman parte de tu microbiota.",
        },
        {
          texto: "Todas las bacterias enferman",
          grupo: 1,
          porque: "La mayoría no puede enfermarte, y varias te ayudan.",
        },
        {
          texto: "Tienes diez bacterias por cada célula tuya",
          grupo: 1,
          porque: "Ese dato se corrigió: la cantidad es parecida, casi una por cada célula.",
        },
        {
          texto: "Algunas bacterias ayudan a la digestión",
          grupo: 0,
          porque: "Las del intestino ayudan a digerir y a absorber vitaminas.",
        },
        {
          texto: "Un cuerpo sano no tiene microbios",
          grupo: 1,
          porque: "Un cuerpo sano está lleno de ellos. Lo raro sería no tenerlos.",
        },
        {
          texto: "Solo una parte mínima de las especies es patógena",
          grupo: 0,
          porque: "Unas 1400 conocidas, frente a cerca de un billón de especies estimadas.",
        },
      ],
      cierre:
        "Encontrar una bacteria en una persona no significa que esté enferma. Hay que saber cuál es, dónde estaba y si está haciendo daño.",
    },
    concepto: {
      id: "microbiota",
      tema: "fundamentos",
      figura: "cuerpo-microbios",
      titulo: "Microbiota",
      pista: "Los microbios que viven en ti sin enfermarte",
      frente: "Encuentras bacterias en la piel de alguien sano. ¿Está infectado?",
      reverso:
        "No necesariamente. La piel, la boca y el intestino tienen su microbiota normal. Son tantas bacterias como células tiene el cuerpo.",
      pregunta:
        "¿Cuántas bacterias viven en el cuerpo de una persona, según los cálculos actuales?",
      opciones: [
        [
          "Casi tantas como células tiene su cuerpo",
          "Unos 38 billones, una cantidad parecida a la de células humanas.",
        ],
        ["Diez veces más que sus células", "Es la cifra antigua. Se revisó y resultó exagerada."],
        [
          "Ninguna, si está sana",
          "Una persona sana también está llena de bacterias, sobre todo en el intestino.",
        ],
      ],
    },
    fuentes: ["sender-2016", "balloux-2017", "medline-bacterias"],
  },
  {
    id: "que-hace-el-laboratorio",
    titulo: "Qué hace un bioanalista",
    meta: "Saber qué responde cada área del laboratorio.",
    minutos: 4,
    ideas: [
      {
        titulo: "De un síntoma a un dato",
        texto:
          "Una persona llega con fiebre. El médico sospecha, pero necesita pruebas. Toma una muestra de sangre, orina o tejido y la envía al laboratorio. Allí alguien la analiza y devuelve un resultado en el que se pueda confiar. Ese alguien vas a ser tú.",
        figura: "laboratorio",
        terminos: {
          "Muestra clínica": "Sangre, orina, tejido u otro material de una persona que se analiza.",
        },
      },
      {
        titulo: "Una profesión con varios nombres",
        texto:
          "En Colombia la ley la llama bacteriología. En otros países se habla de bioanálisis, y hay más nombres. El trabajo se parece: apoyar el diagnóstico y el seguimiento de la enfermedad, vigilar epidemias, cuidar la calidad, investigar y dirigir laboratorios y bancos de sangre.",
        figura: "laboratorio",
        resuelto: true,
        terminos: {
          Bioanálisis: "Profesión que analiza muestras del cuerpo para ayudar a cuidar la salud.",
        },
      },
      {
        titulo: "Cada área responde una pregunta",
        texto:
          "Microbiología busca qué microbio hay. Hematología mira las células de la sangre. Química clínica mide sustancias, como la glucosa. Parasitología busca parásitos. El banco de sangre comprueba qué sangre puede recibir cada persona. En este curso vas a visitarlas todas.",
        figura: "areas",
        terminos: {
          Hematología: "Área que estudia la sangre y sus células.",
          "Química clínica": "Área que mide sustancias en la sangre, la orina y otros líquidos.",
        },
      },
    ],
    actividad: {
      tipo: "emparejar",
      consigna: "Llegan cuatro preguntas al laboratorio. Envía cada una a su área.",
      encabezados: ["Pregunta", "Área"],
      parejas: [
        { a: "¿Qué bacteria causa esta infección?", b: "Microbiología" },
        { a: "¿Tiene pocos glóbulos rojos?", b: "Hematología" },
        { a: "¿Está alta la glucosa?", b: "Química clínica" },
        { a: "¿Puede recibir esta bolsa de sangre?", b: "Banco de sangre" },
      ],
      cierre:
        "Una misma persona puede necesitar varias áreas a la vez. Cada resultado es una pieza, y el equipo de salud arma el cuadro completo.",
    },
    concepto: {
      id: "areas-laboratorio",
      tema: "fundamentos",
      figura: "areas",
      titulo: "Áreas del laboratorio",
      pista: "Microbiología, hematología, química clínica y banco de sangre",
      frente: "Llega una muestra para medir glucosa. ¿A qué área va?",
      reverso:
        "A química clínica, que mide sustancias. Las células van a hematología y los microbios, a microbiología.",
      pregunta: "¿Qué área del laboratorio cuenta y observa las células de la sangre?",
      opciones: [
        ["Hematología", "Estudia los glóbulos rojos, los glóbulos blancos y las plaquetas."],
        ["Química clínica", "Mide sustancias disueltas, como la glucosa o la creatinina."],
        ["Microbiología", "Busca e identifica microbios en las muestras."],
      ],
    },
    fuentes: ["ley-841", "medline-hemograma", "medline-glucosa"],
  },
];
