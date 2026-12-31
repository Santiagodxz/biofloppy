"use client";

import { PREGUNTAS, type Pregunta } from "@biofloppy/content";
import { useEffect, useState } from "react";
import { barajar } from "@/features/laboratorio/barajar";
import { useProgreso } from "@/features/progreso/progreso";
import { Boton, Enlace } from "@/ui/Boton";
import { Preguntas } from "./Preguntas";

const FECHA = new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long" });

export function Repaso() {
  const { listo, plan, progreso } = useProgreso();
  const [cola, setCola] = useState<readonly Pregunta[] | null>(null);
  const [proximo, setProximo] = useState<number | null>(null);
  const [aciertos, setAciertos] = useState<number | null>(null);

  // La cola se arma una vez: responder no debe cambiarla a mitad de la serie.
  useEffect(() => {
    if (!listo || !plan || !progreso || cola) return;
    void import("@biofloppy/learning").then((l) => {
      const ahora = Date.now();
      setCola(l.colaDeRepaso(plan, progreso, PREGUNTAS, ahora));
      setProximo(l.proximoRepaso(progreso, ahora));
    });
  }, [listo, plan, progreso, cola]);

  if (!cola)
    return (
      <p role="status" className="text-suave">
        Preparando tu repaso…
      </p>
    );
  if (aciertos !== null)
    return (
      <div className="aparecer">
        <h1 className="text-4xl font-bold">
          {aciertos} de {cola.length}
        </h1>
        <p className="mt-3 max-w-prose text-lg text-suave">
          Listo por ahora. Repasar un poco cada pocos días funciona mejor que hacerlo todo de una
          vez.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Enlace href="/progreso">Ver mi progreso</Enlace>
          <Boton
            tono="borde"
            onClick={() => {
              setCola(null);
              setAciertos(null);
            }}
          >
            Buscar más
          </Boton>
        </div>
      </div>
    );
  if (cola.length === 0)
    return (
      <div className="aparecer">
        <h1 className="text-4xl font-bold">No tienes nada pendiente</h1>
        <p className="mt-3 max-w-prose text-lg text-suave">
          {proximo
            ? `Tu próximo repaso es el ${FECHA.format(proximo)}.`
            : "Ya viste todas las preguntas."}
        </p>
        <Boton
          tono="borde"
          className="mt-6"
          onClick={() => setCola(barajar(PREGUNTAS, String(Date.now())).slice(0, 8))}
        >
          Practicar de todas formas
        </Boton>
      </div>
    );
  return (
    <>
      <h1 className="sr-only">Repaso</h1>
      <Preguntas preguntas={cola} alTerminar={setAciertos} />
    </>
  );
}
