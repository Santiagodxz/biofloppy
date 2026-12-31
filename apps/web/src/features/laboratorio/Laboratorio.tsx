"use client";

import { CASO_ESTOMAGO } from "@biofloppy/content";
import { useEffect, useRef, useState } from "react";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Marca } from "@/ui/Cabecera";
import { Texto } from "@/ui/Texto";
import { PasoDecision } from "./PasoDecision";
import { PasoGram } from "./PasoGram";
import { PasoUreasa } from "./PasoUreasa";

const PASOS = ["Muestra", "Preanalítica", "Ureasa rápida", "Tinción de Gram", "Informe"] as const;
/** Decisiones que se puntúan: una por paso, y dos en el Gram. */
export const TOTAL_LABORATORIO = 6;

export function Laboratorio({ alTerminar }: { alTerminar: (aciertos: number) => void }) {
  const [paso, setPaso] = useState(0);
  const aciertos = useRef(0);
  const titulo = useRef<HTMLHeadingElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: el foco pasa al título en cada paso
  useEffect(() => {
    titulo.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [paso]);

  const seguir = (puntos: number | boolean) => {
    aciertos.current += Number(puntos);
    if (paso + 1 < PASOS.length) setPaso(paso + 1);
    else alTerminar(aciertos.current);
  };

  return (
    <div data-tema="claro" className="min-h-dvh bg-fondo text-texto">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-3 sm:px-8">
        <Marca />
        <ol className="flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-label="Pasos del laboratorio">
          {PASOS.map((p, i) => (
            <li
              key={p}
              aria-current={i === paso ? "step" : undefined}
              className={`border-b-2 pb-1 ${
                i === paso
                  ? "border-violeta font-semibold"
                  : i < paso
                    ? "border-malaquita text-suave"
                    : "border-transparent text-suave"
              }`}
            >
              {p}
              {i < paso && <span className="sr-only"> (hecho)</span>}
            </li>
          ))}
        </ol>
      </header>
      <main className="mx-auto max-w-6xl px-5 pt-4 pb-16 sm:px-8">
        <div className="lamina mb-8 grid gap-x-8 gap-y-1 border-l-8 border-l-violeta px-5 py-4 text-sm sm:grid-cols-[auto_1fr]">
          <p className="font-semibold">{CASO_ESTOMAGO.paciente}</p>
          <p className="text-suave">
            <Texto>{`${CASO_ESTOMAGO.motivo} ${CASO_ESTOMAGO.antecedente} ${CASO_ESTOMAGO.hallazgo}`}</Texto>
          </p>
        </div>
        <h1 ref={titulo} tabIndex={-1} className="mb-6 text-3xl font-bold outline-none sm:text-4xl">
          {PASOS[paso]}
        </h1>
        <div key={paso} className="aparecer">
          {paso === 0 && <PasoDecision decision={CASO_ESTOMAGO.muestra} alTerminar={seguir} />}
          {paso === 1 && <PasoDecision decision={CASO_ESTOMAGO.suspension} alTerminar={seguir} />}
          {paso === 2 && <PasoUreasa alTerminar={seguir} />}
          {paso === 3 && <PasoGram alTerminar={seguir} />}
          {paso === 4 && <PasoDecision decision={CASO_ESTOMAGO.informe} alTerminar={seguir} />}
        </div>
        <AvisoBorrador className="mt-14 border-linea border-t pt-5" />
      </main>
    </div>
  );
}
