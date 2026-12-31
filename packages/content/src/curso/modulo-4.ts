import type { DatosLeccion } from "./armar.ts";

/** Virus, hongos y parásitos. */
export const MODULO_4: DatosLeccion[] = [
  {
    id: "virus",
    titulo: "Los virus",
    meta: "Contar cómo un virus usa una célula para copiarse.",
    minutos: 4,
    ideas: [
      {
        titulo: "Instrucciones dentro de una caja",
        texto:
          "Un virus lleva ADN o ARN, nunca un cuerpo completo de célula. Lo guarda en una caja de proteína llamada cápside. Algunos, como el de la gripe, se cubren además con una envoltura de grasa. El jabón puede romper esa envoltura, y sin ella el virus ya no infecta. Por eso lavarse las manos funciona.",
        figura: "virus",
        terminos: {
          Cápside: "Caja de proteína que protege el material genético del virus.",
          Envoltura: "Capa de grasa que rodea a algunos virus. El jabón puede romperla.",
          ARN: "Molécula parecida al ADN. Algunos virus guardan en ella sus instrucciones.",
        },
      },
      {
        titulo: "Sin célula no hay copias",
        texto:
          "Solo, un virus no hace nada. Al tocar una célula con el receptor adecuado se une, entra y le entrega sus instrucciones. La célula obedece y fabrica piezas de virus. Las piezas se arman y salen muchas copias nuevas, que buscan otras células. La célula puede quedar dañada o morir.",
        figura: "ciclo-viral",
        terminos: { Receptor: "Molécula de la superficie de una célula a la que algo se une." },
      },
      {
        titulo: "Un antibiótico no les hace nada",
        texto:
          "Los antibióticos atacan partes de las bacterias: la pared, los ribosomas. Un virus no tiene ninguna de las dos. Tomarlos para un resfriado no lo cura y sí favorece la resistencia. Contra algunos virus existen antivirales, y contra muchos, vacunas.",
        figura: "virus",
        resuelto: true,
        terminos: { Antiviral: "Medicamento que frena la multiplicación de un virus." },
      },
    ],
    actividad: {
      tipo: "ordenar",
      consigna: "Un virus llega a una célula de la nariz. Ordena lo que pasa.",
      piezas: [
        "Se une a un receptor de la célula",
        "Entra en la célula",
        "La célula copia sus instrucciones",
        "Las piezas nuevas se arman",
        "Salen virus nuevos",
      ],
      cierre:
        "Cada paso es una oportunidad para frenarlo. Muchos anticuerpos tapan la unión al receptor, y varios antivirales bloquean la copia.",
    },
    concepto: {
      id: "ciclo-viral",
      tema: "virus-hongos-parasitos",
      figura: "ciclo-viral",
      titulo: "Ciclo de un virus",
      pista: "Se une, entra, se copia, se arma y sale",
      frente: "¿Qué hace un virus desde que toca una célula hasta que salen los nuevos?",
      reverso:
        "Se une a un receptor, entra, la célula copia sus instrucciones, las piezas se arman y salen virus nuevos.",
      orden: ["Se une", "Entra", "Se copia", "Se arma", "Sale"],
      pregunta: "¿Por qué un antibiótico no sirve contra la gripe?",
      opciones: [
        [
          "Porque el virus no tiene las partes que el antibiótico ataca",
          "No tiene pared ni ribosomas propios, que son los blancos de los antibióticos.",
        ],
        [
          "Porque el virus es demasiado pequeño para verlo",
          "El tamaño no importa: lo que falta es el blanco.",
        ],
        [
          "Porque hay que tomarlo por más días",
          "Ni en más días ni en más dosis: el antibiótico no actúa sobre virus.",
        ],
      ],
    },
    fuentes: ["nhgri-virus", "medline-virus", "medline-antibiograma", "huang-2025"],
  },
  {
    id: "hongos",
    titulo: "Los hongos",
    meta: "Distinguir una levadura de un moho.",
    minutos: 4,
    ideas: [
      {
        titulo: "Más parecidos a ti que a una bacteria",
        texto:
          "Los hongos tienen células con núcleo. Viven en el aire, el suelo, las plantas y el agua, y algunos en el cuerpo humano. Las setas son hongos; también el moho del pan y la levadura que lo hace crecer. Solo una parte pequeña enferma a las personas.",
        figura: "levadura",
      },
      {
        titulo: "Redondos o en hilos",
        texto:
          "Una levadura es una célula suelta y ovalada. Muchas se reproducen por gemación: les sale una yema que crece y se separa. Un moho forma hilos largos, las hifas, que se ramifican como raíces. Al microscopio se distinguen de un vistazo.",
        figura: "moho",
        terminos: {
          Levadura: "Hongo de una sola célula, redondeada u ovalada.",
          Moho: "Hongo que crece en hilos ramificados.",
          Hifa: "Cada uno de los hilos que forman un moho.",
          Gemación: "Forma de reproducirse en la que sale una célula nueva como una yema.",
        },
      },
      {
        titulo: "Oportunistas pacientes",
        texto:
          "*Candida albicans* vive en muchas personas sin causar problemas. Si las defensas bajan, puede crecer de más, formar hilos e invadir. Muchos hongos actúan así: esperan la oportunidad. Otros se inhalan en forma de esporas y empiezan por los pulmones o la piel.",
        figura: "levadura",
        resuelto: true,
        terminos: {
          Espora: "Célula resistente con la que un hongo se dispersa.",
          Oportunista: "Microbio que enferma sobre todo cuando las defensas están bajas.",
        },
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "Un informe describe lo que se ve. ¿Es una levadura o un moho?",
      grupos: ["Levadura", "Moho"],
      piezas: [
        {
          texto: "Células ovaladas sueltas",
          grupo: 0,
          porque: "La levadura es una célula suelta y ovalada.",
        },
        {
          texto: "Hilos largos y ramificados",
          grupo: 1,
          porque: "Esos hilos son las hifas de un moho.",
        },
        {
          texto: "Una célula con una yema que le sale",
          grupo: 0,
          porque: "Es la gemación, típica de las levaduras.",
        },
        {
          texto: "Mancha con pelusa sobre el pan",
          grupo: 1,
          porque: "La pelusa es una masa de hifas.",
        },
        {
          texto: "Lo que hace crecer la masa del pan",
          grupo: 0,
          porque: "Es una levadura que produce gas al alimentarse.",
        },
      ],
      cierre:
        "Algunos hongos cambian de una forma a la otra. *Candida* es levadura casi siempre, pero puede formar hilos cuando invade.",
    },
    concepto: {
      id: "levadura-moho",
      tema: "virus-hongos-parasitos",
      figura: "moho",
      titulo: "Levadura y moho",
      pista: "Una es una célula suelta; el otro crece en hilos",
      frente: "Ves hilos largos y ramificados. ¿Qué tipo de hongo es?",
      reverso:
        "Un moho. Los hilos se llaman hifas. Una levadura se vería como células ovaladas sueltas.",
      pregunta: "¿En qué se parecen los hongos a tus células y no a las bacterias?",
      opciones: [
        ["Tienen núcleo", "Los hongos son eucariotas, igual que tus células."],
        ["Se mueven con flagelos", "Esa no es una característica que compartan contigo."],
        ["No tienen ADN", "Todas las células tienen ADN."],
      ],
    },
    fuentes: ["medline-hongos", "kohler-2017", "mayer-2013"],
  },
  {
    id: "parasitos",
    titulo: "Los parásitos",
    meta: "Separar protozoos de helmintos y saber cómo llegan.",
    minutos: 4,
    ideas: [
      {
        titulo: "Vivir a costa de otro",
        texto:
          "Un parásito vive dentro o encima de otro ser, su huésped, y se alimenta de él. Suele llegar con el agua o la comida contaminadas, con la picadura de un insecto o a través de la piel. En el laboratorio se buscan sobre todo en las heces y en la sangre.",
        figura: "parasitos",
        terminos: {
          Parásito: "Ser que vive en otro y se alimenta a su costa.",
          Huésped: "Ser vivo en el que vive un microbio o un parásito.",
        },
      },
      {
        titulo: "De una célula o de muchas",
        texto:
          "Los protozoos son de una sola célula y pueden multiplicarse dentro de ti. *Giardia* es uno de ellos. Los helmintos son gusanos: tienen muchas células, algunos se ven a simple vista y, por lo general, no se multiplican dentro de la persona. De ellos se buscan los huevos.",
        figura: "parasitos",
        resuelto: true,
        terminos: { Helminto: "Gusano parásito. Tiene muchas células." },
      },
      {
        titulo: "El paludismo viaja en mosquito",
        texto:
          "Lo causa *Plasmodium*, un protozoo que vive dentro de los glóbulos rojos. Lo transmite la hembra del mosquito *Anopheles*. En 2024 hubo unos 282 millones de casos. Encontrarlo en una gota de sangre al microscopio es una de las tareas clásicas del laboratorio.",
        figura: "mosquito",
        terminos: {
          Vector: "Animal, como un mosquito, que lleva un microbio de un huésped a otro.",
        },
      },
    ],
    actividad: {
      tipo: "clasificar",
      consigna: "¿Una célula o un gusano? Clasifica cada pista.",
      grupos: ["Protozoo", "Helminto"],
      piezas: [
        {
          texto: "Causa el paludismo",
          grupo: 0,
          porque: "*Plasmodium* es un protozoo que vive en los glóbulos rojos.",
        },
        {
          texto: "La lombriz intestinal, *Ascaris*",
          grupo: 1,
          porque: "Es un gusano, y se ve a simple vista.",
        },
        {
          texto: "Se multiplica dentro de la persona",
          grupo: 0,
          porque: "Los protozoos pueden hacerlo. Los helmintos, por lo general, no.",
        },
        {
          texto: "Se buscan sus huevos en las heces",
          grupo: 1,
          porque: "Los gusanos adultos ponen huevos que salen con las heces.",
        },
        {
          texto: "*Giardia*, que llega con el agua",
          grupo: 0,
          porque: "Es una sola célula que vive en el intestino.",
        },
        {
          texto: "Tiene muchas células",
          grupo: 1,
          porque: "El protozoo es una sola; el gusano está hecho de muchas.",
        },
      ],
      cierre:
        "Saber cuál es cambia la muestra que pides y lo que buscas en ella. El paludismo se busca en sangre; las lombrices, en heces.",
    },
    concepto: {
      id: "protozoo-helminto",
      tema: "virus-hongos-parasitos",
      figura: "parasitos",
      titulo: "Protozoo y helminto",
      pista: "Parásito de una célula y parásito en forma de gusano",
      frente: "¿Cuál se multiplica dentro de ti: el protozoo o el helminto?",
      reverso:
        "El protozoo, que es de una sola célula. El helminto es un gusano y por lo general no se multiplica dentro de la persona.",
      pregunta: "Sospechas paludismo. ¿Qué muestra necesitas para buscar el parásito?",
      opciones: [
        ["Sangre", "*Plasmodium* vive dentro de los glóbulos rojos."],
        ["Heces", "Ahí se buscan parásitos intestinales, como *Giardia* o *Ascaris*."],
        ["Orina", "El parásito del paludismo no se busca en la orina."],
      ],
    },
    fuentes: ["medline-parasitos", "haque-2007", "oms-paludismo"],
  },
];
