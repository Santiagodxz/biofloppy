"use client";

import { useSyncExternalStore } from "react";
import { CLAVE } from "./guion-tema";

export type TemaVisual = "oscuro" | "claro";

const FONDO: Record<TemaVisual, string> = { oscuro: "#0b0714", claro: "#faf8fd" };

const oyentes = new Set<() => void>();

function aplicar(tema: TemaVisual) {
  document.documentElement.dataset.tema = tema;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", FONDO[tema]);
  for (const o of oyentes) o();
}

/** Otra pestaña cambió el tema. */
const alGuardar = (e: StorageEvent) => {
  if (e.key === CLAVE) aplicar(e.newValue === "claro" ? "claro" : "oscuro");
};

function suscribir(oyente: () => void) {
  if (!oyentes.size) window.addEventListener("storage", alGuardar);
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
    if (!oyentes.size) window.removeEventListener("storage", alGuardar);
  };
}

export function useTema() {
  const tema = useSyncExternalStore<TemaVisual>(
    suscribir,
    () => (document.documentElement.dataset.tema === "claro" ? "claro" : "oscuro"),
    () => "oscuro",
  );
  const cambiar = () => {
    const nuevo = tema === "oscuro" ? "claro" : "oscuro";
    aplicar(nuevo);
    try {
      localStorage.setItem(CLAVE, nuevo);
    } catch {
      // Sin almacenamiento, el tema dura lo que dure la visita.
    }
  };
  return { tema, cambiar };
}
