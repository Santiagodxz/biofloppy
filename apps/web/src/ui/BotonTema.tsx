"use client";

import { Moon, Sun } from "lucide-react";
import { useTema } from "./tema";

/** Cambia entre el tema oscuro y el claro. La elección se recuerda. */
export function BotonTema({ className = "" }: { className?: string }) {
  const { tema, cambiar } = useTema();
  const nombre = tema === "oscuro" ? "Usar tema claro" : "Usar tema oscuro";
  const Icono = tema === "oscuro" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={cambiar}
      aria-label={nombre}
      title={nombre}
      className={`grid size-11 shrink-0 place-items-center rounded-full border border-linea bg-panel text-suave transition-colors hover:border-violeta hover:text-texto ${className}`}
    >
      <Icono className="size-5" aria-hidden="true" />
    </button>
  );
}
