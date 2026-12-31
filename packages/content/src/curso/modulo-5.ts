import type { DatosLeccion } from "./armar.ts";

/** Infección y defensas. */
export const MODULO_5: DatosLeccion[] = [
  {
    id: "como-se-transmite",
    titulo: "Cómo viaja una infección",
    meta: "Encontrar el eslabón que conviene romper.",
    minutos: 4,
    ideas: [
      {
        titulo: "Estar no es enfermar",
        texto:
          "Un microbio puede vivir en tu piel sin hacerte nada: te coloniza. Si entra donde no debe y se multiplica, hay infección. Si esa infección daña tu cuerpo y lo notas, hay enfermedad. Son tres cosas distintas, y un resultado positivo no dice por sí solo cuál es.",
        figura: "colonizar",
        terminos: {
          Colonización: "Presencia de un microbio que vive en el cuerpo sin dañarlo.",
          Infección: "Entrada y multiplicación de un microbio en el cuerpo.",
        },
      },
      {
        titulo: "Una cadena de cinco eslabones",
        texto:
          "Todo empieza en un reservorio: el lugar donde el microbio vive y se multiplica. De ahí sale por alguna vía, como la tos. Viaja por contacto, por gotas, en agua o en un insecto. Encuentra una puerta de entrada y llega a alguien susceptible.",
        figura: "cadena",
        terminos: {
          Reservorio:
            "Lugar donde un microbio vive y se multiplica: personas, animales o el ambiente.",
          Susceptible: "Persona que puede infectarse porque no tiene defensas contra ese microbio.",
        },
      },
      {
        titulo: "Basta con romper uno",
        texto:
          "Lavarse las manos corta el viaje. Un mosquitero corta el vector. Una vacuna protege a la persona. Aislar a quien está enfermo cierra la puerta de salida. No hace falta atacar todos los eslabones: con uno que se rompa, la cadena se detiene.",
        figura: "cadena",
        resuelto: true,
      },
    ],
    actividad: {
      tipo: "ordenar",
      consigna: "Una persona con gripe tose en un bus. Ordena los eslabones de la cadena.",
      piezas: [
        "Reservorio: la persona con gripe",
        "Puerta de salida: la tos",
        "Transmisión: gotas en el aire",
        "Puerta de entrada: la nariz de otra persona",
        "Huésped susceptible: alguien sin defensas",
      ],
      cierre:
        "Una mascarilla actúa en la salida y en la entrada. La vacuna, en el último eslabón. Pensar en la cadena ayuda a elegir la medida correcta.",
    },
    concepto: {
      id: "cadena-transmision",
      tema: "inmunidad",
      figura: "cadena",
      titulo: "Cadena de transmisión",
      pista: "Del reservorio a una persona susceptible, eslabón a eslabón",
      frente: "¿Cuáles son los eslabones de la cadena de transmisión?",
      reverso:
        "Reservorio, puerta de salida, forma de transmisión, puerta de entrada y huésped susceptible. Romper uno la detiene.",
      orden: [
        "Reservorio",
        "Puerta de salida",
        "Transmisión",
        "Puerta de entrada",
        "Huésped susceptible",
      ],
      pregunta: "¿Qué eslabón de la cadena rompe el lavado de manos?",
      opciones: [
        [
          "La transmisión",
          "Las manos llevan el microbio de un sitio a otro. Lavarlas corta ese viaje.",
        ],
        ["El huésped susceptible", "Ese eslabón lo cambia una vacuna, que prepara las defensas."],
        [
          "El reservorio",
          "El reservorio es donde el microbio vive y se multiplica, como una persona enferma.",
        ],
      ],
    },
    fuentes: ["cdc-cadena", "balloux-2017", "medline-inmune"],
  },
  {
    id: "tus-defensas",
    titulo: "Tus defensas",
    meta: "Diferenciar la defensa innata de la adaptativa.",
    minutos: 4,
    ideas: [
      {
        titulo: "Primero, los muros",
        texto:
          "La mejor defensa es que el microbio no entre. La piel es una barrera casi perfecta. El moco atrapa lo que inhalas, el ácido del estómago mata mucho de lo que tragas y tu microbiota ocupa el sitio. Una herida o una sonda abren un hueco en el muro.",
        figura: "barrera",
      },
      {
        titulo: "Luego, la guardia de turno",
        texto:
          "Si algo entra, la inmunidad innata responde en minutos u horas. Naciste con ella. Unos glóbulos blancos llamados fagocitos se tragan al intruso, y la zona se inflama: se pone roja, caliente e hinchada. Es rápida, pero no aprende: la próxima vez hará lo mismo.",
        figura: "barrera",
        resuelto: true,
        terminos: {
          "Inmunidad innata": "Defensa con la que se nace. Es rápida y no guarda memoria.",
          Fagocito: "Glóbulo blanco que se traga microbios y los destruye.",
        },
      },
      {
        titulo: "Al final, los especialistas",
        texto:
          "La inmunidad adaptativa tarda días la primera vez, pero apunta a un enemigo concreto. Reconoce una parte de él, el antígeno, y fabrica anticuerpos que se le pegan. Después guarda memoria. Si vuelve, la respuesta será más rápida y fuerte, y quizá ni te enteres.",
        figura: "anticuerpos",
        terminos: {
          Antígeno: "Parte de un microbio o sustancia que las defensas reconocen.",
          Anticuerpo: "Proteína con forma de Y que se une a un antígeno concreto.",
          "Inmunidad adaptativa": "Defensa que se aprende. Es específica y guarda memoria.",
        },
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "¿Quién actúa aquí? Reparte cada defensa.",
      grupos: ["Innata", "Adaptativa"],
      piezas: [
        { texto: "La piel sin heridas", grupo: 0, porque: "Es una barrera con la que naces." },
        {
          texto: "Anticuerpos contra el sarampión",
          grupo: 1,
          porque: "Son específicos: solo reconocen ese virus.",
        },
        {
          texto: "Un fagocito que se traga una bacteria",
          grupo: 0,
          porque: "Se traga cualquier intruso, sin haberlo visto antes.",
        },
        {
          texto: "Recordar un virus de hace diez años",
          grupo: 1,
          porque: "Solo la adaptativa guarda memoria.",
        },
        {
          texto: "El moco de la nariz",
          grupo: 0,
          porque: "Atrapa todo lo que llega. Es una barrera.",
        },
        {
          texto: "Responde en minutos",
          grupo: 0,
          porque: "La adaptativa tarda días la primera vez.",
        },
      ],
      cierre:
        "El laboratorio aprovecha las dos. Muchos glóbulos blancos en la sangre sugieren que la defensa está activa, y un anticuerpo dice contra qué.",
    },
    concepto: {
      id: "memoria-inmune",
      tema: "inmunidad",
      figura: "anticuerpos",
      titulo: "Memoria inmunitaria",
      pista: "La segunda vez responde más rápido y más fuerte",
      frente: "¿Por qué muchas enfermedades se pasan una sola vez?",
      reverso:
        "Porque la inmunidad adaptativa guarda memoria. Si el mismo microbio vuelve, los anticuerpos llegan antes de que enfermes.",
      pregunta: "¿Qué defensa tarda días la primera vez, pero recuerda al enemigo?",
      opciones: [
        [
          "La inmunidad adaptativa",
          "Aprende a reconocer un antígeno concreto y guarda memoria de él.",
        ],
        ["La inmunidad innata", "Es la que responde en minutos u horas, y no guarda memoria."],
        ["La piel", "Es una barrera: está siempre ahí, no aprende ni recuerda."],
      ],
    },
    fuentes: ["marshall-2018", "medline-inmune", "pollard-2021"],
  },
  {
    id: "vacunas-y-antibioticos",
    titulo: "Vacunas y antibióticos",
    meta: "Saber qué hace cada uno y cuándo no sirve.",
    minutos: 4,
    ideas: [
      {
        titulo: "Una vacuna es un ensayo",
        texto:
          "La vacuna le muestra a tu cuerpo una parte del microbio, o uno que no puede enfermarte. Tus defensas practican, fabrican anticuerpos y guardan memoria. Cuando llega el de verdad, ya saben qué hacer. Previene: no sirve para curar una infección que ya empezó.",
        figura: "vacuna",
        terminos: { Vacuna: "Producto que entrena a las defensas sin causar la enfermedad." },
      },
      {
        titulo: "Un antibiótico es un ataque",
        texto:
          "Los antibióticos matan bacterias o frenan su crecimiento. Atacan partes que ellas tienen y tú no, como la pared. Cada uno sirve solo contra ciertas bacterias. Y ninguno sirve contra los virus: ni contra el resfriado, ni contra la gripe.",
        figura: "antibiotico",
        terminos: { Antibiótico: "Medicamento que mata bacterias o frena su crecimiento." },
      },
      {
        titulo: "Cuando dejan de funcionar",
        texto:
          "Si se usan mal o de más, sobreviven las bacterias que resisten y se multiplican. En 2023, cerca de una de cada seis infecciones bacterianas confirmadas en laboratorio era resistente. En 2021 la resistencia estuvo asociada a más de 4,7 millones de muertes.",
        figura: "antibiotico",
        resuelto: true,
        terminos: {
          Resistencia:
            "Capacidad de una bacteria de sobrevivir a un antibiótico que antes la mataba.",
        },
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "¿Aquí puede servir un antibiótico?",
      grupos: ["Puede servir", "No sirve"],
      piezas: [
        {
          texto: "Un resfriado común",
          grupo: 1,
          porque: "Lo causan virus. Un antibiótico no lo acorta.",
        },
        {
          texto: "Una infección urinaria por *Escherichia coli*",
          grupo: 0,
          porque: "Es una bacteria. El antibiograma dirá cuál antibiótico usar.",
        },
        { texto: "La gripe", grupo: 1, porque: "Es un virus. Existen antivirales y una vacuna." },
        {
          texto: "Una neumonía causada por una bacteria",
          grupo: 0,
          porque: "Si la causa es bacteriana, el antibiótico puede curarla.",
        },
        {
          texto: "Evitar el sarampión el año que viene",
          grupo: 1,
          porque: "Eso lo hace una vacuna, no un antibiótico.",
        },
        {
          texto: "La tuberculosis",
          grupo: 0,
          porque: "La causa una bacteria, y se trata con antibióticos durante meses.",
        },
      ],
      cierre:
        "Antes de tratar conviene saber quién es el culpable. Un buen resultado de laboratorio evita antibióticos inútiles, y eso frena la resistencia.",
    },
    concepto: {
      id: "resistencia-antibiotico",
      tema: "inmunidad",
      figura: "antibiotico",
      titulo: "Resistencia",
      pista: "Sobrevivir a un antibiótico que antes mataba",
      frente: "Tomas antibiótico para un resfriado. ¿Qué consigues?",
      reverso:
        "Nada contra el resfriado, que es un virus. Y das ventaja a las bacterias resistentes que ya vivían en ti.",
      pregunta: "¿Quién se vuelve resistente a un antibiótico?",
      opciones: [
        ["La bacteria", "Sobreviven las que tienen un gen que las protege, y se multiplican."],
        [
          "La persona que lo toma",
          "Tu cuerpo no se acostumbra. Lo que cambia es la población de bacterias.",
        ],
        ["El virus de la gripe", "Los antibióticos nunca actuaron contra ese virus."],
      ],
    },
    fuentes: ["pollard-2021", "medline-antibiograma", "oms-ram", "munita-2016"],
  },
];
