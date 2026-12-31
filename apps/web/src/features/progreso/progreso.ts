"use client";

import type {
  EventoAprendizaje,
  NuevoEvento,
  Planificador,
  Progreso,
  ProgressRepository,
} from "@biofloppy/learning";
import { useEffect } from "react";
import { create } from "zustand";

interface EstadoProgreso {
  listo: boolean;
  /** Falso si el navegador no deja guardar: el progreso se pierde al cerrar. */
  persistente: boolean;
  plan: Planificador | null;
  eventos: readonly EventoAprendizaje[];
  progreso: Progreso | null;
  registrar: (nuevos: readonly NuevoEvento[]) => Promise<void>;
  borrar: () => Promise<void>;
}

let repositorio: ProgressRepository | null = null;
let arranque: Promise<void> | null = null;

export const useEstadoProgreso = create<EstadoProgreso>((set, get) => ({
  listo: false,
  persistente: true,
  plan: null,
  eventos: [],
  progreso: null,
  registrar: async (nuevos) => {
    await iniciar();
    const { calcularProgreso, crearEvento } = await import("@biofloppy/learning");
    const { plan } = get();
    if (!plan || !repositorio) return;
    const creados = nuevos.map((n) => crearEvento(n));
    const eventos = [...get().eventos, ...creados];
    // La pantalla se actualiza ya; guardar no la hace esperar.
    set({ eventos, progreso: calcularProgreso(plan, eventos) });
    try {
      await repositorio.agregar(creados);
    } catch {
      set({ persistente: false });
    }
  },
  borrar: async () => {
    const { calcularProgreso } = await import("@biofloppy/learning");
    await repositorio?.borrarTodo();
    const { plan } = get();
    if (plan) set({ eventos: [], progreso: calcularProgreso(plan, []) });
  },
}));

function iniciar(): Promise<void> {
  arranque ??= (async () => {
    const l = await import("@biofloppy/learning");
    const plan = await l.crearPlanificador();
    let eventos: EventoAprendizaje[] = [];
    let persistente = true;
    try {
      repositorio = new l.RepositorioLocal();
      eventos = await repositorio.todos();
    } catch {
      repositorio = new l.RepositorioMemoria();
      persistente = false;
    }
    useEstadoProgreso.setState({
      listo: true,
      persistente,
      plan,
      eventos,
      progreso: l.calcularProgreso(plan, eventos),
    });
  })();
  return arranque;
}

/** Progreso guardado en este navegador. Se carga la primera vez que se usa. */
export function useProgreso() {
  useEffect(() => {
    void iniciar();
  }, []);
  return useEstadoProgreso();
}
