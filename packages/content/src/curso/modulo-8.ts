import type { DatosLeccion } from "./armar.ts";

/** Bioanálisis. */
export const MODULO_8: DatosLeccion[] = [
  {
    id: "viaje-de-la-muestra",
    titulo: "El viaje de una muestra",
    meta: "Reconocer las tres fases y dónde se falla más.",
    minutos: 4,
    ideas: [
      {
        titulo: "Antes, durante y después",
        texto:
          "Un análisis no empieza en la máquina. Empieza cuando alguien lo pide y prepara a la persona, y termina cuando el resultado llega a quien lo necesita. Se divide en tres fases: preanalítica, analítica y posanalítica. Un fallo en cualquiera arruina el resultado.",
        figura: "fases",
        terminos: {
          "Fase preanalítica":
            "Todo lo que pasa antes de analizar: pedir, tomar, rotular y llevar la muestra.",
          "Fase analítica": "El análisis en sí, con su control de calidad.",
          "Fase posanalítica": "Revisar, informar y entregar el resultado.",
        },
      },
      {
        titulo: "Donde más se falla",
        texto:
          "Un estudio revisó 51 746 análisis y encontró 160 errores. La mayoría no estaba en la medición, sino antes y después: muestras mal tomadas, tubos equivocados, datos que no llegaron. La mejor máquina no arregla un tubo con el nombre de otra persona.",
        figura: "fases",
        resuelto: true,
      },
      {
        titulo: "La identidad es lo primero",
        texto:
          "El tubo se rotula junto a la persona, después de confirmar quién es. Lleva nombre, número y hora. Se cuida también el tiempo y la temperatura: ya viste lo que hacen las bacterias en una muestra olvidada. Si algo no cuadra, se rechaza y se pide otra.",
        figura: "rotulo",
      },
    ],
    actividad: {
      tipo: "ordenar",
      consigna: "Un tubo de sangre hace este viaje. Ordénalo desde el principio.",
      piezas: [
        "El médico pide el análisis",
        "Se confirma quién es la persona",
        "Se toma la muestra y se rotula",
        "Se analiza en el equipo",
        "Se revisa y se firma el resultado",
        "El médico lo recibe",
      ],
      cierre:
        "Los tres primeros pasos son la fase preanalítica; el cuarto, la analítica; los dos últimos, la posanalítica. Los extremos necesitan tanto cuidado como el centro.",
    },
    concepto: {
      id: "fase-preanalitica",
      tema: "clinico",
      figura: "fases",
      titulo: "Fase preanalítica",
      pista: "Todo lo que pasa antes de medir",
      frente: "¿En qué parte del proceso se cometen más errores de laboratorio?",
      reverso:
        "Antes y después de medir. En la fase preanalítica se piden, toman, rotulan y transportan las muestras.",
      pregunta: "Llega un tubo sin nombre. ¿En qué fase estuvo el error?",
      opciones: [
        ["Preanalítica", "El rótulo se pone al tomar la muestra, antes de analizarla."],
        ["Analítica", "Esa fase es la medición, y el tubo aún no ha entrado al equipo."],
        ["Posanalítica", "Es la de revisar y entregar el resultado, y todavía no hay ninguno."],
      ],
    },
    fuentes: ["carraro-2007"],
  },
  {
    id: "la-sangre",
    titulo: "De qué está hecha la sangre",
    meta: "Nombrar sus partes y saber qué mide un hemograma.",
    minutos: 5,
    ideas: [
      {
        titulo: "Un líquido lleno de células",
        texto:
          "Más de la mitad de la sangre es plasma, un líquido amarillento que lleva agua, sales, proteínas y nutrientes. En él flotan tres clases de células: los glóbulos rojos, los glóbulos blancos y las plaquetas. Si el tubo gira muy rápido, todo se separa por peso.",
        figura: "sangre",
        terminos: {
          Plasma: "Parte líquida de la sangre. Lleva agua, sales, proteínas y nutrientes.",
          Centrífuga: "Equipo que gira muy rápido y separa lo pesado de lo ligero.",
        },
      },
      {
        titulo: "Cada célula, un oficio",
        texto:
          "Los glóbulos rojos llevan oxígeno y viven unos 120 días. Su color viene de la hemoglobina, la proteína que lo carga. Los glóbulos blancos combaten infecciones y hay cinco tipos. Las plaquetas son trocitos de célula que tapan las heridas.",
        figura: "celulas-sangre",
        terminos: {
          Hemoglobina: "Proteína de los glóbulos rojos que transporta el oxígeno.",
          Plaqueta: "Fragmento de célula que ayuda a detener una hemorragia.",
        },
      },
      {
        titulo: "El hemograma",
        texto:
          "Es uno de los análisis más pedidos. Cuenta las células y mide la hemoglobina y el hematocrito, que es la parte de la sangre ocupada por glóbulos rojos. Pocos glóbulos rojos o poca hemoglobina apuntan a una anemia. Muchos blancos pueden indicar una infección.",
        figura: "sangre",
        resuelto: true,
        terminos: {
          Hemograma: "Análisis que cuenta las células de la sangre y mide la hemoglobina.",
          Hematocrito: "Porcentaje de la sangre ocupado por glóbulos rojos.",
          Anemia: "Falta de glóbulos rojos o de hemoglobina.",
        },
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "centrifuga",
      consigna: "Pon el tubo a girar y mide qué parte ocupan los glóbulos rojos en tres personas.",
      cierre:
        "Eso es el hematocrito. La columna roja más corta sugiere anemia, pero el valor normal cambia con la edad y el sexo, y siempre se compara.",
    },
    concepto: {
      id: "hematocrito",
      tema: "clinico",
      figura: "sangre",
      titulo: "Hematocrito",
      pista: "Porcentaje de sangre ocupado por glóbulos rojos",
      frente: "Tras girar el tubo, la columna roja ocupa 42 de 100 partes. ¿Qué mediste?",
      reverso:
        "El hematocrito: 42 %. Es la parte de la sangre que ocupan los glóbulos rojos. Si es baja, puede haber anemia.",
      pregunta: "¿Qué células de la sangre aumentan a menudo cuando hay una infección?",
      opciones: [
        ["Los glóbulos blancos", "Son los que combaten infecciones, y suelen multiplicarse."],
        ["Los glóbulos rojos", "Llevan oxígeno. No aumentan por una infección."],
        ["Las plaquetas", "Su trabajo es detener las hemorragias."],
      ],
    },
    fuentes: ["medline-hemograma", "medline-plasma"],
  },
  {
    id: "quimica-y-orina",
    titulo: "Lo que cuentan los líquidos",
    meta: "Unir cada sustancia con el órgano del que informa.",
    minutos: 4,
    ideas: [
      {
        titulo: "Moléculas que delatan",
        texto:
          "Cada órgano deja huellas en la sangre. La glucosa es la principal fuente de energía, y la insulina la ayuda a entrar en las células. Si se queda en la sangre, sube: puede ser diabetes. Medir sustancias así es el trabajo de la química clínica.",
        figura: "glucosa",
        terminos: {
          Glucosa: "Azúcar que usan las células como principal fuente de energía.",
          Insulina: "Hormona que ayuda a la glucosa a entrar en las células.",
        },
      },
      {
        titulo: "Un filtro que hay que vigilar",
        texto:
          "Los músculos producen creatinina, un desecho. Los riñones la sacan de la sangre y la echan a la orina. Si los riñones fallan, se acumula en la sangre y el valor sube. También depende de cuánto músculo tiene la persona, y por eso no se lee sola.",
        figura: "rinon",
        terminos: {
          Creatinina: "Desecho de los músculos que los riñones eliminan. Sirve para vigilarlos.",
        },
      },
      {
        titulo: "La orina también habla",
        texto:
          "Una tira con cuadros de colores revela enseguida si hay proteína, glucosa o sangre, que normalmente casi no deberían estar. Luego se mira una gota al microscopio, en busca de células, cristales y bacterias. Es una muestra fácil de obtener y dice mucho.",
        figura: "tira",
        terminos: {
          "Tira reactiva": "Tira con cuadros que cambian de color según lo que hay en la orina.",
        },
      },
    ],
    actividad: {
      tipo: "emparejar",
      consigna: "Cuatro hallazgos fuera de lo normal. ¿Qué hace pensar cada uno?",
      encabezados: ["Hallazgo", "Hace pensar en"],
      parejas: [
        { a: "Glucosa alta en la sangre", b: "Diabetes" },
        { a: "Creatinina alta en la sangre", b: "Los riñones no filtran bien" },
        { a: "Bacterias y glóbulos blancos en la orina", b: "Infección urinaria" },
        { a: "Hemoglobina baja", b: "Anemia" },
      ],
      cierre:
        "Hace pensar no es lo mismo que confirma. Un resultado alterado se interpreta con los síntomas, con otros análisis y, a veces, repitiéndolo.",
    },
    concepto: {
      id: "creatinina",
      tema: "clinico",
      figura: "rinon",
      titulo: "Creatinina",
      pista: "Desecho del músculo que filtran los riñones",
      frente: "La creatinina en la sangre está alta. ¿Qué órgano revisas?",
      reverso:
        "Los riñones. La creatinina es un desecho del músculo que ellos eliminan. Si filtran mal, se acumula en la sangre.",
      pregunta: "¿Por qué sube la creatinina cuando fallan los riñones?",
      opciones: [
        [
          "Porque dejan de sacarla de la sangre",
          "Los riñones la eliminan en la orina. Si no lo hacen, se acumula.",
        ],
        [
          "Porque los riñones la producen",
          "La producen los músculos. Los riñones solo la eliminan.",
        ],
        [
          "Porque se convierte en glucosa",
          "Son sustancias distintas y una no se convierte en la otra.",
        ],
      ],
    },
    fuentes: ["medline-glucosa", "medline-creatinina", "medline-orina", "medline-hemograma"],
  },
  {
    id: "grupos-sanguineos",
    titulo: "Los grupos sanguíneos",
    meta: "Decidir qué sangre puede recibir una persona.",
    minutos: 5,
    ideas: [
      {
        titulo: "Banderas en los glóbulos rojos",
        texto:
          "La superficie de tus glóbulos rojos puede llevar una bandera A, una B, las dos o ninguna. Esas banderas son antígenos, y dan nombre a los grupos A, B, AB y O. Hay otra bandera importante, la Rh: si está, eres positivo; si no, negativo.",
        figura: "grupos-rojos",
        terminos: {
          "Factor Rh": "Antígeno que puede estar o no en los glóbulos rojos. Da el signo + o −.",
        },
      },
      {
        titulo: "Defensas contra lo que no tienes",
        texto:
          "Tu plasma lleva anticuerpos contra las banderas que te faltan. Si eres A, tienes anti-B. Si eres O, tienes anti-A y anti-B. Si recibes sangre con una bandera ajena, tus anticuerpos se pegan a ella y destruyen esos glóbulos rojos. La reacción suele ser muy grave.",
        figura: "aglutinacion",
      },
      {
        titulo: "Los grumos dan la respuesta",
        texto:
          "Para saber el grupo se mezcla una gota de sangre con anti-A y otra con anti-B. Donde el anticuerpo encuentra su bandera, los glóbulos se pegan y se ven grumos: es la aglutinación. Grumos solo con anti-A, grupo A. En ninguno, grupo O.",
        figura: "aglutinacion",
        resuelto: true,
        terminos: {
          Aglutinación: "Unión de glóbulos rojos en grumos por la acción de anticuerpos.",
        },
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "grupos",
      consigna:
        "Tres personas esperan una transfusión. Averigua su grupo y elige qué bolsas pueden recibir.",
      cierre:
        "Se puede recibir sangre que no traiga ninguna bandera ajena. En la vida real se comprueba además con una prueba cruzada antes de cada transfusión.",
    },
    concepto: {
      id: "grupo-sanguineo",
      tema: "clinico",
      figura: "aglutinacion",
      titulo: "Aglutinación",
      pista: "Grumos cuando un anticuerpo encuentra su antígeno",
      frente: "La sangre hace grumos con anti-A y no con anti-B. ¿Qué grupo es?",
      reverso:
        "Grupo A. El anti-A encontró el antígeno A y pegó los glóbulos. No hubo antígeno B al que unirse.",
      pregunta: "Una persona es del grupo O. ¿Qué glóbulos rojos puede recibir?",
      opciones: [
        [
          "Solo los del grupo O",
          "Tiene anti-A y anti-B, así que cualquier otra bandera sería atacada.",
        ],
        ["Los de cualquier grupo", "Eso vale para el AB, que no tiene anti-A ni anti-B."],
        ["Los del grupo A", "Su anti-A destruiría esos glóbulos rojos."],
      ],
    },
    fuentes: ["medline-grupo"],
  },
  {
    id: "confiar-en-un-resultado",
    titulo: "¿Puedo confiar en este resultado?",
    meta: "Interpretar un positivo con sensibilidad y especificidad.",
    minutos: 6,
    ideas: [
      {
        titulo: "Qué significa normal",
        texto:
          "Se mide a muchas personas sanas y se toma la franja donde cae el 95 % central. Ese es el intervalo de referencia. Fíjate en lo que implica: 5 de cada 100 personas sanas quedan fuera. Un valor un poco alto no es, por sí solo, una enfermedad.",
        figura: "intervalo",
        terminos: {
          "Intervalo de referencia":
            "Franja de valores en la que cae el 95 % central de personas sanas.",
        },
      },
      {
        titulo: "Dos formas de acertar",
        texto:
          "La sensibilidad dice cuántos enfermos detecta la prueba. La especificidad, a cuántos sanos deja tranquilos. Si la sensibilidad es del 90 %, de 100 enfermos se escapan 10: son falsos negativos. Si la especificidad es del 90 %, de 100 sanos asusta a 10: falsos positivos.",
        figura: "cien",
        terminos: {
          Sensibilidad: "De cada 100 enfermos, cuántos da positivos la prueba.",
          Especificidad: "De cada 100 sanos, cuántos da negativos la prueba.",
          "Falso positivo": "Resultado positivo en una persona que no tiene la enfermedad.",
          "Falso negativo": "Resultado negativo en una persona que sí la tiene.",
        },
      },
      {
        titulo: "Importa a quién se la haces",
        texto:
          "Si la enfermedad es rara, casi todos los que se examinan están sanos, y los falsos positivos pueden superar a los verdaderos. Si es frecuente, un positivo pesa mucho más. La misma prueba, con el mismo equipo, vale distinto según la persona.",
        figura: "cien",
        resuelto: true,
        terminos: {
          "Valor predictivo positivo":
            "De cada 100 positivos, cuántos tienen de verdad la enfermedad.",
        },
      },
    ],
    actividad: {
      tipo: "simulador",
      simulador: "cien",
      consigna: "Cambia cuántos de los 100 están enfermos y mira en quién acierta la prueba.",
      cierre:
        "Con pocos enfermos, muchos positivos son falsos, aunque la prueba sea buena. Por eso importa pedir la prueba correcta a la persona correcta.",
    },
    concepto: {
      id: "sensibilidad",
      tema: "clinico",
      figura: "cien",
      titulo: "Sensibilidad",
      pista: "De cada 100 enfermos, cuántos detecta",
      frente: "Una prueba detecta 90 de cada 100 enfermos. ¿Cómo se llama ese dato?",
      reverso:
        "Sensibilidad del 90 %. Los 10 que se escapan son falsos negativos. La especificidad se mide en personas sanas.",
      pregunta: "Una enfermedad es muy rara y la prueba da positivo. ¿Qué conviene hacer?",
      opciones: [
        [
          "Confirmarlo con otra prueba",
          "Con pocos enfermos, buena parte de los positivos puede ser falsa.",
        ],
        ["Darlo por seguro", "Una prueba buena también falla, y más cuando la enfermedad es rara."],
        ["Ignorarlo", "Puede ser verdadero. Hay que confirmarlo, no descartarlo."],
      ],
    },
    fuentes: ["trevethan-2017", "ozarda-2016"],
  },
];
