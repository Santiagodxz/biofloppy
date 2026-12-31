"use client";

import { CASO_ESTOMAGO } from "@biofloppy/content";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Laboratorio, TOTAL_LABORATORIO } from "@/features/laboratorio/Laboratorio";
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
  const { registrar } = useProgreso();
  const [fase, setFase] = useState<"caso" | "recorrido" | "laboratorio" | "cierre">("caso");
  const [recorrido, setRecorrido] = useState<FinRecorrido>({
    segundos: 0,
    lisis: 0,
    jugada: false,
  });
  const [aciertos, setAciertos] = useState(0);

  if (fase === "recorrido")
    return (
      <Recorrido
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

  const c = CASO_ESTOMAGO;
  return (
    <div className="flex min-h-dvh flex-col">
      <Cabecera />
      <main className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[7fr_5fr] lg:items-center">
        <div className="aparecer">
          <h1 className="max-w-[14ch] text-5xl font-bold sm:text-6xl">
            <Texto>{c.encargo}</Texto>
          </h1>
          <p className="mt-6 max-w-prose text-lg text-suave">
            Antes de responder como profesional, vas a vivirlo como bacteria. Primero el recorrido,
            después el laboratorio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Boton onClick={() => setFase("recorrido")}>Entrar al estómago</Boton>
            <Enlace href="/tutorial" tono="borde">
              Practicar en la placa
            </Enlace>
          </div>
        </div>
        <section
          aria-labelledby="titulo-caso"
          className="lamina aparecer border-l-8 border-l-lugol p-6 [animation-delay:120ms]"
        >
          <h2 id="titulo-caso" className="text-xl font-bold">
            Caso clínico
          </h2>
          <dl className="mt-4 flex flex-col gap-3.5">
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
      </main>
    </div>
  );
}
