/**
 * Recorrido por el estómago con Helicobacter pylori.
 *
 * El nivel es un descenso: luz gástrica, moco y epitelio. `y` baja con la
 * profundidad. Las reglas traducen a juego lo que describen las fuentes:
 *
 * - La ureasa produce amoníaco y sube el pH alrededor (celli-2009).
 * - El moco ácido es un gel que atrapa; al subir el pH se vuelve fluido (celli-2009).
 * - UreI solo deja entrar urea cuando el medio es ácido (weeks-2000).
 * - El pH va de 1-2 en la luz a 6-7 junto al epitelio, y el ácido cruza el
 *   moco en canales estrechos (bhaskar-1992).
 * - La adhesina BabA reconoce el antígeno Lewis b (ilver-1998).
 *
 * Los números (velocidades, daño, consumo) son de juego, no mediciones.
 */

import {
  azar,
  crearAzar,
  direccion,
  distancia,
  type Entradas,
  escalonSuave,
  girarHacia,
  limitar,
  mezclar,
  PASO,
  type Resultado,
  type Vec,
} from "./comun.ts";

export type Zona = "luz" | "moco" | "epitelio";

export const NIVEL = {
  mitadAncho: 15,
  inicioMoco: -60,
  inicioEpitelio: -168,
  fondo: -190,
  radio: 0.9,
  velocidad: 5.8,
  anclajesNecesarios: 3,
  alcanceReceptor: 3,
} as const;

/** Puntos de control: aquí se reaparece tras una lisis. */
export const CONTROLES: readonly Vec[] = [
  { x: 0, y: -4 },
  { x: 0, y: NIVEL.inicioMoco + 3 },
  { x: 0, y: -114 },
  { x: 0, y: NIVEL.inicioEpitelio + 2 },
];

/** Los tres niveles del recorrido y el punto de control donde empieza cada uno. */
export type Tramo = 0 | 1 | 2;
const INICIO_TRAMO = [0, 1, 3] as const;
const TRAMO_DE: Record<Zona, Tramo> = { luz: 0, moco: 1, epitelio: 2 };

export interface Canal {
  readonly id: number;
  readonly x: number;
  readonly mitad: number;
  readonly arriba: number;
  readonly abajo: number;
  readonly periodo: number;
  readonly desfase: number;
}

export interface Urea extends Vec {
  readonly id: number;
}

export interface Receptor extends Vec {
  readonly id: number;
  readonly lewisB: boolean;
}

export interface Grumo extends Vec {
  readonly id: number;
  readonly r: number;
}

export interface NivelEstomago {
  readonly canales: readonly Canal[];
  readonly ureas: readonly Urea[];
  readonly receptores: readonly Receptor[];
  /** Restos de alimento en la luz: cuerpos sólidos que se rodean. */
  readonly alimento: readonly Grumo[];
}

export interface EstadoEstomago {
  readonly nivel: NivelEstomago;
  readonly tic: number;
  readonly azar: number;
  readonly terminado: boolean;
  readonly pos: Vec;
  readonly rumbo: number;
  /** Rapidez real entre 0 y 1, para animar los flagelos. */
  readonly impulso: number;
  readonly integridad: number;
  readonly urea: number;
  /** Nube de amoníaco: 0 sin efecto, 1 máxima. */
  readonly nube: number;
  readonly ureasaActiva: boolean;
  readonly phMedio: number;
  readonly phLocal: number;
  readonly fluidez: number;
  readonly zona: Zona;
  /** Nivel más hondo alcanzado. No retrocede aunque se vuelva a subir. */
  readonly tramo: Tramo;
  readonly control: number;
  readonly proteccion: number;
  readonly ureasTomadas: ReadonlySet<number>;
  readonly anclados: readonly number[];
  readonly receptorCerca: number | null;
  readonly progresoAnclaje: number;
  readonly atascado: number;
  readonly accionPrevia: boolean;
  readonly resumen: {
    readonly ureaGastada: number;
    readonly lisis: number;
    readonly intentosCanalCerrado: number;
    readonly receptoresIncorrectos: number;
  };
}

export type EventoEstomago =
  | { readonly tipo: "zona"; readonly zona: Zona }
  | { readonly tipo: "tramo_superado"; readonly tramo: Tramo }
  | { readonly tipo: "ureasa" }
  | { readonly tipo: "canal_cerrado" }
  | { readonly tipo: "urea_recogida"; readonly id: number }
  | { readonly tipo: "urea_agotada" }
  | { readonly tipo: "atrapado" }
  | { readonly tipo: "canal_acido" }
  | { readonly tipo: "receptor_incorrecto"; readonly id: number }
  | { readonly tipo: "anclaje"; readonly id: number; readonly total: number }
  | { readonly tipo: "lisis"; readonly causa: Zona }
  | { readonly tipo: "victoria" };

/** Por encima de este pH, UreI está cerrado y la ureasa no recibe urea. */
export const PH_CIERRE_UREI = 6;

export function superficie(x: number): number {
  // Fositas gástricas: valles regulares entre domos de células.
  return NIVEL.fondo + 4.5 * Math.abs(Math.cos((x * Math.PI) / 10)) ** 0.7;
}

export function crearNivelEstomago(semilla: number): NivelEstomago {
  const r = crearAzar(semilla);
  const ancho = NIVEL.mitadAncho - 2;
  const ureas: Urea[] = [];
  let id = 0;
  for (let y = -14; y > NIVEL.inicioEpitelio + 6; y -= 11) {
    ureas.push({ id: id++, x: (r() * 2 - 1) * ancho, y: y - r() * 3 });
  }
  const alimento: Grumo[] = [];
  for (let i = 0; i < 6; i++) {
    const lado = i % 2 === 0 ? -1 : 1;
    alimento.push({
      id: i,
      x: lado * (2.5 + r() * 8),
      y: -15 - i * 7 - r() * 2,
      r: 2.1 + r() * 1.5,
    });
  }
  const canales: Canal[] = [];
  const tramos: [number, number][] = [
    [-76, -104],
    [-98, -128],
    [-122, -150],
    [-140, -166],
  ];
  tramos.forEach(([arriba, abajo], i) => {
    const centro = i % 2 === 0 ? -6.5 : 6.5;
    for (const [k, dx] of [
      [0, -4.2],
      [1, 4.6],
    ] as const) {
      canales.push({
        id: i * 2 + k,
        x: centro + dx + (r() - 0.5) * 1.6,
        mitad: 1.5,
        arriba,
        abajo,
        periodo: 4.4 + r() * 1.2,
        desfase: k * 0.5 + r() * 0.2,
      });
    }
  });
  const marcas = [true, false, true, true, false, true];
  const receptores = marcas.map((lewisB, i) => {
    const x = -12.5 + i * 5;
    return { id: i, x, y: superficie(x) + 0.4, lewisB };
  });
  return { canales, ureas, receptores, alimento };
}

/** Fuerza de un canal en un instante: 0 apagado, 1 a chorro. */
export function fuerzaCanal(c: Canal, tic: number): number {
  const f = ((tic * PASO) / c.periodo + c.desfase) % 1;
  // Aviso (0,55 a 0,68) y chorro (0,68 a 1).
  return f < 0.68 ? 0 : escalonSuave(0.68, 0.73, f) * (1 - escalonSuave(0.94, 1, f));
}

/** Aviso visual previo al chorro, de 0 a 1. */
export function avisoCanal(c: Canal, tic: number): number {
  const f = ((tic * PASO) / c.periodo + c.desfase) % 1;
  return f < 0.5 || f > 0.72 ? 0 : (f - 0.5) / 0.22;
}

function enCanal(c: Canal, p: Vec): number {
  if (p.y > c.arriba || p.y < c.abajo) return 0;
  return 1 - escalonSuave(c.mitad * 0.6, c.mitad * 1.35, Math.abs(p.x - c.x));
}

export function zonaEn(y: number): Zona {
  if (y > NIVEL.inicioMoco) return "luz";
  return y > NIVEL.inicioEpitelio ? "moco" : "epitelio";
}

/** pH del medio sin contar la nube de amoníaco. */
export function phEn(nivel: NivelEstomago, p: Vec, tic: number): number {
  const profundidad = limitar(
    (NIVEL.inicioMoco - p.y) / (NIVEL.inicioMoco - NIVEL.inicioEpitelio),
    0,
    1,
  );
  let ph = mezclar(1.8, 6.8, profundidad);
  for (const c of nivel.canales) {
    const f = enCanal(c, p) * fuerzaCanal(c, tic);
    if (f > 0) ph = mezclar(ph, 1.4, f);
  }
  return ph;
}

/** Corriente que arrastra: peristalsis en la luz, recambio en el moco. */
export function corrienteEn(nivel: NivelEstomago, p: Vec, tic: number): Vec {
  const t = tic * PASO;
  if (p.y > NIVEL.inicioMoco) {
    return { x: Math.sin(t * 0.55 + p.y * 0.07) * 2.1, y: Math.cos(t * 0.4) * 0.4 };
  }
  let y = p.y > NIVEL.inicioEpitelio ? 0.75 : 0.35;
  for (const c of nivel.canales) y += enCanal(c, p) * fuerzaCanal(c, tic) * 5.5;
  return { x: 0, y };
}

export function crearEstomago(semilla: number, tramo: Tramo = 0): EstadoEstomago {
  const nivel = crearNivelEstomago(semilla);
  const control = INICIO_TRAMO[tramo];
  const pos = CONTROLES[control] as Vec;
  const ph = phEn(nivel, pos, 0);
  return {
    nivel,
    tic: 0,
    azar: semilla | 0,
    terminado: false,
    pos,
    rumbo: -Math.PI / 2,
    impulso: 0,
    integridad: 100,
    urea: 70,
    nube: 0,
    ureasaActiva: false,
    phMedio: ph,
    phLocal: ph,
    fluidez: 1,
    zona: zonaEn(pos.y),
    tramo,
    control,
    proteccion: 2,
    ureasTomadas: new Set(),
    anclados: [],
    receptorCerca: null,
    progresoAnclaje: 0,
    atascado: 0,
    accionPrevia: false,
    resumen: { ureaGastada: 0, lisis: 0, intentosCanalCerrado: 0, receptoresIncorrectos: 0 },
  };
}

export function pasoEstomago(
  e: EstadoEstomago,
  entradas: Entradas,
): Resultado<EstadoEstomago, EventoEstomago> {
  if (e.terminado) return { estado: e, eventos: [] };
  const eventos: EventoEstomago[] = [];
  const { nivel } = e;
  const tic = e.tic + 1;
  const pulso = entradas.accion && !e.accionPrevia;
  const resumen = { ...e.resumen };

  // 1. Receptor al alcance: la acción pasa a ser adherirse.
  const cerca =
    nivel.receptores
      .filter((r) => !e.anclados.includes(r.id) && distancia(r, e.pos) < NIVEL.alcanceReceptor)
      .sort((a, b) => distancia(a, e.pos) - distancia(b, e.pos))[0] ?? null;
  let progreso = 0;
  let anclados = e.anclados;
  const adhiriendo = cerca !== null && entradas.accion;
  if (cerca && adhiriendo) {
    if (cerca.lewisB) {
      const previo = e.receptorCerca === cerca.id ? e.progresoAnclaje : 0;
      progreso = previo + PASO / 1.1;
      if (progreso >= 1) {
        anclados = [...anclados, cerca.id];
        progreso = 0;
        eventos.push({ tipo: "anclaje", id: cerca.id, total: anclados.length });
      }
    } else if (pulso) {
      resumen.receptoresIncorrectos++;
      eventos.push({ tipo: "receptor_incorrecto", id: cerca.id });
    }
  }

  // 2. Ureasa.
  const phMedio = phEn(nivel, e.pos, tic);
  const canalAbierto = phMedio < PH_CIERRE_UREI;
  const pideUreasa = entradas.accion && cerca === null;
  const ureasaActiva = pideUreasa && canalAbierto && e.urea > 0;
  if (pulso && pideUreasa) {
    if (!canalAbierto) {
      resumen.intentosCanalCerrado++;
      eventos.push({ tipo: "canal_cerrado" });
    } else if (e.urea > 0) eventos.push({ tipo: "ureasa" });
  }
  let urea = e.urea;
  if (ureasaActiva) {
    const gasto = Math.min(urea, 17 * PASO);
    urea -= gasto;
    resumen.ureaGastada += gasto;
    if (urea <= 0) eventos.push({ tipo: "urea_agotada" });
  } else if (urea < 30) {
    // La urea difunde desde la sangre: nunca se queda sin salida.
    urea += 3 * PASO;
  }
  const nube = limitar(e.nube + (ureasaActiva ? 2.6 : -0.5) * PASO, 0, 1);
  const phLocal = mezclar(phMedio, 7.2, nube * 0.9);

  // 3. Movimiento. Sin inercia: si no nada, se detiene.
  const zona = zonaEn(e.pos.y);
  const fluidez = zona === "luz" ? 1 : escalonSuave(3.2, 4.8, phLocal);
  const dir = adhiriendo ? { x: 0, y: 0 } : direccion(entradas);
  const pedido = Math.hypot(dir.x, dir.y);
  const rumbo = pedido > 0 ? girarHacia(e.rumbo, Math.atan2(dir.y, dir.x), 9 * PASO) : e.rumbo;
  const factor = mezclar(0.06, 1, fluidez);
  const v = NIVEL.velocidad * pedido * factor;
  const corriente = adhiriendo ? { x: 0, y: 0 } : corrienteEn(nivel, e.pos, tic);
  let x = e.pos.x + (Math.cos(rumbo) * v + corriente.x) * PASO;
  let y = e.pos.y + (Math.sin(rumbo) * v + corriente.y) * PASO;
  for (const g of nivel.alimento) {
    const d = Math.hypot(x - g.x, y - g.y);
    const min = g.r + NIVEL.radio;
    if (d < min) {
      const k = min / (d || 1);
      x = g.x + (x - g.x) * k;
      y = g.y + (y - g.y) * k;
    }
  }
  const borde = NIVEL.mitadAncho - NIVEL.radio;
  x = limitar(x, -borde, borde);
  y = limitar(y, superficie(x) + NIVEL.radio, 0);
  let pos: Vec = { x, y };

  const atascado = pedido > 0.5 && fluidez < 0.35 && zona !== "luz" ? e.atascado + PASO : 0;
  if (e.atascado < 1.2 && atascado >= 1.2) eventos.push({ tipo: "atrapado" });

  // 4. Urea del entorno.
  let ureasTomadas = e.ureasTomadas;
  for (const u of nivel.ureas) {
    if (!ureasTomadas.has(u.id) && distancia(u, pos) < NIVEL.radio + 1.1) {
      ureasTomadas = new Set(ureasTomadas).add(u.id);
      urea = Math.min(100, urea + 24);
      eventos.push({ tipo: "urea_recogida", id: u.id });
    }
  }

  // 5. Ácido.
  let integridad = e.integridad;
  let proteccion = Math.max(0, e.proteccion - PASO);
  if (proteccion === 0) {
    if (phLocal < 4) integridad -= (4 - phLocal) * 5 * PASO;
    else if (phLocal > 5) integridad = Math.min(100, integridad + 3 * PASO);
  }
  const enChorro = nivel.canales.some((c) => enCanal(c, pos) * fuerzaCanal(c, tic) > 0.5);
  const enChorroAntes = nivel.canales.some((c) => enCanal(c, e.pos) * fuerzaCanal(c, e.tic) > 0.5);
  if (enChorro && !enChorroAntes) eventos.push({ tipo: "canal_acido" });

  // 6. Avance, lisis y victoria.
  let control = e.control;
  while (control + 1 < CONTROLES.length && pos.y <= (CONTROLES[control + 1] as Vec).y) control++;
  let nubeFinal = nube;
  if (integridad <= 0) {
    eventos.push({ tipo: "lisis", causa: zona });
    resumen.lisis++;
    integridad = 100;
    urea = Math.max(urea, 60);
    pos = CONTROLES[control] as Vec;
    nubeFinal = 0;
    proteccion = 2.5;
  }
  const zonaNueva = zonaEn(pos.y);
  if (zonaNueva !== e.zona) eventos.push({ tipo: "zona", zona: zonaNueva });
  const tramo = Math.max(e.tramo, TRAMO_DE[zonaNueva]) as Tramo;
  if (tramo > e.tramo) eventos.push({ tipo: "tramo_superado", tramo: e.tramo });
  const terminado = anclados.length >= NIVEL.anclajesNecesarios;
  if (terminado) eventos.push({ tipo: "tramo_superado", tramo }, { tipo: "victoria" });

  const [, siguiente] = azar(e.azar);
  return {
    estado: {
      nivel,
      tic,
      azar: siguiente,
      terminado,
      pos,
      rumbo,
      impulso: pedido * mezclar(0.35, 1, fluidez),
      integridad,
      urea,
      nube: nubeFinal,
      ureasaActiva,
      phMedio,
      phLocal,
      fluidez,
      zona: zonaNueva,
      tramo,
      control,
      proteccion,
      ureasTomadas,
      anclados,
      receptorCerca: cerca?.id ?? null,
      progresoAnclaje: progreso,
      atascado,
      accionPrevia: entradas.accion,
      resumen,
    },
    eventos,
  };
}

/** Qué conviene hacer ahora mismo. La interfaz lo convierte en una frase. */
export type Consejo =
  | "protegete"
  | "busca_urea"
  | "baja"
  | "ablanda"
  | "espera"
  | "avanza"
  | "busca_receptor"
  | "adhierete"
  | "otro_receptor";

export function consejoEstomago(e: EstadoEstomago): Consejo {
  if (e.zona === "epitelio") {
    const cerca = e.nivel.receptores.find((r) => r.id === e.receptorCerca);
    if (!cerca) return "busca_receptor";
    return cerca.lewisB ? "adhierete" : "otro_receptor";
  }
  const { pos, nivel } = e;
  if (e.urea < 12 && e.phMedio < PH_CIERRE_UREI) return "busca_urea";
  const enPeligro = nivel.canales.some(
    (c) =>
      Math.abs(pos.x - c.x) < c.mitad + 2.2 &&
      pos.y < c.arriba + 3 &&
      pos.y > c.abajo - 1 &&
      fuerzaCanal(c, e.tic) + avisoCanal(c, e.tic) > 0.15,
  );
  if (enPeligro && e.nube < 0.6) return "espera";
  if (e.zona === "moco") return e.fluidez < 0.6 ? "ablanda" : "avanza";
  return e.phLocal < 4 ? "protegete" : "baja";
}

/** Punto al que lleva la flecha guía, o null si ya está al alcance. */
export function metaEstomago(e: EstadoEstomago): Vec | null {
  const { pos, nivel } = e;
  const cercano = <T extends Vec>(lista: readonly T[]): T | null =>
    [...lista].sort((a, b) => distancia(a, pos) - distancia(b, pos))[0] ?? null;
  if (e.zona === "epitelio") {
    const r = cercano(nivel.receptores.filter((x) => x.lewisB && !e.anclados.includes(x.id)));
    return r && distancia(r, pos) > NIVEL.alcanceReceptor ? r : null;
  }
  if (consejoEstomago(e) === "busca_urea") {
    const u = cercano(nivel.ureas.filter((x) => !e.ureasTomadas.has(x.id)));
    if (u && distancia(u, pos) < 26) return u;
  }
  return { x: pos.x * 0.6, y: pos.y - 20 };
}
