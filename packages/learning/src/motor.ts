import { DefaultScheduler, type Grade, Rating } from "ts-fsrs";
import type { EventoAprendizaje, Valoracion } from "./eventos.ts";

const opciones = { version: "FSRS-7", desiredRetention: 0.9, enableFuzz: false } as const;

/**
 * Se crea una vez al arrancar. Sin azar en los intervalos: el mismo historial
 * da siempre el mismo plan.
 */
export const crearPlanificador = () => DefaultScheduler(opciones);
export type Planificador = Awaited<ReturnType<typeof crearPlanificador>>;
type Tarjeta = ReturnType<Planificador["newCard"]>;

const NOTA: Record<Valoracion, Grade> = {
  olvido: Rating.Again,
  dificil: Rating.Hard,
  bien: Rating.Good,
  facil: Rating.Easy,
};

export interface Ficha {
  readonly preguntaId: string;
  readonly tema: string;
  readonly vence: number;
  readonly repasos: number;
  readonly revisada: number;
  /** Si la última respuesta fue correcta. */
  readonly acierto: boolean;
  readonly tarjeta: Tarjeta;
}

export interface PreguntaMinima {
  readonly id: string;
  readonly tema: string;
}

export interface Progreso {
  readonly fichas: ReadonlyMap<string, Ficha>;
  readonly experiencia: number;
  readonly misiones: ReadonlySet<string>;
  /** Niveles superados, jugando o con la demostración. */
  readonly niveles: ReadonlySet<string>;
  /** Misiones terminadas antes de que hubiera niveles: cuentan como completas. */
  readonly completas: ReadonlySet<string>;
  /** Lecciones del curso terminadas. */
  readonly lecciones: ReadonlySet<string>;
  /** Tarjetas conseguidas. Las ya respondidas también cuentan. */
  readonly tarjetas: ReadonlySet<string>;
  readonly tutorial: boolean;
}

/** Todo el progreso se calcula a partir de los eventos. */
export function calcularProgreso(
  plan: Planificador,
  eventos: readonly EventoAprendizaje[],
): Progreso {
  const fichas = new Map<string, Ficha>();
  const misiones = new Set<string>();
  const niveles = new Set<string>();
  const completas = new Set<string>();
  const primerNivel = Math.min(...eventos.filter((e) => e.tipo === "nivel").map((e) => e.ocurrido));
  const lecciones = new Set<string>();
  const tarjetas = new Set<string>();
  const vistos = new Set<string>();
  let experiencia = 0;
  let tutorial = false;
  for (const e of [...eventos].sort((a, b) => a.ocurrido - b.ocurrido || (a.id < b.id ? -1 : 1))) {
    if (vistos.has(e.id)) continue;
    vistos.add(e.id);
    if (e.tipo === "respuesta") {
      const now = new Date(e.ocurrido);
      const previa = fichas.get(e.preguntaId);
      const grade = e.acierto ? NOTA[e.valoracion] : Rating.Again;
      const card = plan.review({
        // El id fijo hace que el resultado dependa solo de los eventos.
        card: previa?.tarjeta ?? { ...plan.newCard({ now }), cardId: e.preguntaId },
        grade,
        now,
      }).card;
      fichas.set(e.preguntaId, {
        preguntaId: e.preguntaId,
        tema: e.tema,
        vence: card.dueAt.getTime(),
        repasos: (previa?.repasos ?? 0) + 1,
        revisada: e.ocurrido,
        acierto: e.acierto,
        tarjeta: card,
      });
      tarjetas.add(e.preguntaId);
      experiencia += e.acierto ? 10 : 4;
    } else if (e.tipo === "nivel") {
      // Repetir un nivel es practicar: solo suma la primera vez.
      if (!niveles.has(e.nivelId)) experiencia += e.jugada ? 20 : 5;
      niveles.add(e.nivelId);
    } else if (e.tipo === "leccion") {
      if (!lecciones.has(e.leccionId)) experiencia += 10;
      lecciones.add(e.leccionId);
    } else if (e.tipo === "tarjetas") {
      for (const id of e.ids) tarjetas.add(id);
    } else if (e.tipo === "mision") {
      experiencia += (e.jugada ? 80 : 20) + e.aciertosLaboratorio * 15;
      misiones.add(e.misionId);
      if (e.ocurrido < primerNivel) completas.add(e.misionId);
    } else if (!tutorial) {
      experiencia += 30;
      tutorial = true;
    }
  }
  return { fichas, experiencia, misiones, niveles, completas, lecciones, tarjetas, tutorial };
}

const DIA = 86_400_000;

/**
 * Probabilidad de recordar la respuesta en ese momento, de 0 a 1. FSRS supone
 * que lo recién visto se recuerda, también tras un fallo. Aquí un fallo vale 0
 * hasta que se responde bien: ver la solución no demuestra que se sabe.
 */
export function recuerdo(plan: Planificador, f: Ficha, ahora: number): number {
  if (!f.acierto) return 0;
  return plan.model.forgettingCurve(f.tarjeta, Math.max(0, (ahora - f.revisada) / DIA));
}

export interface Dominio {
  readonly tema: string;
  readonly total: number;
  readonly vistas: number;
  readonly recuerdo: number;
  /** Recuerdo medio de lo visto por la fracción vista. De 0 a 1. */
  readonly valor: number;
}

export function calcularDominio(
  plan: Planificador,
  progreso: Progreso,
  preguntas: readonly PreguntaMinima[],
  ahora: number,
): Dominio[] {
  const temas = [...new Set(preguntas.map((p) => p.tema))];
  return temas.map((tema) => {
    const delTema = preguntas.filter((p) => p.tema === tema);
    const fichas = delTema.flatMap((p) => progreso.fichas.get(p.id) ?? []);
    const media = fichas.length
      ? fichas.reduce((s, f) => s + recuerdo(plan, f, ahora), 0) / fichas.length
      : 0;
    return {
      tema,
      total: delTema.length,
      vistas: fichas.length,
      recuerdo: media,
      valor: (media * fichas.length) / delTema.length,
    };
  });
}

/** Qué toca hoy: primero lo vencido más olvidado, luego lo que no se ha visto. */
export function colaDeRepaso<P extends PreguntaMinima>(
  plan: Planificador,
  progreso: Progreso,
  preguntas: readonly P[],
  ahora: number,
  { limite = 12, nuevas = 6 } = {},
): P[] {
  const vencidas = preguntas
    .flatMap((p) => {
      const f = progreso.fichas.get(p.id);
      return f && f.vence <= ahora ? [{ p, r: recuerdo(plan, f, ahora) }] : [];
    })
    .sort((a, b) => a.r - b.r)
    .map((x) => x.p);
  const sinVer = preguntas.filter((p) => !progreso.fichas.has(p.id)).slice(0, nuevas);
  return [...vencidas, ...sinVer].slice(0, limite);
}

export function proximoRepaso(progreso: Progreso, ahora: number): number | null {
  const futuros = [...progreso.fichas.values()].map((f) => f.vence).filter((v) => v > ahora);
  return futuros.length ? Math.min(...futuros) : null;
}
