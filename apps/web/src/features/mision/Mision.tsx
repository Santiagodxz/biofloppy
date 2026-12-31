"use client";

import { CASO_ESTOMAGO, type Nivel } from "@biofloppy/content";
import type { Tramo } from "@biofloppy/sim";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Laboratorio, TOTAL_LABORATORIO } from "@/features/laboratorio/Laboratorio";
import { nivel, nivelPendiente } from "@/features/niveles/niveles";
import { Ruta } from "@/features/niveles/Ruta";
import { useProgreso } from "@/features/progreso/progreso";
import { Boton, Enlace } from "@/ui/Boton";
import { Cabecera } from "@/ui/Cabecera";
import { Texto } from "@/ui/Texto";
import { Cierre } from "./Cierre";
import type { FinRecorrido } from "./Recorrido";

const Recorrido = dynamic(() => import("./Recorrido"), {
  ssr: false,
  loading: () => (
    <p role="status" className="grid min-h-dvh place-items-center text-suave">
      Preparando el estómago…
    </p>
  ),
});

export function Mision() {
  const { listo, progreso, registrar } = useProgreso();
  const [fase, setFase] = useState<"caso" | "recorrido" | "laboratorio" | "cierre">("caso");
  const [inicio, setInicio] = useState<Tramo>(0);
  const [recorrido, setRecorrido] = useState<FinRecorrido>({
    segundos: 0,
    lisis: 0,
    jugada: false,
  });
  const [aciertos, setAciertos] = useState(0);

  if (fase === "recorrido")
    return (
      <Recorrido
        inicio={inicio}
        alSalir={() => setFase("caso")}
        alTerminar={(f) => {
          setRecorrido(f);
          setFase("laboratorio");
        }}
      />
    );
  if (fase === "laboratorio")
    return (
      <Laboratorio
        alTerminar={(n) => {
          setAciertos(n);
          setFase("cierre");
          void registrar([
            { tipo: "nivel", nivelId: "laboratorio", jugada: true },
            {
              tipo: "mision",
              misionId: "estomago",
              segundos: recorrido.segundos,
              lisis: recorrido.lisis,
              jugada: recorrido.jugada,
              aciertosLaboratorio: n,
              totalLaboratorio: TOTAL_LABORATORIO,
            },
          ]);
        }}
      />
    );
  if (fase === "cierre") return <Cierre recorrido={recorrido} aciertos={aciertos} />;

  const jugar = (n: Nivel) => {
    if (n.id === "laboratorio") {
      setFase("laboratorio");
      return;
    }
    setInicio((n.numero - 1) as Tramo);
    setFase("recorrido");
  };
  const c = CASO_ESTOMAGO;
  const ahora = nivelPendiente(progreso);
  return (
    <div className="flex min-h-dvh flex-col">
      <Cabecera />
      <main className="mx-auto grid w-full max-w-6xl flex-1 content-start gap-x-14 gap-y-10 px-5 pt-6 pb-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:pt-12">
        <div className="aparecer">
          <h1 className="max-w-[14ch] text-5xl font-bold sm:text-6xl">
            <Texto>{c.encargo}</Texto>
          </h1>
          <p className="mt-6 max-w-prose text-lg text-suave">
            Primero lo vives como bacteria, en tres niveles. Después lo resuelves en el laboratorio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Boton disabled={!listo} onClick={() => jugar(ahora ?? nivel("lago"))}>
              {!listo
                ? "Cargando…"
                : ahora
                  ? `Empezar el nivel ${ahora.numero}`
                  : "Jugar otra vez desde el nivel 1"}
            </Boton>
            <Enlace href="/tutorial" tono="borde">
              Practicar en la placa
            </Enlace>
            {ahora && ahora.id !== "laboratorio" && (
              <Boton tono="texto" onClick={() => setFase("laboratorio")}>
                Ir directo al laboratorio
              </Boton>
            )}
          </div>
          <section
            aria-labelledby="titulo-caso"
            className="lamina mt-10 max-w-xl border-l-8 border-l-lugol p-6"
          >
            <h2 id="titulo-caso" className="text-xl font-bold">
              Caso clínico
            </h2>
            <dl className="mt-4 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {[
                ["Paciente", c.paciente],
                ["Consulta por", c.motivo],
                ["Antecedente", c.antecedente],
                ["Hallazgo", c.hallazgo],
              ].map(([nombre, valor]) => (
                <div key={nombre}>
                  <dt className="text-sm text-suave">{nombre}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <section aria-labelledby="titulo-ruta" className="aparecer [animation-delay:120ms]">
          <h2 id="titulo-ruta" className="mb-5 text-2xl font-bold">
            Los cuatro niveles
          </h2>
          <Ruta progreso={progreso} alJugar={jugar} />
        </section>
      </main>
    </div>
  );
}
