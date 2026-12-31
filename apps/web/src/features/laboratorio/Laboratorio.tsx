"use client";

import { CASO_ESTOMAGO, PASOS_LABORATORIO, tarjetasDe } from "@biofloppy/content";
import { useEffect, useMemo, useRef, useState } from "react";
import { Botin } from "@/features/tarjetas/Botin";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Boton } from "@/ui/Boton";
import { BotonTema } from "@/ui/BotonTema";
import { Marca } from "@/ui/Cabecera";
import { Texto } from "@/ui/Texto";
import { PasoGram } from "./PasoGram";
import { PasoInforme } from "./PasoInforme";
import { PasoMedicacion } from "./PasoMedicacion";
import { PasoMuestra } from "./PasoMuestra";
import { PasoUreasa } from "./PasoUreasa";

const PASOS = {
  muestra: { nombre: "Muestra", Actividad: PasoMuestra },
  medicacion: { nombre: "Preanalítica", Actividad: PasoMedicacion },
  ureasa: { nombre: "Ureasa rápida", Actividad: PasoUreasa },
  gram: { nombre: "Tinción de Gram", Actividad: PasoGram },
  informe: { nombre: "Informe", Actividad: PasoInforme },
} as const;
/** Lo que se puntúa: una actividad por paso, y dos en el Gram. */
export const TOTAL_LABORATORIO = 6;

export function Laboratorio({ alTerminar }: { alTerminar: (aciertos: number) => void }) {
  const [paso, setPaso] = useState(0);
  const [premio, setPremio] = useState(false);
  const aciertos = useRef(0);
  const titulo = useRef<HTMLHeadingElement>(null);
  const id = PASOS_LABORATORIO[paso] ?? "informe";
  const { nombre, Actividad } = PASOS[id];
  const siguiente = PASOS_LABORATORIO[paso + 1];
  const tarjetas = useMemo(() => tarjetasDe("laboratorio", id), [id]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: el foco pasa al título en cada pantalla
  useEffect(() => {
    titulo.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [paso, premio]);

  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-3 sm:px-8">
        <div className="flex items-center justify-between max-sm:w-full">
          <Marca />
          <BotonTema className="sm:hidden" />
        </div>
        <ol className="flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-label="Pasos del laboratorio">
          {PASOS_LABORATORIO.map((p, i) => (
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
              {PASOS[p].nombre}
              {i < paso && <span className="sr-only"> (hecho)</span>}
            </li>
          ))}
        </ol>
        <BotonTema className="max-sm:hidden" />
      </header>
      <main className="mx-auto max-w-6xl px-5 pt-4 pb-16 sm:px-8">
        {id !== "medicacion" && !premio && (
          <div className="lamina mb-8 grid gap-x-8 gap-y-1 border-l-8 border-l-violeta px-5 py-4 text-sm sm:grid-cols-[auto_1fr]">
            <p className="font-semibold">{CASO_ESTOMAGO.paciente}</p>
            <p className="text-suave">
              <Texto>{`${CASO_ESTOMAGO.motivo} ${CASO_ESTOMAGO.antecedente} ${CASO_ESTOMAGO.hallazgo}`}</Texto>
            </p>
          </div>
        )}
        <h1 ref={titulo} tabIndex={-1} className="mb-6 font-bold text-3xl outline-none sm:text-4xl">
          {premio ? `Conseguiste ${tarjetas.length} tarjetas` : nombre}
        </h1>
        {premio ? (
          <div className="aparecer">
            <p className="-mt-3 mb-5 max-w-prose text-lg text-suave">
              Guardan las ideas de este paso. Tócalas para voltearlas; ya están en tu colección.
            </p>
            <Botin tarjetas={tarjetas} />
            <Boton
              className="mt-4"
              onClick={() => {
                if (!siguiente) {
                  alTerminar(aciertos.current);
                  return;
                }
                setPremio(false);
                setPaso(paso + 1);
              }}
            >
              {siguiente ? `Seguir: ${PASOS[siguiente].nombre.toLowerCase()}` : "Cerrar el caso"}
            </Boton>
          </div>
        ) : (
          <div key={id} className="aparecer">
            <Actividad
              alTerminar={(puntos) => {
                aciertos.current += puntos;
                setPremio(true);
              }}
            />
          </div>
        )}
        <AvisoBorrador className="mt-14 border-linea border-t pt-5" />
      </main>
    </div>
  );
}
