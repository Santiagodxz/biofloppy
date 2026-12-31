"use client";

import { type Nivel, tarjetasDe } from "@biofloppy/content";
import type { Progreso } from "@biofloppy/learning";
import { Check, ChevronDown, Lock } from "lucide-react";
import { Boton } from "@/ui/Boton";
import { Texto } from "@/ui/Texto";
import { estaAbierto, estaSuperado, NIVELES_MISION, nivelPendiente } from "./niveles";

/** Cómo se supera un nivel: los pasos y lo que hay que cuidar. */
export function ComoSePasa({ nivel }: { nivel: Nivel }) {
  return (
    <div>
      <h3 className="font-semibold font-texto text-base tracking-normal">Cómo se pasa</h3>
      <ol className="mt-2 flex flex-col gap-2">
        {nivel.como.map((paso, i) => (
          <li key={paso} className="grid grid-cols-[1.6rem_1fr] text-left">
            <span className="dato text-lugol" aria-hidden="true">
              {i + 1}
            </span>
            <span>
              <Texto>{paso}</Texto>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-left text-suave">
        <strong className="text-texto">Ten en cuenta. </strong>
        <Texto>{nivel.cuidado}</Texto>
      </p>
    </div>
  );
}

/** Los niveles de la región en vertical, como el propio descenso. */
export function Ruta({
  progreso,
  alJugar,
}: {
  progreso: Progreso | null;
  /** Sin esto la ruta es solo informativa. */
  alJugar?: (nivel: Nivel) => void;
}) {
  const ahora = nivelPendiente(progreso);
  return (
    <ol className="flex flex-col">
      {NIVELES_MISION.map((n, i) => {
        const superado = estaSuperado(progreso, n.id);
        const abierto = estaAbierto(progreso, n);
        const actual = n.id === ahora?.id;
        const cartas = tarjetasDe(n.id).length;
        return (
          <li key={n.id} className="relative grid grid-cols-[2.75rem_1fr] gap-x-3.5 pb-3">
            {i < NIVELES_MISION.length - 1 && (
              <span
                aria-hidden="true"
                className={`absolute top-10 bottom-0 left-[1.3rem] w-1 rounded-full ${
                  superado ? "bg-malaquita" : "bg-linea"
                }`}
              />
            )}
            <span
              aria-hidden="true"
              className={`dato relative grid size-11 place-items-center rounded-full border-3 font-semibold text-lg ${
                superado
                  ? "border-malaquita bg-malaquita/18 text-malaquita"
                  : actual
                    ? "border-lugol bg-lugol/16 text-lugol"
                    : "border-linea bg-panel text-suave"
              }`}
            >
              {superado ? (
                <Check className="size-5" />
              ) : abierto ? (
                n.numero
              ) : (
                <Lock className="size-4" />
              )}
            </span>
            <details
              // Al avanzar se abre el nivel que toca.
              key={actual ? "actual" : "otro"}
              open={actual}
              className="group min-w-0 rounded-md border border-transparent open:border-linea open:bg-panel"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-md px-3 py-1.5 hover:bg-panel-alto [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-bold font-titulo text-lg leading-tight">
                    <span className="sr-only">Nivel {n.numero}: </span>
                    {n.nombre}
                  </span>
                  <span className="block text-sm text-suave">
                    {superado
                      ? "Superado"
                      : abierto
                        ? n.meta
                        : `Se abre al pasar el nivel ${n.numero - 1}`}
                  </span>
                </span>
                <ChevronDown
                  className="size-5 shrink-0 text-suave transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-3 pt-2 pb-4 text-[0.96rem]">
                <ComoSePasa nivel={n} />
                <p className="mt-3 text-suave">
                  {superado ? "Te dio" : "Te da"} {cartas} tarjetas
                  {n.numero < 4 ? ` y abre el nivel ${n.numero + 1}.` : " y cierra el caso."}
                </p>
                {alJugar && abierto && !actual && (
                  <Boton tono="borde" className="mt-3" onClick={() => alJugar(n)}>
                    {superado ? "Repetir este nivel" : "Jugar este nivel"}
                  </Boton>
                )}
              </div>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
