import type { DatosLeccion } from "./armar.ts";

/** Descubrir un microbio. */
export const MODULO_7: DatosLeccion[] = [
  {
    id: "tincion-de-gram",
    titulo: "La tinción de Gram",
    meta: "Predecir de qué color queda cada bacteria en cada paso.",
    minutos: 5,
    ideas: [
      {
        titulo: "Teñir para poder ver",
        texto:
          "Una bacteria es casi transparente. Para verla se extiende la muestra en una lámina de vidrio, se deja secar y se fija con calor: así se pega y no se la lleva el agua. A esa capa fina se le llama frotis. Después se le pone un colorante.",
        figura: "frotis",
        terminos: {
          Frotis: "Capa muy fina de muestra extendida sobre una lámina de vidrio.",
          Lámina: "Rectángulo de vidrio donde se pone la muestra. También se dice portaobjetos.",
        },
      },
      {
        titulo: "Cuatro reactivos, dos colores",
        texto:
          "El cristal violeta tiñe a todas. El lugol forma con él un complejo grande. El alcohol es la prueba: la pared gruesa retiene el violeta y la delgada lo pierde. La safranina tiñe de rosa a las que quedaron sin color. Al final, dos colores separan los dos grupos.",
        figura: "gram-cuatro",
        terminos: {
          Mordiente: "Sustancia que ayuda a fijar un colorante. En el Gram es el lugol.",
          "Colorante de contraste":
            "El que tiñe lo que quedó sin color. En el Gram es la safranina.",
        },
      },
      {
        titulo: "Violeta o rosa",
        texto:
          "Las grampositivas terminan violetas y las gramnegativas, rosadas. El resultado está en minutos, mucho antes que el cultivo, y orienta el tratamiento. No dice qué especie es, pero descarta a la mitad de los sospechosos. Tiene un punto débil: demasiado alcohol decolora a todas.",
        figura: "gram-cuatro",
        resuelto: true,
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "tincion",
      consigna:
        "Hay una bacteria de cada tipo en la lámina. Antes de cada reactivo, di cómo quedarán.",
      cierre:
        "El paso que decide es el alcohol. Antes de él, las dos son violetas. Después, solo la de pared gruesa conserva el color.",
    },
    concepto: {
      id: "gram-colores",
      tema: "tinciones",
      figura: "gram-cuatro",
      titulo: "Los colores del Gram",
      pista: "Violeta, pared gruesa; rosa, pared delgada",
      frente: "Ves bacilos rosados en un Gram. ¿Qué sabes de su pared?",
      reverso:
        "Que es delgada y tiene una membrana externa: son gramnegativos. El alcohol les quitó el violeta y la safranina los tiñó.",
      pregunta: "Acabas de aplicar el alcohol. ¿Cómo se ven ahora las gramnegativas?",
      opciones: [
        ["Sin color", "Perdieron el violeta y todavía no reciben la safranina."],
        ["Violetas", "Así quedan las grampositivas, que retienen el colorante."],
        ["Rosadas", "Se verán rosadas después de la safranina, no antes."],
      ],
    },
    fuentes: ["reynoso-gram", "reynoso-tinciones", "silhavy-2010", "samuel-2016"],
  },
  {
    id: "cultivar",
    titulo: "Hacerlos crecer",
    meta: "Obtener colonias separadas a partir de una mezcla.",
    minutos: 5,
    ideas: [
      {
        titulo: "Un plato con comida",
        texto:
          "Un medio de cultivo es alimento para bacterias. Si es líquido, se llama caldo. Si se le añade agar, una gelatina que viene de algas, queda sólido y se sirve en una caja de Petri. Sobre él, cada bacteria se queda quieta y se multiplica en su sitio.",
        figura: "petri",
        terminos: {
          "Medio de cultivo":
            "Preparación con los nutrientes que un microbio necesita para crecer.",
          Agar: "Sustancia de algas que vuelve sólido un medio de cultivo.",
          "Caja de Petri": "Recipiente redondo, plano y con tapa donde se cultiva.",
        },
      },
      {
        titulo: "Una colonia es una familia",
        texto:
          "De una bacteria salen millones en una noche. Juntas forman un punto que ves a simple vista: una colonia. Como vienen de la misma célula, o de un grupito, son iguales. Una colonia bien separada permite obtener un cultivo puro, y sin él no se puede identificar nada.",
        figura: "petri",
        resuelto: true,
        terminos: {
          Colonia: "Grupo visible de bacterias que creció a partir de una célula o de unas pocas.",
          "Cultivo puro": "Cultivo en el que hay una sola clase de microbio.",
        },
      },
      {
        titulo: "Medios que hacen preguntas",
        texto:
          "Un medio enriquecido, como el agar sangre, alimenta a las exigentes. Uno selectivo lleva algo que frena a unas y deja crecer a otras. Uno diferencial cambia de color según lo que hace la bacteria. Algunos son las dos cosas a la vez, como el agar EMB.",
        figura: "medios",
        terminos: {
          "Medio selectivo": "El que deja crecer a unos microbios y frena a otros.",
          "Medio diferencial": "El que hace que dos microbios se vean distintos al crecer.",
        },
      },
    ],
    actividad: {
      tipo: "ordenar",
      consigna:
        "Tienes una mezcla y quieres colonias separadas. Ordena la siembra por agotamiento.",
      piezas: [
        "Pasar el ansa por la llama y dejarla enfriar",
        "Tomar un poco de muestra",
        "Hacer estrías en una zona del agar",
        "Flamear el ansa y arrastrar desde esa zona a otra",
        "Repetir hasta la última zona",
        "Incubar de 24 a 48 horas",
      ],
      cierre:
        "En cada zona llegan menos bacterias. En la última caen tan separadas que cada una forma su propia colonia.",
    },
    concepto: {
      id: "colonia",
      tema: "cultivo",
      figura: "petri",
      titulo: "Colonia",
      pista: "Punto visible que nació de una sola célula o de unas pocas",
      frente: "¿Por qué se busca una colonia separada antes de identificar?",
      reverso:
        "Porque sus bacterias son iguales y dan un cultivo puro. Si mezclas dos clases, las pruebas se contradicen.",
      pregunta: "Un medio deja crecer unas bacterias y frena a otras. ¿Cómo se llama?",
      opciones: [
        ["Selectivo", "Selecciona: lleva algo que impide crecer a parte de los microbios."],
        [
          "Enriquecido",
          "Lleva nutrientes extra para las bacterias exigentes, sin frenar a las demás.",
        ],
        ["Diferencial", "Hace que se vean distintas, pero no impide que crezcan."],
      ],
    },
    fuentes: ["reynoso-medios", "reynoso-siembra", "bonnet-2020"],
  },
  {
    id: "identificar",
    titulo: "Ponerle nombre",
    meta: "Elegir la prueba que responde cada duda.",
    minutos: 4,
    ideas: [
      {
        titulo: "Interrogar a la bacteria",
        texto:
          "Con un cultivo puro empiezan las preguntas. ¿Tiene catalasa? Se le pone agua oxigenada: si hay burbujas, sí. ¿Tiene oxidasa? Un reactivo se vuelve azul en segundos. ¿Qué azúcares usa? Cada respuesta deja menos sospechosos, como en un juego de adivinar quién es.",
        figura: "catalasa",
        terminos: {
          Enzima: "Proteína que acelera una reacción química.",
          Catalasa: "Enzima que parte el agua oxigenada y libera burbujas de oxígeno.",
        },
      },
      {
        titulo: "Una huella en minutos",
        texto:
          "El MALDI-TOF dispara un láser a la colonia y mide las proteínas que salen. El resultado es un dibujo de picos, distinto en cada especie, que se compara con una base de datos. Tarda minutos, mientras que las pruebas clásicas necesitan uno o varios días.",
        figura: "maldi",
        terminos: {
          "MALDI-TOF": "Equipo que identifica un microbio por el patrón de sus proteínas.",
        },
      },
      {
        titulo: "Buscar su ADN",
        texto:
          "La PCR fabrica millones de copias de un trozo de ADN. Si ese trozo es propio de un microbio y aparecen copias, el microbio estaba ahí. No hace falta cultivarlo. Es útil con los que crecen despacio y con los virus. Eso sí: no distingue si estaba vivo.",
        figura: "pcr",
        terminos: {
          PCR: "Técnica que copia millones de veces un trozo de ADN para poder detectarlo.",
          Cebador: "Trozo corto de ADN que marca dónde empieza la copia.",
        },
      },
    ],
    actividad: {
      tipo: "emparejar",
      consigna: "Cuatro dudas llegan a tu mesa. Une cada una con lo que la resuelve.",
      encabezados: ["Tu duda", "Qué usas"],
      parejas: [
        { a: "¿Es grampositiva o gramnegativa?", b: "Tinción de Gram" },
        { a: "¿Tiene catalasa?", b: "Agua oxigenada: mira si burbujea" },
        { a: "¿Qué especie es esta colonia?", b: "MALDI-TOF: compara sus proteínas" },
        { a: "¿Hay ADN de un virus en la muestra?", b: "PCR: copia un trozo de su ADN" },
      ],
      cierre:
        "Ninguna prueba lo dice todo. Se combinan: el Gram orienta, el cultivo separa, y las demás confirman.",
    },
    concepto: {
      id: "prueba-catalasa",
      tema: "cultivo",
      figura: "catalasa",
      titulo: "Prueba de catalasa",
      pista: "Agua oxigenada sobre la colonia: burbujas, positiva",
      frente: "Pones agua oxigenada sobre una colonia y burbujea. ¿Qué significa?",
      reverso:
        "Que tiene catalasa, una enzima que parte el agua oxigenada en agua y oxígeno. Las burbujas son ese oxígeno.",
      pregunta: "¿Qué detecta la PCR?",
      opciones: [
        [
          "Un trozo de ADN propio del microbio",
          "Lo copia millones de veces hasta que hay suficiente para verlo.",
        ],
        ["Las proteínas de la colonia", "Eso lo mide el MALDI-TOF."],
        ["Si la bacteria está viva", "El ADN puede quedar aunque el microbio haya muerto."],
      ],
    },
    fuentes: ["reynoso-bioquimicas", "singhal-2015", "franco-2019", "nhgri-pcr"],
  },
  {
    id: "antibiograma",
    titulo: "Elegir el antibiótico",
    meta: "Leer el halo de un antibiograma.",
    minutos: 5,
    ideas: [
      {
        titulo: "Preguntarle a la propia bacteria",
        texto:
          "Dos bacterias de la misma especie pueden responder distinto. Por eso se prueba. Se extiende la bacteria por toda la caja y se ponen encima unos discos de papel, cada uno con un antibiótico. Es el antibiograma por difusión en disco.",
        figura: "discos",
        terminos: {
          Antibiograma: "Prueba que muestra qué antibióticos funcionan contra una bacteria.",
        },
      },
      {
        titulo: "El halo habla",
        texto:
          "El antibiótico sale del disco y se reparte por el agar. Donde hay suficiente, la bacteria no crece y queda un círculo limpio: el halo. Se mide su diámetro en milímetros. Si la bacteria llega hasta el borde del disco, ese antibiótico no la frena.",
        figura: "discos",
        resuelto: true,
        terminos: {
          "Halo de inhibición": "Círculo sin crecimiento que rodea a un disco de antibiótico.",
        },
      },
      {
        titulo: "Medir no basta: hay que comparar",
        texto:
          "Un halo grande no siempre es mejor que otro pequeño, porque cada antibiótico se reparte distinto. Cada uno tiene su propia tabla, publicada por comités de expertos. Con ella el halo se traduce: sensible, si sirve; resistente, si no; intermedio, si depende de la dosis o del lugar.",
        figura: "tabla-halo",
        terminos: {
          Sensible: "El antibiótico frena a la bacteria.",
          Resistente: "La bacteria crece aunque esté el antibiótico.",
          "Punto de corte": "Valor que separa sensible de resistente para un antibiótico concreto.",
        },
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "halo",
      consigna:
        "Mide cada halo con la regla y compáralo con su tabla. Los cortes son inventados para practicar.",
      cierre:
        "El halo más grande no era el mejor en todos los casos: lo decide la tabla de cada antibiótico. En el laboratorio se usa la tabla oficial del año.",
    },
    concepto: {
      id: "halo-inhibicion",
      tema: "cultivo",
      figura: "discos",
      titulo: "Halo de inhibición",
      pista: "Círculo sin bacterias alrededor de un disco",
      frente: "Un halo mide 20 mm. ¿Puedes decir ya que es sensible?",
      reverso:
        "No sin la tabla de ese antibiótico. Cada uno tiene su punto de corte: 20 mm puede ser sensible en uno y resistente en otro.",
      pregunta: "La bacteria crece hasta el borde del disco. ¿Qué significa?",
      opciones: [
        ["Que ese antibiótico no la frena", "No hay halo: la bacteria es resistente."],
        ["Que es muy sensible", "Si lo fuera, habría un círculo limpio alrededor."],
        ["Que falta incubar más tiempo", "Ya creció. El halo se ve justamente donde no crece."],
      ],
    },
    fuentes: ["medline-antibiograma", "khan-2019", "reynoso-antimicrobianos"],
  },
];
