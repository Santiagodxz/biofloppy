import { TARJETAS_CURSO } from "./curso/index.ts";
import type { NivelId, PasoLaboratorio, Tarjeta } from "./esquemas.ts";
import { PREGUNTAS } from "./preguntas.ts";

interface Datos {
  titulo: string;
  pista: string;
  frente: string;
  reverso: string;
  orden?: string[];
  /** Fuentes que se suman a las de la pregunta del mismo concepto. */
  ademas?: string[];
}

function tarjeta(
  id: string,
  lugar: NivelId | PasoLaboratorio,
  { ademas = [], ...datos }: Datos,
): Tarjeta {
  const pregunta = PREGUNTAS.find((p) => p.id === id);
  if (!pregunta) throw new Error(`La tarjeta "${id}" no tiene pregunta`);
  const enJuego = ["placa", "lago", "moco", "epitelio"].includes(lugar);
  return {
    id,
    ...(enJuego
      ? { nivel: lugar as NivelId }
      : { nivel: "laboratorio", paso: lugar as PasoLaboratorio }),
    ...datos,
    tema: pregunta.tema,
    fuentes: [...pregunta.fuentes, ...ademas],
    revision: { estado: "borrador" },
  };
}

/** En el orden en que se consiguen: primero las del curso. */
export const TARJETAS: readonly Tarjeta[] = [
  ...TARJETAS_CURSO,
  tarjeta("reynolds", "placa", {
    titulo: "Nadar sin inercia",
    pista: "Al parar los flagelos, te detienes casi al instante",
    frente: "Dejas de mover los flagelos. ¿Qué pasa y por qué?",
    reverso:
      "Te detienes casi al instante. A esta escala, la fricción con el líquido pesa mucho más que la inercia.",
  }),
  tarjeta("carrera-giro", "placa", {
    titulo: "Carrera y giro",
    pista: "Tramos rectos separados por cambios de dirección",
    frente: "¿Qué dos fases alterna *Escherichia coli* al nadar?",
    reverso: "Carreras rectas y giros que la reorientan. Avanza, gira y vuelve a avanzar.",
  }),
  tarjeta("quimiotaxis-memoria", "placa", {
    titulo: "Quimiotaxis",
    pista: "Comparar la señal de ahora con la de hace un momento",
    frente: "No puedes ver el alimento. ¿Cómo sabes si vas bien?",
    reverso:
      "Comparas la señal de ahora con la de hace un momento. Si mejora, alargas la carrera. Si empeora, giras antes.",
  }),

  tarjeta("ureasa-funcion", "lago", {
    titulo: "Ureasa",
    pista: "Convierte urea en amoníaco y sube el pH cercano",
    frente: "¿Cómo te protege la ureasa del ácido?",
    reverso:
      "Rompe la urea y libera amoníaco, que neutraliza el ácido a tu alrededor. No actúa sobre las células que lo secretan.",
  }),
  tarjeta("gradiente-ph-moco", "lago", {
    titulo: "Gradiente de pH",
    pista: "De 1-2 en la luz a 6-7 junto a las células",
    frente: "¿Cómo cambia el pH desde la luz del estómago hasta el epitelio?",
    reverso:
      "Sube de 1-2 a 6-7. El bicarbonato que secreta el epitelio queda atrapado en el moco y crea ese gradiente.",
  }),

  tarjeta("moco-paso", "moco", {
    titulo: "Abrirse paso en el moco",
    pista: "Subir el pH para que el gel se vuelva fluido",
    frente: "El moco ácido es un gel que atrapa. ¿Cómo lo cruza *H. pylori*?",
    reverso:
      "Sube el pH con la ureasa y el gel se vuelve fluido. No lo perfora como un sacacorchos: en moco ácido queda atrapada aunque gire.",
  }),
  tarjeta("moco-ph-transicion", "moco", {
    titulo: "De gel a solución",
    pista: "La mucina gástrica cambia de estado cerca de pH 4",
    frente: "¿Cerca de qué pH deja la mucina gástrica de ser un gel?",
    reverso:
      "Cerca de pH 4. Por debajo es un gel. Hacia la neutralidad se comporta como una solución viscoelástica.",
  }),
  tarjeta("canales-acido", "moco", {
    titulo: "Canales de ácido",
    pista: "Chorros finos que cruzan la capa sin acidificarla entera",
    frente: "Las glándulas secretan ácido bajo el moco. ¿Cómo llega a la luz?",
    reverso:
      "En canales estrechos. Al inyectar ácido en mucina de cerdo, avanza en digitaciones finas y no se reparte por toda la capa.",
  }),
  tarjeta("orientacion-ph", "moco", {
    titulo: "Brújula química",
    pista: "El gradiente de pH indica hacia dónde está el epitelio",
    frente: "¿Qué señal orienta a *H. pylori* hacia el epitelio?",
    reverso:
      "El gradiente de pH dentro del moco. En animales infectados, al eliminarlo, las bacterias se dispersaron por toda la capa.",
  }),

  tarjeta("urei-cierre", "epitelio", {
    titulo: "UreI",
    pista: "Canal de urea que se abre con ácido",
    frente: "Junto al epitelio, tu ureasa deja de responder. ¿Qué se cerró?",
    reverso:
      "UreI, el canal que deja entrar la urea. Se abre en medio ácido. A pH casi neutro entra poca urea y la enzima se queda sin sustrato.",
  }),
  tarjeta("baba-lewis", "epitelio", {
    titulo: "BabA y Lewis b",
    pista: "La adhesina y el receptor que sujetan a la bacteria",
    frente: "¿Con qué te anclas al epitelio y qué reconoce?",
    reverso:
      "Con la adhesina BabA, que reconoce el antígeno Lewis b, un azúcar con dos fucosas. La unión es específica.",
    ademas: ["neelamegham-2019"],
  }),

  tarjeta("biopsias-varias", "muestra", {
    titulo: "Más de una biopsia",
    pista: "La bacteria se reparte de forma desigual por el estómago",
    frente: "¿Por qué tomas biopsias de más de un sitio?",
    reverso:
      "La colonización es irregular y un solo fragmento puede salir limpio. Para la ureasa rápida se recomienda uno de antro y uno de cuerpo.",
    ademas: ["yang-hu-2021"],
  }),
  tarjeta("serologia-limite", "muestra", {
    titulo: "Límite de la serología",
    pista: "No distingue una infección activa de una pasada",
    frente: "La serología sale positiva. ¿Qué te falta saber?",
    reverso:
      "Si la infección es activa o pasada: los anticuerpos no lo aclaran. Se resuelve con prueba de aliento o antígeno en heces.",
  }),

  tarjeta("ibp-falso-negativo", "medicacion", {
    titulo: "Omeprazol y ureasa",
    pista: "Baja la sensibilidad: un negativo no descarta",
    frente: "Toma omeprazol y la ureasa rápida sale negativa. ¿Qué concluyes?",
    reverso:
      "Nada definitivo: puede ser un falso negativo, porque hay menos bacterias activas. Confirma con otra prueba o repítela.",
  }),
  tarjeta("ibp-recuperacion", "medicacion", {
    titulo: "Dos semanas de espera",
    pista: "Lo mínimo sin omeprazol antes de la prueba de aliento",
    frente: "¿Cuánto esperas sin omeprazol antes de una prueba de aliento?",
    reverso:
      "Al menos 2 semanas. Con antibióticos o bismuto, al menos 4. En un estudio, el efecto del omeprazol duró de 2 a 4 semanas.",
    ademas: ["yang-hu-2021"],
  }),

  tarjeta("ureasa-rapida-color", "ureasa", {
    titulo: "Ureasa rápida",
    pista: "El rojo de fenol pasa de amarillo a rosado",
    frente: "¿Por qué una ureasa rápida positiva se pone rosada?",
    reverso:
      "La ureasa de la biopsia parte la urea y el amoníaco sube el pH. El rojo de fenol lo delata: amarillo antes, rosado después.",
  }),
  tarjeta("ureasa-otras", "ureasa", {
    titulo: "Otras con ureasa",
    pista: "*Proteus mirabilis* puede causar un falso positivo",
    frente: "La ureasa es positiva, pero no hay *H. pylori*. ¿Quién pudo ser?",
    reverso:
      "Otra bacteria con ureasa, como *Proteus mirabilis*. Se han aislado en boca y estómago, sobre todo en gastritis atrófica, donde hay menos ácido.",
  }),
  tarjeta("aliento-mide", "ureasa", {
    titulo: "Prueba de aliento",
    pista: "Mide dióxido de carbono marcado en el aire espirado",
    frente: "En la prueba de aliento, ¿qué se mide y de dónde sale?",
    reverso:
      "CO₂ marcado. La ureasa parte la urea que tragaste, el CO₂ pasa a la sangre y sale por los pulmones.",
  }),

  tarjeta("gram-orden", "gram", {
    titulo: "Orden del Gram",
    pista: "Colorante, mordiente, decolorante y contraste",
    frente: "¿En qué orden van los cuatro reactivos del Gram?",
    reverso:
      "Cristal violeta, lugol, alcohol-acetona y safranina, con lavados entre pasos. Colorante, mordiente, decolorante y contraste.",
    orden: ["Cristal violeta", "Lugol", "Alcohol-acetona", "Safranina"],
  }),
  tarjeta("gram-lugol", "gram", {
    titulo: "Lugol",
    pista: "Forma un complejo grande con el cristal violeta",
    frente: "¿Qué hace el lugol en la tinción de Gram?",
    reverso:
      "Forma con el cristal violeta un complejo grande, que queda retenido en el peptidoglicano grueso de las grampositivas.",
  }),
  tarjeta("gram-negativa-pierde", "gram", {
    titulo: "Decoloración",
    pista: "El alcohol altera la membrana externa y sale el violeta",
    frente: "¿Por qué las gramnegativas pierden el violeta con el alcohol?",
    reverso:
      "El alcohol altera su membrana externa, y su peptidoglicano, que es delgado, no retiene el complejo.",
  }),
  tarjeta("gram-sin-contraste", "gram", {
    titulo: "Sin safranina",
    pista: "Las gramnegativas quedan incoloras",
    frente: "Olvidas la safranina. ¿Cómo quedan las gramnegativas?",
    reverso:
      "Incoloras. El alcohol les quitó el violeta y nada las volvió a teñir. Están ahí, pero cuesta verlas.",
  }),
  tarjeta("gram-cultivo-viejo", "gram", {
    titulo: "Cultivo viejo",
    pista: "La pared se adelgaza y una grampositiva parece negativa",
    frente: "Un *Clostridium* de un cultivo viejo se ve gramnegativo. ¿Por qué?",
    reverso:
      "Al envejecer, su pared se adelgaza y retiene peor el cristal violeta. El género sigue siendo grampositivo.",
  }),
  tarjeta("gram-discrepancia", "gram", {
    titulo: "Resultados que no coinciden",
    pista: "Lo primero es volver a mirar la lámina y la muestra",
    frente: "El Gram y el cultivo no coinciden. ¿Qué haces primero?",
    reverso:
      "Revisas la lámina y la calidad de la muestra. En un estudio, cerca de una cuarta parte de las discrepancias revisadas eran errores de lectura.",
  }),

  tarjeta("dos-pruebas", "informe", {
    titulo: "Dos pruebas juntas",
    pista: "La enzima y el tejido se complementan",
    frente: "¿Por qué combinas la ureasa rápida con la histología?",
    reverso:
      "Porque ninguna basta por sí sola como referencia. Una mide la actividad de la enzima y la otra muestra la bacteria en el tejido.",
  }),
  tarjeta("enfermedades-asociadas", "informe", {
    titulo: "Lo que puede causar",
    pista: "Úlcera péptica, cáncer gástrico y linfoma MALT, entre otras",
    frente: "¿Qué enfermedades se asocian a la infección crónica?",
    reverso: "Úlcera péptica, gastritis atrófica, cáncer gástrico y linfoma MALT.",
  }),
  tarjeta("prevalencia-adultos", "informe", {
    titulo: "Qué tan común es",
    pista: "Cerca del 44 % de los adultos entre 2015 y 2022",
    frente: "De cada 100 adultos en el mundo, ¿cuántos la tenían entre 2015 y 2022?",
    reverso: "Cerca de 44. Antes de 1990 la estimación era de unos 53.",
  }),
];

export const tarjetasDe = (nivel: NivelId, paso?: PasoLaboratorio): Tarjeta[] =>
  TARJETAS.filter((t) => t.nivel === nivel && (paso === undefined || t.paso === paso));
