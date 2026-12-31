/**
 * Tutorial en la placa de Petri con Floppy.
 *
 * Tres lecciones: dirigir, comprobar que no hay inercia y seguir un gradiente
 * con carreras y giros, como hace una bacteria flagelada que no puede elegir
 * hacia dónde apunta.
 */

import {
  azar,
  crearAzar,
  direccion,
  distancia,
  type Entradas,
  girarHacia,
  PASO,
  type Resultado,
  type Vec,
} from "./comun.ts";

export type Leccion = "nadar" | "inercia" | "gradiente" | "fin";

export const PLACA = { radio: 20, velocidad: 8, cuerpo: 0.9, llegada: 3.6 } as const;

export interface EstadoPlaca {
  readonly tic: number;
  readonly azar: number;
  readonly leccion: Leccion;
  readonly pos: Vec;
  readonly rumbo: number;
  readonly impulso: number;
  readonly nutrientes: readonly (Vec & { readonly id: number })[];
  readonly fuente: Vec;
  readonly recorrido: number;
  readonly quieto: number;
  /** Tiempo que falta para terminar un giro. */
  readonly girando: number;
  readonly metaGiro: number;
  readonly concentracion: number;
  /** Cambio reciente: positivo si se acerca a la fuente. */
  readonly tendencia: number;
  readonly giros: number;
  readonly accionPrevia: boolean;
}

export type EventoPlaca =
  | { readonly tipo: "nutriente"; readonly id: number }
  | { readonly tipo: "giro" }
  | { readonly tipo: "leccion"; readonly leccion: Leccion };

export const concentracionEn = (fuente: Vec, p: Vec) => Math.exp(-distancia(fuente, p) / 13);

export function crearPlaca(semilla: number): EstadoPlaca {
  const r = crearAzar(semilla);
  const giro = r() * Math.PI * 2;
  const nutrientes = [0, 1, 2].map((id) => {
    const a = giro + (id * Math.PI * 2) / 3;
    return { id, x: Math.cos(a) * 9, y: Math.sin(a) * 9 };
  });
  return {
    tic: 0,
    azar: semilla | 0,
    leccion: "nadar",
    pos: { x: 0, y: 0 },
    rumbo: 0,
    impulso: 0,
    nutrientes,
    fuente: { x: 0, y: 0 },
    recorrido: 0,
    quieto: 0,
    girando: 0,
    metaGiro: 0,
    concentracion: 0,
    tendencia: 0,
    giros: 0,
    accionPrevia: false,
  };
}

export function pasoPlaca(e: EstadoPlaca, entradas: Entradas): Resultado<EstadoPlaca, EventoPlaca> {
  if (e.leccion === "fin") return { estado: { ...e, tic: e.tic + 1, impulso: 0 }, eventos: [] };
  const eventos: EventoPlaca[] = [];
  let leccion: Leccion = e.leccion;
  let { nutrientes, fuente, recorrido, quieto, girando, metaGiro, giros, rumbo } = e;
  let semilla = e.azar;
  let impulso = 0;

  if (leccion === "gradiente") {
    if (girando > 0) {
      girando = Math.max(0, girando - PASO);
      rumbo = girarHacia(rumbo, metaGiro, 9 * PASO);
    } else if (entradas.accion && !e.accionPrevia) {
      const [a, s1] = azar(semilla);
      const [b, s2] = azar(s1);
      semilla = s2;
      metaGiro = rumbo + (b < 0.5 ? -1 : 1) * (0.6 + a * 1.9);
      girando = 0.3;
      giros++;
      eventos.push({ tipo: "giro" });
    } else impulso = 1;
  } else {
    const dir = direccion(entradas);
    impulso = Math.hypot(dir.x, dir.y);
    if (impulso > 0) rumbo = girarHacia(rumbo, Math.atan2(dir.y, dir.x), 9 * PASO);
  }

  const v = impulso * PLACA.velocidad * PASO;
  let pos: Vec = { x: e.pos.x + Math.cos(rumbo) * v, y: e.pos.y + Math.sin(rumbo) * v };
  const d = Math.hypot(pos.x, pos.y);
  const max = PLACA.radio - PLACA.cuerpo;
  if (d > max) pos = { x: (pos.x / d) * max, y: (pos.y / d) * max };

  if (leccion === "nadar") {
    const tomado = nutrientes.find((n) => distancia(n, pos) < 1.9);
    if (tomado) {
      nutrientes = nutrientes.filter((n) => n !== tomado);
      eventos.push({ tipo: "nutriente", id: tomado.id });
      if (nutrientes.length === 0) leccion = "inercia";
    }
  } else if (leccion === "inercia") {
    recorrido += v;
    quieto = impulso === 0 && recorrido > 6 ? quieto + PASO : 0;
    if (quieto > 0.8) {
      leccion = "gradiente";
      // La fuente aparece lejos, en el lado opuesto de la placa.
      const a = Math.atan2(-pos.y, -pos.x);
      fuente = { x: Math.cos(a) * 13, y: Math.sin(a) * 13 };
    }
  } else if (distancia(pos, fuente) < PLACA.llegada) {
    leccion = "fin";
  }

  const concentracion =
    leccion === "nadar" || leccion === "inercia" ? 0 : concentracionEn(fuente, pos);
  const cambio = e.leccion === "gradiente" ? (concentracion - e.concentracion) / PASO : 0;
  if ((leccion as Leccion) !== e.leccion) eventos.push({ tipo: "leccion", leccion });
  return {
    estado: {
      tic: e.tic + 1,
      azar: semilla,
      leccion,
      pos,
      rumbo,
      impulso,
      nutrientes,
      fuente,
      recorrido,
      quieto,
      girando,
      metaGiro,
      concentracion,
      tendencia: e.tendencia + (cambio - e.tendencia) * 0.12,
      giros,
      accionPrevia: entradas.accion,
    },
    eventos,
  };
}
