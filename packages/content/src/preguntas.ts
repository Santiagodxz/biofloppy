import { PREGUNTAS_CURSO } from "./curso/index.ts";
import type { Pregunta, Tema } from "./esquemas.ts";

type Opcion = [texto: string, porque: string];

/** La primera opción es la correcta. La interfaz las baraja al mostrarlas. */
function pregunta(
  id: string,
  tema: Tema,
  nivel: Pregunta["nivel"],
  canal: Pregunta["canal"],
  enunciado: string,
  opciones: [Opcion, ...Opcion[]],
  fuentes: string[],
): Pregunta {
  return {
    id,
    tema,
    nivel,
    canal,
    enunciado,
    opciones: opciones.map(([texto, porque], i) => ({ texto, porque, correcta: i === 0 })),
    fuentes,
    revision: { estado: "borrador" },
  };
}

export const PREGUNTAS: readonly Pregunta[] = [
  ...PREGUNTAS_CURSO,
  pregunta(
    "ureasa-funcion",
    "patogenicidad",
    "fundamentos",
    "juego",
    "¿Cómo protege la ureasa a *H. pylori* del ácido?",
    [
      [
        "Produce amoníaco a partir de urea y sube el pH a su alrededor",
        "El amoníaco neutraliza el ácido cercano. Es la nube que encendías durante el recorrido.",
      ],
      [
        "Bloquea las células que secretan ácido",
        "La ureasa actúa sobre la urea, no sobre las células del estómago.",
      ],
      [
        "Endurece el moco para que el ácido no entre",
        "Ocurre lo contrario: al subir el pH, el moco se vuelve más fluido.",
      ],
      [
        "Convierte el ácido clorhídrico en agua y sal",
        "La enzima no toca el ácido. Hidroliza urea, y el amoníaco que resulta es el que lo neutraliza.",
      ],
    ],
    ["celli-2009"],
  ),
  pregunta(
    "moco-paso",
    "motilidad",
    "fundamentos",
    "juego",
    "El moco gástrico ácido es un gel. ¿Cómo lo atraviesa *H. pylori*?",
    [
      [
        "Sube el pH y el gel se vuelve fluido",
        "La mucina pasa de gel a solución cuando el pH deja de ser ácido, y entonces los flagelos sí sirven.",
      ],
      [
        "Lo perfora girando como un sacacorchos",
        "Fue la hipótesis durante años por su forma helicoidal. Los experimentos mostraron que en moco ácido queda atrapada aunque gire.",
      ],
      [
        "Espera a que el ácido lo disuelva",
        "El ácido mantiene el gel. Con más ácido, el moco atrapa más.",
      ],
      ["Lo rodea por zonas sin moco", "El moco cubre el epitelio como una capa. Hay que cruzarlo."],
    ],
    ["celli-2009", "celli-2007"],
  ),
  pregunta(
    "moco-ph-transicion",
    "motilidad",
    "clinico",
    "lectura",
    "¿Cerca de qué pH cambia la mucina gástrica entre gel y solución?",
    [
      [
        "pH 4",
        "Las mediciones de reología sitúan la transición cerca de pH 4: por debajo, gel; hacia la neutralidad, solución viscoelástica.",
      ],
      ["pH 1", "A pH 1 ya es claramente un gel. La transición ocurre más arriba."],
      ["pH 7", "A pH neutro ya se comporta como solución. La transición ocurre antes."],
      ["No depende del pH", "Sí depende: es justo la propiedad que aprovecha la bacteria."],
    ],
    ["celli-2007"],
  ),
  pregunta(
    "urei-cierre",
    "patogenicidad",
    "clinico",
    "juego",
    "Junto al epitelio el pH es casi neutro y tu ureasa dejó de responder. ¿Por qué?",
    [
      [
        "UreI se abre con ácido: en medio neutro entra poca urea",
        "UreI es un canal de urea regulado por protones. Sin acidez no se abre y la ureasa del citoplasma se queda sin sustrato.",
      ],
      [
        "La enzima se destruye a pH neutro",
        "La enzima sigue ahí. Lo que cambia es la entrada de urea.",
      ],
      [
        "En el epitelio no hay urea",
        "La urea está disponible. Lo que falta es la señal ácida que abre el canal.",
      ],
      [
        "El epitelio produce un inhibidor de la ureasa",
        "No es lo que describe la fuente: la regulación depende del pH, a través de UreI.",
      ],
    ],
    ["weeks-2000"],
  ),
  pregunta(
    "baba-lewis",
    "patogenicidad",
    "fundamentos",
    "juego",
    "¿Qué reconoce la adhesina BabA para anclarse al epitelio gástrico?",
    [
      [
        "El antígeno Lewis b",
        "Es un antígeno fucosilado de grupo sanguíneo presente en el epitelio. BabA se identificó por su unión a él.",
      ],
      ["El peptidoglicano", "Es parte de la pared de las bacterias, no del epitelio."],
      ["La urea", "La urea es el sustrato de la ureasa, no un receptor."],
      [
        "Cualquier azúcar de la superficie",
        "La unión es específica. Por eso algunos receptores del recorrido no te servían.",
      ],
    ],
    ["ilver-1998"],
  ),
  pregunta(
    "orientacion-ph",
    "motilidad",
    "clinico",
    "juego",
    "¿Qué señal usa *H. pylori* para saber hacia dónde está el epitelio?",
    [
      [
        "El gradiente de pH del moco",
        "En animales infectados, eliminar ese gradiente hizo que las bacterias se dispersaran por toda la capa.",
      ],
      ["El gradiente de urea", "Se probó invertirlo y la orientación no cambió."],
      ["La gravedad", "A esta escala no guía a la bacteria, y el estudio identificó otra señal."],
      [
        "El pH de la luz del estómago",
        "Cambiar solo el pH de la luz no alteró la orientación. Importa el gradiente dentro del moco.",
      ],
    ],
    ["schreiber-2004"],
  ),
  pregunta(
    "gradiente-ph-moco",
    "patogenicidad",
    "fundamentos",
    "juego",
    "¿Cómo cambia el pH desde la luz del estómago hasta la superficie del epitelio?",
    [
      [
        "De 1-2 en la luz a 6-7 en la superficie",
        "El bicarbonato que secreta el epitelio queda atrapado en el moco y crea ese gradiente.",
      ],
      [
        "De 6-7 en la luz a 1-2 en la superficie",
        "Está al revés: así el ácido digeriría el propio epitelio.",
      ],
      [
        "Es de 1-2 en todo el recorrido",
        "Si fuera así, el epitelio no sobreviviría. El moco con bicarbonato lo protege.",
      ],
      [
        "Es neutro en todo el recorrido",
        "La luz es muy ácida. Por eso necesitabas la ureasa al empezar.",
      ],
    ],
    ["bhaskar-1992"],
  ),
  pregunta(
    "canales-acido",
    "patogenicidad",
    "clinico",
    "juego",
    "Las glándulas secretan ácido debajo del moco. ¿Cómo llega a la luz sin acidificar toda la capa?",
    [
      [
        "Cruza el moco en canales estrechos",
        "En mucina de cerdo, el ácido inyectado avanza en digitaciones finas. Son los chorros que esquivabas.",
      ],
      [
        "Se difunde por igual en todo el moco",
        "Eso acidificaría la capa entera y se perdería la protección.",
      ],
      ["Sale por la sangre", "El ácido se secreta hacia la luz del estómago, no hacia la sangre."],
      [
        "El moco se abre por completo al comer",
        "La capa no desaparece. El ácido la atraviesa por puntos concretos.",
      ],
    ],
    ["bhaskar-1992"],
  ),
  pregunta(
    "reynolds",
    "motilidad",
    "nivelacion",
    "juego",
    "Una bacteria deja de mover los flagelos. ¿Qué le pasa?",
    [
      [
        "Se detiene casi al instante",
        "A su escala, la fricción con el líquido domina sobre la inercia. No hay impulso que conservar.",
      ],
      [
        "Sigue avanzando un buen tramo, como un barco",
        "Eso pasa a nuestra escala, donde la inercia pesa. A la de una bacteria, no.",
      ],
      [
        "Se hunde enseguida",
        "Es tan pequeña que hundirse no es lo que domina: lo que nota es la viscosidad.",
      ],
      [
        "Acelera porque ya no gasta energía",
        "Sin propulsión no hay avance, y mucho menos aceleración.",
      ],
    ],
    ["elgeti-2015"],
  ),
  pregunta(
    "carrera-giro",
    "motilidad",
    "nivelacion",
    "juego",
    "¿Qué dos fases alterna *Escherichia coli* al nadar?",
    [
      [
        "Carreras rectas y giros que cambian su dirección",
        "Es el patrón de carrera y giro que practicaste en la placa.",
      ],
      ["Saltos y pausas", "No salta. Se propulsa de forma continua con flagelos."],
      ["Rodar y deslizarse", "El deslizamiento existe en otras bacterias, pero no es este patrón."],
      ["Contraerse y estirarse", "Su cuerpo es rígido. Lo que se mueve son los flagelos."],
    ],
    ["wu-zhang-2025"],
  ),
  pregunta(
    "quimiotaxis-memoria",
    "motilidad",
    "fundamentos",
    "juego",
    "Una bacteria no puede ver la fuente de alimento. ¿Cómo logra acercarse?",
    [
      [
        "Compara la señal de ahora con la de hace un momento y ajusta cuándo girar",
        "Es una comparación en el tiempo. Si la señal mejora, alarga la carrera. Si empeora, gira antes.",
      ],
      [
        "Calcula la dirección exacta y va en línea recta",
        "Los giros son en buena parte al azar. Lo que ajusta es su frecuencia.",
      ],
      [
        "Espera a que el alimento llegue",
        "Puede ocurrir por difusión, pero la quimiotaxis es movimiento activo.",
      ],
      ["Sigue a otras bacterias", "No lo necesita: una célula sola puede hacerlo."],
    ],
    ["tovazzi-2025", "wu-zhang-2025"],
  ),
  pregunta(
    "ureasa-rapida-color",
    "diagnostico",
    "fundamentos",
    "laboratorio",
    "En la ureasa rápida con rojo de fenol, el indicador pasa de amarillo a rosado. ¿Qué lo provoca?",
    [
      [
        "El amoníaco sube el pH del medio",
        "La ureasa de la biopsia hidroliza la urea del reactivo. Es la misma reacción que te protegía en el estómago.",
      ],
      [
        "El ácido de la biopsia baja el pH",
        "Bajar el pH mantendría el amarillo. El rosado indica alcalinización.",
      ],
      [
        "La sangre de la muestra tiñe el papel",
        "El cambio viene del indicador de pH. El sangrado, de hecho, puede reducir la sensibilidad.",
      ],
      [
        "Los anticuerpos se unen al antígeno",
        "Eso sería una prueba inmunológica. Esta es enzimática.",
      ],
    ],
    ["siwiec-2026"],
  ),
  pregunta(
    "ibp-falso-negativo",
    "preanalitica",
    "clinico",
    "laboratorio",
    "Un paciente con omeprazol tiene ureasa rápida negativa. ¿Qué concluyes?",
    [
      [
        "No descarta la infección: puede ser un falso negativo",
        "Los inhibidores de la bomba de protones bajan la sensibilidad. Hay que confirmar con otra prueba o repetirla.",
      ],
      ["Descarta la infección", "Un negativo con ese tratamiento no es fiable."],
      [
        "La infección ya se curó",
        "El omeprazol solo no se interpreta como curación. Puede haber menos bacterias activas y aun así haber infección.",
      ],
      [
        "El reactivo está vencido",
        "Es posible y se vigila con controles, pero el tratamiento ya explica el resultado.",
      ],
    ],
    ["siwiec-2026", "el-nujumi-1998"],
  ),
  pregunta(
    "ibp-recuperacion",
    "preanalitica",
    "clinico",
    "lectura",
    "Tras suspender omeprazol, ¿cuánto puede durar su efecto sobre la prueba de aliento con urea?",
    [
      [
        "De 2 a 4 semanas",
        "Es lo que midió un estudio con urea marcada con carbono 14. Por eso se pregunta siempre por tratamientos recientes.",
      ],
      ["Unas horas", "El efecto dura mucho más que el propio fármaco en sangre."],
      ["Un año", "La prueba se recuperó en semanas, no en un año."],
      [
        "No tiene efecto",
        "Hubo falsos negativos en casi la mitad de los infectados tras cuatro semanas de tratamiento.",
      ],
    ],
    ["el-nujumi-1998"],
  ),
  pregunta(
    "biopsias-varias",
    "preanalitica",
    "clinico",
    "laboratorio",
    "¿Por qué se toman biopsias de más de un sitio del estómago?",
    [
      [
        "La bacteria coloniza de forma irregular",
        "Un solo fragmento puede venir de una zona sin bacterias y dar un falso negativo.",
      ],
      [
        "Una biopsia no contiene ureasa",
        "Si hay bacterias en el fragmento, hay ureasa. El problema es que no haya.",
      ],
      ["Para diluir el ácido", "La biopsia es un fragmento de mucosa. No se trata de diluir."],
      [
        "Porque cada sitio tiene una especie distinta",
        "Se busca la misma bacteria, repartida de forma desigual.",
      ],
    ],
    ["siwiec-2026"],
  ),
  pregunta(
    "serologia-limite",
    "diagnostico",
    "fundamentos",
    "laboratorio",
    "Una serología para *H. pylori* sale positiva. ¿Qué falta por saber?",
    [
      [
        "Si la infección es activa o pasada",
        "Los anticuerpos no lo aclaran. Se resuelve con prueba de aliento o antígeno en heces.",
      ],
      ["Si la bacteria es gramnegativa", "Eso ya se sabe: es una característica de la especie."],
      ["Nada: confirma infección activa", "Un positivo también aparece en infecciones pasadas."],
      ["El grupo sanguíneo del paciente", "No interviene en la interpretación de esta prueba."],
    ],
    ["imperial-2024"],
  ),
  pregunta(
    "aliento-mide",
    "diagnostico",
    "fundamentos",
    "lectura",
    "En la prueba de aliento con urea marcada, ¿qué se mide en el aire espirado?",
    [
      [
        "Dióxido de carbono marcado",
        "La ureasa parte la urea en amoníaco y CO₂. El CO₂ marcado pasa a la sangre y sale por los pulmones.",
      ],
      ["Amoníaco", "También se produce, pero lo que lleva la marca isotópica y se mide es el CO₂."],
      ["Urea sin digerir", "La urea se traga y no se espira. Se mide su producto."],
      ["Oxígeno", "La prueba no mide oxígeno: busca el carbono marcado."],
    ],
    ["savarino-1999"],
  ),
  pregunta(
    "ureasa-otras",
    "diagnostico",
    "clinico",
    "laboratorio",
    "Una prueba de ureasa es positiva y no hay *H. pylori*. ¿Cuál es una explicación posible?",
    [
      [
        "Otra bacteria con ureasa, como *Proteus mirabilis*",
        "Se han aislado varias en boca y estómago, sobre todo en gastritis atrófica, donde hay menos ácido.",
      ],
      [
        "El paciente comió alimentos con urea",
        "No es la causa descrita. El origen documentado son otras bacterias.",
      ],
      ["La ureasa humana del estómago", "La reacción se atribuye a enzimas bacterianas."],
      [
        "Es imposible: la ureasa es exclusiva de *H. pylori*",
        "Muchas bacterias la producen. Por eso conviene una segunda prueba.",
      ],
    ],
    ["osaki-2008"],
  ),
  pregunta(
    "dos-pruebas",
    "diagnostico",
    "clinico",
    "laboratorio",
    "¿Por qué conviene combinar ureasa rápida e histología?",
    [
      [
        "Ninguna de las dos basta por sí sola como referencia",
        "Una revisión sistemática recomienda usar al menos dos pruebas para mejorar sensibilidad y especificidad.",
      ],
      [
        "Porque miden exactamente lo mismo",
        "Miden cosas distintas: actividad enzimática y presencia visible en el tejido. Por eso se complementan.",
      ],
      ["Porque la ureasa solo sirve en sangre", "La ureasa rápida se hace sobre la biopsia."],
      ["Para gastar todo el tejido", "La cantidad de tejido es una limitación, no un objetivo."],
    ],
    ["urgessa-2023"],
  ),
  pregunta(
    "gram-orden",
    "tinciones",
    "nivelacion",
    "laboratorio",
    "¿Cuál es el orden correcto de la tinción de Gram?",
    [
      [
        "Cristal violeta, lugol, alcohol-acetona, safranina",
        "Colorante, mordiente, decolorante y contraste, con lavados entre pasos.",
      ],
      [
        "Safranina, lugol, alcohol-acetona, cristal violeta",
        "Empezar por el contraste elimina la diferencia que se busca.",
      ],
      [
        "Cristal violeta, alcohol-acetona, lugol, safranina",
        "Sin el complejo que forma el lugol, el decolorante actúa antes de tiempo.",
      ],
      [
        "Lugol, cristal violeta, safranina, alcohol-acetona",
        "El decolorante va antes del contraste. Si va al final, también arrastra la safranina.",
      ],
    ],
    ["reynoso-gram"],
  ),
  pregunta(
    "gram-lugol",
    "tinciones",
    "fundamentos",
    "laboratorio",
    "¿Qué hace el lugol en la tinción de Gram?",
    [
      [
        "Forma con el cristal violeta un complejo de mayor tamaño",
        "Ese complejo queda retenido en la malla gruesa de peptidoglicano de las grampositivas.",
      ],
      [
        "Tiñe de amarillo las gramnegativas",
        "No es un colorante de contraste. Actúa sobre el cristal violeta.",
      ],
      ["Elimina el exceso de colorante", "Eso lo hacen los lavados y el decolorante."],
      [
        "Mata las bacterias vivas",
        "La función en la tinción es fijar el colorante, no desinfectar.",
      ],
    ],
    ["reynoso-gram"],
  ),
  pregunta(
    "gram-negativa-pierde",
    "tinciones",
    "fundamentos",
    "laboratorio",
    "¿Por qué las gramnegativas pierden el cristal violeta con el alcohol?",
    [
      [
        "Se altera su membrana externa y su peptidoglicano delgado no retiene el complejo",
        "Con microscopía electrónica se vio cómo la membrana externa se desprende durante la decoloración.",
      ],
      [
        "No tienen pared celular",
        "Sí la tienen: una capa delgada de peptidoglicano y, por fuera, una membrana.",
      ],
      [
        "El cristal violeta no entra en ellas",
        "Sí entra: antes del alcohol también se ven violetas.",
      ],
      ["Su peptidoglicano es más grueso", "Está al revés: el grueso es el de las grampositivas."],
    ],
    ["beveridge-1983", "beveridge-2001", "reynoso-gram"],
  ),
  pregunta(
    "gram-sin-contraste",
    "tinciones",
    "fundamentos",
    "laboratorio",
    "Olvidas la safranina. ¿Cómo quedan las gramnegativas?",
    [
      [
        "Incoloras",
        "El alcohol les quitó el violeta y nada las volvió a teñir. Son difíciles de ver, no están ausentes.",
      ],
      ["Violetas", "Eso ocurre antes de decolorar o en las grampositivas."],
      ["Rosadas", "El rosado lo aporta la safranina que faltó."],
      ["Azules", "Ningún reactivo del procedimiento las dejaría azules en ese punto."],
    ],
    ["reynoso-gram"],
  ),
  pregunta(
    "gram-cultivo-viejo",
    "tinciones",
    "clinico",
    "laboratorio",
    "Un cultivo viejo de *Clostridium* se ve gramnegativo. ¿Qué puede haber pasado?",
    [
      [
        "Al envejecer, su pared se adelgaza y retiene peor el colorante",
        "En *Bacillus*, *Clostridium* y *Butyrivibrio* se observó ese cambio al entrar en fase estacionaria.",
      ],
      ["Cambió de especie", "La especie es la misma. Cambió el estado de la pared."],
      [
        "El género *Clostridium* es gramnegativo",
        "Es grampositivo, aunque puede teñirse de forma variable.",
      ],
      [
        "Creció una membrana externa nueva",
        "No adquiere una membrana externa. Se adelgaza la pared que ya tenía.",
      ],
    ],
    ["beveridge-1990"],
  ),
  pregunta(
    "gram-discrepancia",
    "tinciones",
    "clinico",
    "laboratorio",
    "El Gram y el cultivo de una muestra no coinciden. ¿Qué haces primero?",
    [
      [
        "Revisar de nuevo la lámina y la calidad de la muestra",
        "En un estudio de cuatro laboratorios, al revisar las láminas disponibles, cerca de una cuarta parte de las discrepancias eran errores de lectura.",
      ],
      [
        "Descartar el Gram: el cultivo siempre tiene razón",
        "También hay casos con bacterias visibles que no crecen en el cultivo.",
      ],
      [
        "Descartar el cultivo: el Gram es directo",
        "Más de la mitad de las discrepancias fueron cultivos positivos sin bacterias vistas en el Gram.",
      ],
      [
        "Informar los dos sin comentarios",
        "Quien recibe el informe necesita saber que hay una discrepancia y qué se hizo con ella.",
      ],
    ],
    ["samuel-2016"],
  ),
  pregunta(
    "prevalencia-adultos",
    "epidemiologia",
    "fundamentos",
    "lectura",
    "¿Qué proporción de adultos en el mundo tenía *H. pylori* entre 2015 y 2022?",
    [
      [
        "Cerca del 44 %",
        "Un metaanálisis de 111 países estimó 43,9 %, frente al 52,6 % de antes de 1990.",
      ],
      [
        "Cerca del 5 %",
        "Es mucho más frecuente. Sigue siendo una de las infecciones bacterianas más comunes.",
      ],
      ["Cerca del 90 %", "Ni siquiera antes de 1990 la estimación global llegaba a eso."],
      [
        "Cerca del 20 %",
        "Algunas regiones están más bajas, pero la estimación mundial es más del doble.",
      ],
    ],
    ["chen-2024"],
  ),
  pregunta(
    "enfermedades-asociadas",
    "epidemiologia",
    "fundamentos",
    "lectura",
    "¿Con qué grupo de enfermedades se relaciona la infección crónica por *H. pylori*?",
    [
      [
        "Úlcera péptica, gastritis atrófica, cáncer gástrico y linfoma MALT",
        "Por ese riesgo, el consenso Maastricht VI plantea ofrecer tratamiento a todas las personas infectadas.",
      ],
      [
        "Hepatitis, cirrosis y cáncer de hígado",
        "Ese grupo se asocia a virus de hepatitis, entre otras causas.",
      ],
      ["Asma, neumonía y fibrosis pulmonar", "La bacteria coloniza el estómago, no el pulmón."],
      ["Cistitis y pielonefritis", "Son infecciones urinarias. Allí domina *Escherichia coli*."],
    ],
    ["urgessa-2023", "malfertheiner-2022"],
  ),
];
