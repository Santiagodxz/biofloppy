import type { DatosLeccion } from "./armar.ts";

/** Cómo viven y crecen. */
export const MODULO_3: DatosLeccion[] = [
  {
    id: "alimento-y-oxigeno",
    titulo: "Alimento y oxígeno",
    meta: "Predecir dónde crecerá una bacteria según el oxígeno.",
    minutos: 4,
    ideas: [
      {
        titulo: "Qué necesita para vivir",
        texto:
          "Una bacteria no tiene boca. Deja pasar el alimento a través de su envoltura, disuelto en agua. Necesita agua, una fuente de carbono, nitrógeno, fósforo, azufre y algunos minerales. Unas se conforman con poco. Otras, las exigentes, piden vitaminas o sangre.",
        figura: "nutrientes",
        terminos: { "Bacteria exigente": "La que necesita nutrientes especiales para crecer." },
      },
      {
        titulo: "El oxígeno: salvavidas o veneno",
        texto:
          "Tú necesitas oxígeno. Muchas bacterias también: son aerobias estrictas. Pero el oxígeno produce sustancias muy reactivas que dañan la célula. Las anaerobias estrictas no tienen con qué defenderse de ellas, así que solo crecen donde no hay oxígeno.",
        figura: "tubos-oxigeno",
        terminos: {
          Aerobia: "Bacteria que usa oxígeno para vivir.",
          Anaerobia: "Bacteria que vive sin oxígeno. Para las estrictas, el oxígeno es dañino.",
        },
      },
      {
        titulo: "Las que se adaptan",
        texto:
          "*Escherichia coli* prefiere el oxígeno, pero si falta cambia de método y sigue creciendo. Es facultativa. Otras, las microaerófilas, quieren solo un poco: menos del que hay en el aire. En un tubo sin agitar, cada una crece a una altura distinta.",
        figura: "tubos-oxigeno",
        resuelto: true,
        terminos: {
          Facultativa: "Bacteria que crece con oxígeno o sin él, aunque mejor con él.",
          Microaerófila: "Bacteria que necesita oxígeno, pero menos del que hay en el aire.",
        },
      },
    ],
    actividad: {
      tipo: "emparejar",
      consigna:
        "Un tubo de caldo tiene oxígeno arriba y casi nada en el fondo. ¿Dónde crece cada una?",
      encabezados: ["Bacteria", "Dónde crece"],
      parejas: [
        { a: "Aerobia estricta", b: "Solo arriba, junto al aire" },
        { a: "Anaerobia estricta", b: "Solo en el fondo" },
        { a: "Facultativa", b: "En todo el tubo, y más arriba" },
        { a: "Microaerófila", b: "En una franja, un poco por debajo de la superficie" },
      ],
      cierre:
        "Por eso importa cómo se guarda una muestra. Si buscas una anaerobia y la dejas al aire, puede morir antes de llegar al laboratorio.",
    },
    concepto: {
      id: "facultativa",
      tema: "crecimiento",
      figura: "tubos-oxigeno",
      titulo: "Facultativa",
      pista: "Crece con oxígeno o sin él, aunque mejor con él",
      frente: "*Escherichia coli* se queda sin oxígeno. ¿Qué hace?",
      reverso:
        "Sigue creciendo, pero más despacio. Es facultativa: usa el oxígeno si lo hay y, si no, cambia de método.",
      pregunta: "Una bacteria solo crece en el fondo del tubo, lejos del aire. ¿Cómo es?",
      opciones: [
        ["Anaerobia estricta", "El oxígeno la daña, así que solo crece donde no llega."],
        ["Aerobia estricta", "Esa crecería solo arriba, junto al aire."],
        ["Facultativa", "Esa crecería en todo el tubo, y más cerca de la superficie."],
      ],
    },
    fuentes: ["reynoso-ambiente", "reynoso-medios"],
  },
  {
    id: "crecer-es-dividirse",
    titulo: "Crecer es dividirse",
    meta: "Calcular cuántas bacterias habrá después de un tiempo.",
    minutos: 5,
    ideas: [
      {
        titulo: "De una salen dos",
        texto:
          "Una bacteria copia su ADN, se alarga y se parte por la mitad. Quedan dos iguales. A esto se le llama fisión binaria. Cuando en microbiología se habla de crecimiento, casi siempre se habla del número de células, no de su tamaño.",
        figura: "division",
        terminos: {
          "Fisión binaria": "Forma en que una bacteria se divide en dos células iguales.",
        },
      },
      {
        titulo: "Duplicarse cada 20 minutos",
        texto:
          "En el laboratorio, con comida y oxígeno de sobra, *Escherichia coli* puede duplicarse cada 20 minutos. Una pasa a 2, luego a 4, a 8, a 16. En siete horas serían más de dos millones. En la naturaleza va mucho más lenta: se estima que tarda unas 15 horas.",
        figura: "division",
        resuelto: true,
        terminos: {
          "Tiempo de generación": "Lo que tarda una población de bacterias en duplicarse.",
        },
      },
      {
        titulo: "Nada crece para siempre",
        texto:
          "Al llegar a un sitio nuevo, primero se adaptan y casi no aumentan. Después se duplican a toda velocidad. Más tarde la comida se agota, se acumulan desechos y el número deja de subir. Al final mueren más de las que nacen.",
        figura: "curva",
        terminos: {
          "Fase de latencia": "Tiempo en que las bacterias se adaptan y aún no aumentan.",
          "Fase exponencial": "Tiempo en que la población se duplica a ritmo constante.",
        },
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "crecimiento",
      consigna:
        "Tienes una sola bacteria que se duplica cada 20 minutos. Haz pasar el tiempo hasta superar las mil.",
      cierre:
        "Diez divisiones bastan: 1024 en 3 horas y 20 minutos. Por eso una muestra olvidada al calor puede acabar con muchas más bacterias de las que tenía la persona.",
    },
    concepto: {
      id: "tiempo-generacion",
      tema: "crecimiento",
      figura: "division",
      titulo: "Tiempo de generación",
      pista: "Lo que tarda una población en duplicarse",
      frente: "Una bacteria se duplica cada 20 minutos. ¿Cuántas hay en una hora?",
      reverso:
        "Ocho. En una hora caben tres divisiones: 2, 4 y 8. El tiempo de generación es lo que tarda en duplicarse.",
      pregunta: "Hay 100 bacterias que se duplican cada 30 minutos. ¿Cuántas habrá en una hora?",
      opciones: [
        ["400", "En una hora caben dos divisiones: de 100 a 200 y de 200 a 400."],
        ["200", "Eso es lo que hay a los 30 minutos, tras una sola división."],
        ["130", "El crecimiento no suma una bacteria por minuto: cada división duplica."],
      ],
    },
    fuentes: ["gibson-2018", "bate-2023", "reynoso-medios"],
  },
  {
    id: "temperatura-ph-y-sal",
    titulo: "Temperatura, pH y sal",
    meta: "Elegir las condiciones para cultivar una bacteria.",
    minutos: 5,
    ideas: [
      {
        titulo: "Cada una tiene su temperatura",
        texto:
          "Con frío las bacterias se frenan, pero no mueren. Con calor aceleran, hasta que sus proteínas se deforman y se dañan. Entre los dos extremos está su óptimo. Las que enferman a las personas suelen preferir entre 25 y 40 °C: son mesófilas.",
        figura: "termometro",
        terminos: {
          Mesófila: "Microbio que crece mejor entre 25 y 40 °C.",
          Psicrófila: "Microbio que crece mejor con frío, cerca de 15 °C.",
          Termófila: "Microbio que crece mejor con calor, entre 50 y 60 °C.",
        },
      },
      {
        titulo: "Ácido, neutro o alcalino",
        texto:
          "El pH mide qué tan ácido es un medio: menos de 7 es ácido y más de 7, alcalino. La mayoría de las bacterias crece entre pH 5 y 9. El estómago, muy ácido, es una barrera para casi todas. *Helicobacter pylori* logra pasar, y pronto vas a jugar con ella.",
        figura: "ph",
        terminos: {
          pH: "Escala que mide la acidez. 7 es neutro; menos es ácido y más es alcalino.",
        },
      },
      {
        titulo: "La sal roba el agua",
        texto:
          "Sin agua disponible no hay vida activa. La sal y el azúcar la atrapan, y por eso conservan la carne salada y la mermelada. Unas pocas la toleran bien, como *Staphylococcus*. En el laboratorio se aprovecha: se le pone mucha sal al alimento para que crezca él y se frenen las demás.",
        figura: "sal",
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "ambiente",
      consigna:
        "Tienes tres cultivos y una sola incubadora. Busca la temperatura en la que mejor crece cada uno.",
      cierre:
        "Las bacterias que viven en el cuerpo humano se suelen incubar a 37 °C. La nevera las frena y el calor alto las mata. Las tres cosas se usan en el laboratorio.",
    },
    concepto: {
      id: "mesofila",
      tema: "crecimiento",
      figura: "termometro",
      titulo: "Mesófila",
      pista: "Crece mejor entre 25 y 40 °C",
      frente: "¿Por qué se incuba a 37 °C una bacteria que enferma a personas?",
      reverso:
        "Porque es mesófila: crece mejor entre 25 y 40 °C, y 37 °C es la temperatura del cuerpo humano.",
      pregunta: "Guardas en la nevera, a 4 °C, un cultivo de una bacteria mesófila. ¿Qué pasa?",
      opciones: [
        [
          "Deja de crecer, pero sigue viva",
          "Por debajo de su mínimo se detiene y conserva la vida. Por eso se refrigeran las muestras.",
        ],
        ["Muere en minutos", "El frío frena. Lo que mata es superar su temperatura máxima."],
        ["Crece más rápido", "Con frío sus reacciones van más lentas, no más rápidas."],
      ],
    },
    fuentes: ["reynoso-ambiente", "reynoso-medios"],
  },
  {
    id: "genes-y-resistencia",
    titulo: "Genes que cambian y se comparten",
    meta: "Entender cómo aparece la resistencia a los antibióticos.",
    minutos: 5,
    ideas: [
      {
        titulo: "Un gen es una instrucción",
        texto:
          "El ADN es un texto largo escrito con cuatro letras. Un gen es un párrafo que dice cómo fabricar algo, por ejemplo una proteína. Al dividirse, la bacteria copia el texto entero y le da un ejemplar a cada hija.",
        figura: "adn",
        terminos: { Gen: "Trozo de ADN con las instrucciones para fabricar algo." },
      },
      {
        titulo: "A veces se copia mal",
        texto:
          "Un cambio en el texto es una mutación. La mayoría no hace nada o estorba. Pero entre millones de copias, una puede dar ventaja: por ejemplo, que un antibiótico ya no encaje en su blanco. Si llega ese antibiótico, mueren las demás y ella se queda con todo el sitio.",
        figura: "adn",
        resuelto: true,
        terminos: { Mutación: "Cambio en la secuencia del ADN." },
      },
      {
        titulo: "Y también se prestan genes",
        texto:
          "Una bacteria puede pasar un plásmido a otra por contacto directo: es la conjugación. También puede recoger ADN suelto, que es la transformación, o recibirlo de un virus que infecta bacterias, la transducción. Así viaja la resistencia, incluso entre especies distintas.",
        figura: "conjugacion",
        terminos: {
          Conjugación: "Paso de ADN de una bacteria a otra por contacto.",
          Transformación: "Entrada de ADN suelto del ambiente en una bacteria.",
          Transducción: "Paso de ADN de una bacteria a otra por medio de un virus.",
        },
      },
    ],
    actividad: {
      tipo: "emparejar",
      consigna: "Cuatro bacterias se volvieron resistentes. ¿Cómo le pasó a cada una?",
      encabezados: ["Nombre", "Qué ocurrió"],
      parejas: [
        { a: "Mutación", b: "Copió mal una letra de su propio ADN" },
        { a: "Conjugación", b: "Otra bacteria le pasó un plásmido por contacto" },
        { a: "Transformación", b: "Recogió ADN suelto que había en el medio" },
        { a: "Transducción", b: "Un virus de bacterias le trajo el gen" },
      ],
      cierre:
        "El antibiótico no crea la resistencia: elige a las que ya la tenían. Por eso usarlo sin necesidad la favorece.",
    },
    concepto: {
      id: "plasmido",
      tema: "crecimiento",
      figura: "conjugacion",
      titulo: "Plásmido",
      pista: "Anillo de ADN que pasa de una bacteria a otra",
      frente: "¿Cómo puede una bacteria volverse resistente de un día para otro?",
      reverso:
        "Recibiendo de otra un plásmido con el gen de resistencia. Es un anillo de ADN que se copia aparte y se transmite por contacto.",
      pregunta:
        "Dos especies distintas comparten el mismo gen de resistencia. ¿Cómo es más probable que haya pasado?",
      opciones: [
        [
          "Una le pasó un plásmido a la otra",
          "Los plásmidos pueden pasar entre bacterias, incluso de especies distintas.",
        ],
        [
          "El antibiótico creó el gen en las dos",
          "El antibiótico no crea genes: deja vivas a las que ya lo tenían.",
        ],
        [
          "Lo heredaron de la persona infectada",
          "Las bacterias no reciben genes de resistencia de las células humanas.",
        ],
      ],
    },
    fuentes: ["nhgri-plasmido", "nhgri-mutacion", "winters-2016", "munita-2016"],
  },
];
