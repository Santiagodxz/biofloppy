"use client";

import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useId, useRef } from "react";

/** Avisa una sola vez cuando la meta se cumple. */
export function useMeta(cumplida: boolean, alLograr: () => void) {
  const avisado = useRef(false);
  useEffect(() => {
    if (!cumplida || avisado.current) return;
    avisado.current = true;
    alLograr();
  }, [cumplida, alLograr]);
}

/** Escena a un lado y controles al otro; en el teléfono, uno debajo del otro. */
export function Mesa({ escena, children }: { escena: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10">
      <div>{escena}</div>
      <div className="flex min-w-0 flex-col gap-5">{children}</div>
    </div>
  );
}

export function Deslizador({
  nombre,
  valor,
  min,
  max,
  paso = 1,
  lectura,
  alCambiar,
}: {
  nombre: string;
  valor: number;
  min: number;
  max: number;
  paso?: number;
  /** El valor con su unidad. */
  lectura: string;
  alCambiar: (v: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {nombre}
        </label>
        <output htmlFor={id} className="dato text-xl">
          {lectura}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={paso}
        value={valor}
        aria-valuetext={lectura}
        onChange={(e) => alCambiar(Number(e.target.value))}
        className="deslizador w-full"
      />
    </div>
  );
}

/** Lo que falta por conseguir. Cada meta se marca al cumplirse. */
export function Metas({ metas }: { metas: readonly { texto: string; hecha: boolean }[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {metas.map((m) => (
        <li
          key={m.texto}
          className={`flex min-h-11 items-center gap-3 rounded-lg border px-3.5 py-2 transition-colors ${
            m.hecha ? "border-malaquita bg-malaquita/10" : "border-linea"
          }`}
        >
          {m.hecha ? (
            <CircleCheck className="size-5 shrink-0 text-malaquita" aria-label="Hecho" />
          ) : (
            <span
              className="size-5 shrink-0 rounded-full border-2 border-linea"
              aria-hidden="true"
            />
          )}
          {m.texto}
        </li>
      ))}
    </ul>
  );
}

/** Opciones excluyentes en fila. */
export function Opciones<T extends string | number>({
  nombre,
  opciones,
  valor,
  bloqueado = false,
  alElegir,
}: {
  nombre: string;
  opciones: readonly { valor: T; texto: string; muestra?: string }[];
  valor: T | null;
  bloqueado?: boolean;
  alElegir: (v: T) => void;
}) {
  return (
    <fieldset disabled={bloqueado}>
      <legend className="mb-2 font-semibold">{nombre}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => (
          <button
            key={o.valor}
            type="button"
            aria-pressed={valor === o.valor}
            onClick={() => alElegir(o.valor)}
            className={`flex min-h-12 items-center gap-2 rounded-lg border-2 px-3 font-semibold transition-colors sm:px-4 ${
              valor === o.valor
                ? "border-violeta bg-violeta/14"
                : "border-linea bg-panel enabled:hover:border-violeta"
            }`}
          >
            {o.muestra && (
              <span
                className="size-4.5 rounded-full border border-texto/40"
                style={{ background: o.muestra }}
                aria-hidden="true"
              />
            )}
            {o.texto}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Lo que acaba de pasar. Ocupa su sitio aunque esté vacío. */
export function Lectura({ children }: { children: ReactNode }) {
  return (
    <p aria-live="polite" className="min-h-12 text-suave">
      {children}
    </p>
  );
}
