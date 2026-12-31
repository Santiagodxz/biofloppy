"use client";

import { CASO_ESTOMAGO } from "@biofloppy/content";
import { CircleX, Plus, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Boton } from "@/ui/Boton";
import { Texto } from "@/ui/Texto";
import { barajar } from "./barajar";
import { Aviso, CierreActividad, Consigna, type Respuesta } from "./partes";

/** Armar el informe con frases sueltas y firmarlo. */
export function PasoInforme({ alTerminar }: { alTerminar: (puntos: number) => void }) {
  const informe = CASO_ESTOMAGO.informe;
  const frases = useMemo(() => barajar(CASO_ESTOMAGO.informe.frases, "informe"), []);
  const [puestas, setPuestas] = useState<readonly string[]>([]);
  const [descartadas, setDescartadas] = useState<readonly string[]>([]);
  const [firmas, setFirmas] = useState(0);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const [hecho, setHecho] = useState(false);
  const enHoja = puestas.flatMap((id) => frases.find((f) => f.id === id) ?? []);
  const libres = frases.filter((f) => !puestas.includes(f.id));

  const firmar = () => {
    const sobran = enHoja.filter((f) => !f.incluir);
    const faltan = frases.filter((f) => f.incluir && !puestas.includes(f.id)).length;
    setFirmas(firmas + 1);
    if (!sobran.length && !faltan) {
      setAviso(null);
      setHecho(true);
      return;
    }
    // Lo que sobra sale de la hoja y muestra por qué; lo que falta se busca otra vez.
    setPuestas(puestas.filter((id) => !sobran.some((f) => f.id === id)));
    setDescartadas([...new Set([...descartadas, ...sobran.map((f) => f.id)])]);
    setAviso({
      tono: "mal",
      titulo: "No lo firmes todavía.",
      texto: [
        sobran.length &&
          (sobran.length === 1
            ? "Saqué una frase que no va; en la lista dice por qué."
            : `Saqué ${sobran.length} frases que no van; en la lista dice por qué.`),
        faltan && (faltan === 1 ? "Falta una frase." : `Faltan ${faltan} frases.`),
      ]
        .filter(Boolean)
        .join(" "),
    });
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
      <section aria-label="Hoja de informe" className="hoja rounded-lg px-5 pt-5 pb-6 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-texto border-b-2 pb-2">
          <h2 className="font-bold text-xl">Informe de laboratorio</h2>
          <span className="dato text-sm text-suave">{CASO_ESTOMAGO.paciente}</span>
        </div>
        <ul className="min-h-56">
          {enHoja.map((f) => (
            <li
              key={f.id}
              className="aparecer flex items-center gap-2 border-linea border-b py-1.5"
            >
              <span className="flex-1">
                <Texto>{f.texto}</Texto>
              </span>
              {!hecho && (
                <button
                  type="button"
                  aria-label={`Quitar: ${f.texto.replaceAll("*", "")}`}
                  onClick={() => setPuestas(puestas.filter((id) => id !== f.id))}
                  className="grid size-11 shrink-0 place-items-center rounded-md text-suave hover:bg-panel-alto hover:text-texto"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
          {!enHoja.length && (
            <li className="py-4 text-suave">
              La hoja está vacía. Añade las frases que correspondan.
            </li>
          )}
        </ul>
        <div className="mt-2 flex h-14 items-end justify-end">
          <div className="relative w-44 border-texto border-t pt-1 text-center text-sm text-suave">
            {hecho && (
              <svg viewBox="0 0 150 44" className="absolute -top-10 left-2 w-40" aria-hidden="true">
                <path
                  className="firma"
                  pathLength="1"
                  d="M6 32c12-26 22-32 20-14s-10 20-4 14 14-22 18-18-8 20-2 20 10-16 15-15-3 15 3 14 9-12 14-10 0 11 6 9 10-20 14-26-6 30 2 24 14-10 20-8 14 6 32-4"
                  fill="none"
                  stroke="var(--metileno)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
            Firma
          </div>
        </div>
      </section>
      <div>
        {hecho ? (
          <CierreActividad actividad={informe} alSeguir={() => alTerminar(firmas === 1 ? 1 : 0)} />
        ) : (
          <>
            <Consigna>{informe.pregunta}</Consigna>
            <ul className="mt-5 flex flex-col gap-2" aria-label="Frases disponibles">
              {libres.map((f) => {
                const fuera = descartadas.includes(f.id);
                return (
                  <li key={f.id}>
                    <button
                      type="button"
                      disabled={fuera}
                      onClick={() => {
                        setPuestas([...puestas, f.id]);
                        setAviso(null);
                      }}
                      className={`flex min-h-12 w-full items-center gap-3 rounded-lg border-2 px-4 py-2.5 text-left transition-colors ${
                        fuera
                          ? "border-safranina/60 bg-safranina/5"
                          : "border-linea bg-panel hover:border-violeta"
                      }`}
                    >
                      {fuera ? (
                        <CircleX className="size-5 shrink-0 text-safranina" aria-hidden="true" />
                      ) : (
                        <Plus className="size-5 shrink-0 text-violeta" aria-hidden="true" />
                      )}
                      <span>
                        <Texto>{f.texto}</Texto>
                        {fuera && (
                          <span className="block text-sm text-suave">
                            <Texto>{f.porque}</Texto>
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4">
              <Aviso respuesta={aviso} />
            </div>
            <Boton className="mt-1" disabled={!puestas.length} onClick={firmar}>
              Firmar el informe
            </Boton>
          </>
        )}
      </div>
    </div>
  );
}
