import type { DatosLeccion } from "./armar.ts";

/** La célula. */
export const MODULO_2: DatosLeccion[] = [
  {
    id: "con-nucleo-o-sin-nucleo",
    titulo: "Con núcleo o sin núcleo",
    meta: "Separar células procariotas de eucariotas.",
    minutos: 4,
    ideas: [
      {
        titulo: "Toda célula tiene lo mismo de base",
        texto:
          "Una membrana la separa de lo que hay fuera. Dentro hay un líquido, el citoplasma, donde ocurre casi todo. Tiene ADN, que guarda las instrucciones, y ribosomas, que las leen para fabricar proteínas. Esto vale para una bacteria y para una neurona.",
        figura: "pro-eu",
        terminos: {
          Membrana: "Capa fina que rodea la célula y controla lo que entra y lo que sale.",
          Citoplasma: "El interior de la célula, donde están sus partes y ocurren sus reacciones.",
          ADN: "Molécula que guarda las instrucciones para construir y mantener la célula.",
        },
      },
      {
        titulo: "La gran diferencia es el núcleo",
        texto:
          "En tus células el ADN está guardado en un compartimento con su propia membrana: el núcleo. A estas células se les llama eucariotas. En las bacterias el ADN está suelto en el citoplasma, en una zona sin pared. Son procariotas, y casi siempre mucho más pequeñas.",
        figura: "pro-eu",
        resuelto: true,
        terminos: {
          Eucariota: "Célula con núcleo. Así son las de animales, plantas, hongos y protozoos.",
          Procariota: "Célula sin núcleo. Así son las bacterias y las arqueas.",
        },
      },
      {
        titulo: "Por qué te importa",
        texto:
          "Las diferencias son blancos. La penicilina ataca la pared de las bacterias, y tus células no tienen esa pared: por eso daña a unas y no a otras. En cambio, los hongos son eucariotas como tú, y es más difícil encontrar un medicamento que los afecte solo a ellos.",
        figura: "blanco",
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "¿Tiene núcleo? Envía cada uno a su grupo.",
      grupos: ["Procariota, sin núcleo", "Eucariota, con núcleo"],
      piezas: [
        {
          texto: "Una bacteria del intestino",
          grupo: 0,
          porque: "Todas las bacterias son procariotas: su ADN no está en un núcleo.",
        },
        {
          texto: "Una célula de tu piel",
          grupo: 1,
          porque: "Las células animales guardan su ADN en un núcleo.",
        },
        {
          texto: "La levadura del pan",
          grupo: 1,
          porque: "La levadura es un hongo, y los hongos son eucariotas.",
        },
        {
          texto: "Una arquea de aguas termales",
          grupo: 0,
          porque: "Las arqueas son otro gran grupo de seres vivos, también sin núcleo.",
        },
        {
          texto: "Una ameba",
          grupo: 1,
          porque: "Es un protozoo: una sola célula, pero con núcleo.",
        },
        {
          texto: "El moho de una fruta",
          grupo: 1,
          porque: "El moho es un hongo de muchas células, todas con núcleo.",
        },
      ],
      cierre:
        "Ser de una sola célula no significa ser procariota. La levadura y la ameba son una célula con núcleo.",
    },
    concepto: {
      id: "procariota",
      tema: "celula",
      figura: "pro-eu",
      titulo: "Procariota",
      pista: "Célula con el ADN suelto, sin núcleo",
      frente: "¿Qué le falta a una bacteria que tus células sí tienen?",
      reverso:
        "Un núcleo. Su ADN está en el citoplasma, sin una membrana que lo encierre. Por eso es procariota.",
      pregunta: "Miras una célula y su ADN está dentro de una membrana propia. ¿Qué puede ser?",
      opciones: [
        ["Una levadura", "Los hongos son eucariotas: su ADN está dentro de un núcleo."],
        ["Una bacteria", "Las bacterias son procariotas: no tienen núcleo."],
        ["Una arquea", "Las arqueas tampoco tienen núcleo."],
      ],
    },
    fuentes: ["nhgri-celula", "theriot-2013", "woese-1990", "nhgri-ribosoma", "sauvage-2016"],
  },
  {
    id: "por-dentro-de-una-bacteria",
    titulo: "Por dentro de una bacteria",
    meta: "Nombrar las partes de una bacteria y qué hacen.",
    minutos: 5,
    ideas: [
      {
        titulo: "El centro de mando",
        texto:
          "El ADN principal forma un ovillo en medio de la célula: el nucleoide. Muchas bacterias llevan además plásmidos, unos anillos pequeños de ADN que se copian por separado. A su alrededor hay muchísimos ribosomas fabricando proteínas sin parar.",
        figura: "bacteria-corte",
        terminos: {
          Nucleoide: "Zona de la bacteria donde está su ADN principal. No tiene membrana.",
          Plásmido:
            "Anillo pequeño de ADN, aparte del principal, que puede pasar de una bacteria a otra.",
          Ribosoma: "Estructura que lee las instrucciones y fabrica proteínas.",
        },
      },
      {
        titulo: "Dos capas que la protegen",
        texto:
          "La membrana es fina y flexible: decide qué entra y qué sale. Por fuera está la pared, una malla rígida que le da forma y evita que reviente cuando entra agua. Algunas suman por fuera una cápsula, una capa viscosa que las protege aún más.",
        figura: "bacteria-corte",
        resuelto: true,
        terminos: {
          "Pared celular":
            "Malla rígida que rodea la membrana, da forma a la bacteria y evita que reviente.",
          Cápsula: "Capa viscosa que algunas bacterias tienen por fuera de la pared.",
        },
      },
      {
        titulo: "Lo que sobresale",
        texto:
          "El flagelo es un filamento largo que gira como una hélice y la hace nadar. Las fimbrias son pelitos cortos que la agarran a las superficies. Son tan finos que un microscopio de luz no los ve sin una tinción especial que los engrosa.",
        figura: "bacteria-fuera",
        terminos: {
          Flagelo: "Filamento largo que gira y mueve a la bacteria.",
          Fimbria: "Pelito corto con el que la bacteria se adhiere a una superficie.",
        },
      },
    ],
    actividad: {
      tipo: "senalar",
      consigna: "Toca en el dibujo la parte que cumple cada función.",
      figura: "bacteria-corte-muda",
      puntos: [
        {
          nombre: "Nucleoide",
          pista: "Guarda las instrucciones principales de la bacteria.",
          x: 97,
          y: 62,
        },
        {
          nombre: "Plásmido",
          pista: "Anillo de ADN aparte, que puede pasar a otra bacteria.",
          x: 138,
          y: 80,
        },
        { nombre: "Ribosoma", pista: "Fabrica las proteínas.", x: 62, y: 80 },
        {
          nombre: "Pared celular",
          pista: "Malla rígida que da forma y evita que reviente.",
          x: 100,
          y: 27,
        },
        { nombre: "Flagelo", pista: "Gira y la hace nadar.", x: 22, y: 60 },
      ],
      cierre:
        "Cada parte es también una pista o un blanco. La pared decide el color en la tinción de Gram, y muchos antibióticos atacan la pared o los ribosomas.",
    },
    concepto: {
      id: "ribosoma",
      tema: "celula",
      figura: "bacteria-corte",
      titulo: "Ribosoma",
      pista: "Lee las instrucciones y fabrica proteínas",
      frente: "¿Qué parte de la bacteria fabrica sus proteínas?",
      reverso:
        "El ribosoma. Lee una copia de las instrucciones del ADN y arma la proteína pieza a pieza. Sin ribosomas, la bacteria no puede crecer.",
      pregunta: "Un antibiótico impide que la bacteria fabrique proteínas. ¿Qué parte bloquea?",
      opciones: [
        ["El ribosoma", "Es donde se fabrican las proteínas. Sin él, la bacteria no puede crecer."],
        ["El flagelo", "El flagelo sirve para nadar, no para fabricar."],
        ["La cápsula", "La cápsula es una capa externa que la protege. No fabrica nada."],
      ],
    },
    fuentes: [
      "nhgri-ribosoma",
      "nhgri-plasmido",
      "silhavy-2010",
      "reynoso-tinciones",
      "fu-2026",
      "munita-2016",
    ],
  },
  {
    id: "dos-tipos-de-pared",
    titulo: "Dos tipos de pared",
    meta: "Explicar en qué se diferencian grampositivas y gramnegativas.",
    minutos: 4,
    ideas: [
      {
        titulo: "Una malla que aguanta la presión",
        texto:
          "Dentro de una bacteria hay más sustancias disueltas que fuera, y por eso el agua tiende a entrar. Lo que impide que reviente es el peptidoglicano: una malla resistente hecha de azúcares y trozos de proteína que la rodea por completo.",
        figura: "malla",
        terminos: {
          Peptidoglicano: "Malla de azúcares y péptidos que forma la pared de las bacterias.",
        },
      },
      {
        titulo: "Grampositivas: una pared gruesa",
        texto:
          "Un grupo de bacterias tiene muchas capas de esa malla, una sobre otra, atravesadas por cadenas largas llamadas ácidos teicoicos. No hay nada más por fuera. Son las grampositivas. *Staphylococcus aureus*, que vive en la piel, es una de ellas.",
        figura: "paredes",
        terminos: {
          Grampositiva: "Bacteria con pared gruesa de peptidoglicano y sin membrana externa.",
        },
      },
      {
        titulo: "Gramnegativas: delgada, pero con abrigo",
        texto:
          "El otro grupo tiene una malla delgada y, por encima, una segunda membrana. Esa membrana externa lleva lipopolisacárido, una sustancia que hace reaccionar con fuerza a las defensas. Son las gramnegativas, como *Escherichia coli*. La membrana externa frena además la entrada de algunos antibióticos.",
        figura: "paredes",
        resuelto: true,
        terminos: {
          Gramnegativa: "Bacteria con pared delgada y una membrana externa por encima.",
          Lipopolisacárido:
            "Sustancia de la membrana externa de las gramnegativas. Se abrevia LPS.",
        },
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "¿De qué pared se habla? Pon cada rasgo en su grupo.",
      grupos: ["Grampositiva", "Gramnegativa"],
      piezas: [
        {
          texto: "Muchas capas de peptidoglicano",
          grupo: 0,
          porque: "La pared gruesa es lo que define a las grampositivas.",
        },
        {
          texto: "Tiene una membrana externa",
          grupo: 1,
          porque: "Solo las gramnegativas tienen esa segunda membrana.",
        },
        {
          texto: "Lleva lipopolisacárido",
          grupo: 1,
          porque: "El LPS está en la membrana externa, que las grampositivas no tienen.",
        },
        {
          texto: "Tiene ácidos teicoicos",
          grupo: 0,
          porque: "Son cadenas largas que atraviesan la pared gruesa de las grampositivas.",
        },
        {
          texto: "Una sola capa delgada de malla",
          grupo: 1,
          porque: "Las gramnegativas compensan esa pared delgada con la membrana externa.",
        },
      ],
      cierre:
        "Esta diferencia explica el color de la tinción de Gram, que verás en el módulo 7. Es la primera pregunta que se le hace a una bacteria.",
    },
    concepto: {
      id: "dos-paredes",
      tema: "celula",
      figura: "paredes",
      titulo: "Las dos paredes",
      pista: "Gruesa y sola, o delgada con membrana externa",
      frente: "¿Qué tiene una gramnegativa por fuera de su pared?",
      reverso:
        "Una membrana externa con lipopolisacárido. Su pared es delgada. La grampositiva la tiene gruesa y sin nada por fuera.",
      pregunta: "¿Cuál de estas descripciones es la de una bacteria grampositiva?",
      opciones: [
        [
          "Pared gruesa de peptidoglicano y ninguna membrana externa",
          "Esa pared de muchas capas es su rasgo principal.",
        ],
        ["Pared delgada cubierta por una membrana externa", "Esa es la gramnegativa."],
        [
          "Sin pared, solo con membrana",
          "Casi todas las bacterias tienen pared. Sin ella, muchas reventarían.",
        ],
      ],
    },
    fuentes: ["silhavy-2010", "reynoso-gram", "gonzalez-2022"],
  },
  {
    id: "formas-y-agrupaciones",
    titulo: "Formas y agrupaciones",
    meta: "Describir una bacteria por su forma y su orden.",
    minutos: 4,
    ideas: [
      {
        titulo: "Bolitas, varillas y espirales",
        texto:
          "Lo primero que verás en el microscopio es la forma. Si es redonda, se llama coco. Si es alargada, bacilo. También las hay curvas, como una coma, y en espiral. La pared es la que mantiene esa forma, y es bastante constante en cada especie.",
        figura: "formas",
        terminos: {
          Coco: "Bacteria redondeada.",
          Bacilo: "Bacteria con forma de varilla.",
          Espirilo: "Bacteria con forma de espiral rígida.",
        },
      },
      {
        titulo: "Hay quien no se separa",
        texto:
          "Al dividirse, algunas bacterias se quedan pegadas. Si siempre se parten en la misma dirección, forman cadenas. Si lo hacen en varias direcciones, forman racimos, como uvas. También hay parejas. El orden depende de cómo se divide cada una.",
        figura: "agrupaciones",
      },
      {
        titulo: "El nombre y la imagen",
        texto:
          "Con el tiempo asociarás nombres con imágenes: *Staphylococcus* crece en racimos y *Streptococcus*, en cadenas. El nombre científico completo tiene dos palabras, género y especie, y se escribe en cursiva: *Staphylococcus aureus*. La primera se puede abreviar: *S. aureus*.",
        figura: "agrupaciones",
        resuelto: true,
        terminos: {
          Género: "Primera palabra del nombre científico. Agrupa especies parecidas.",
          Especie: "Las dos palabras juntas: *Escherichia coli* es una especie.",
        },
      },
    ],
    actividad: {
      tipo: "senalar",
      consigna: "Estás frente al microscopio. Toca lo que pide cada pista.",
      figura: "campo-formas",
      puntos: [
        { nombre: "Cocos en racimo", pista: "Bolitas amontonadas como uvas.", x: 74, y: 39 },
        { nombre: "Cocos en cadena", pista: "Bolitas en fila, una tras otra.", x: 126, y: 35 },
        { nombre: "Bacilos", pista: "Varillas rectas.", x: 72, y: 90 },
        { nombre: "Espirales", pista: "Con vueltas, como un sacacorchos.", x: 130, y: 91 },
      ],
      cierre:
        "Forma, agrupación y color: con esas tres palabras ya se puede escribir una primera descripción. Por ejemplo, cocos grampositivos en racimo.",
    },
    concepto: {
      id: "formas-bacterias",
      tema: "celula",
      figura: "agrupaciones",
      titulo: "Coco y bacilo",
      pista: "Bacteria redonda y bacteria con forma de varilla",
      frente: "Ves bolitas en racimo. ¿Cómo lo describes?",
      reverso:
        "Cocos en racimo. Es la disposición típica de *Staphylococcus*. En cadena sería la de *Streptococcus*.",
      pregunta: "En la lámina hay bacterias redondas en fila, como un collar. ¿Cómo las describes?",
      opciones: [
        [
          "Cocos en cadena",
          "Coco es la forma redonda, y la fila es una cadena. Es típico de *Streptococcus*.",
        ],
        ["Bacilos en racimo", "El bacilo es una varilla, y el racimo es un montón sin fila."],
        [
          "Cocos en racimo",
          "La forma está bien, pero el racimo parece un puñado de uvas, no un collar.",
        ],
      ],
    },
    fuentes: ["medline-bacterias", "zapun-2008", "gherardi-2023", "katsuno-2026", "reynoso-gram"],
  },
];
