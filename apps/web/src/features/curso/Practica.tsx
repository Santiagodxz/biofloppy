"use client";

import type { Leccion, Tema } from "@biofloppy/content";
import { useCallback, useState } from "react";
import { Emparejar } from "@/features/tarjetas/Emparejar";
import { Ordenar } from "@/features/tarjetas/Ordenar";
import { Boton } from "@/ui/Boton";
import { Texto } from "@/ui/Texto";
import { Clasificar } from "./Clasificar";
import { Senalar } from "./Senalar";
import { SIMULADOR } from "./simuladores";

/** La actividad de una lección, con su explicación al terminar. */
export function Practica({
  leccion,
  tema,
  alTerminar,
}: {
  leccion: Leccion;
  tema: Tema;
  alTerminar: () => void;
}) {
  const a = leccion.actividad;
  const [resuelta, setResuelta] = useState(false);
  const resolver = useCallback(() => setResuelta(true), []);
  const cierre = (
    <div className="aparecer max-w-prose rounded-xl border border-malaquita bg-malaquita/10 px-5 py-4">
      <p className="font-semibold text-malaquita">Qué significa</p>
      <p className="mt-1">
        <Texto>{a.cierre}</Texto>
      </p>
    </div>
  );
  if (a.tipo === "emparejar")
    return (
      <div className="max-w-3xl">
        <Emparejar
          parejas={a.parejas.map((p) => ({ id: p.a, ...p }))}
          encabezados={a.encabezados}
          cierre={cierre}
          alTerminar={alTerminar}
        />
      </div>
    );
  const Simulador = a.tipo === "simulador" ? SIMULADOR[a.simulador] : null;
  return (
    <div>
      {a.tipo === "ordenar" && (
        <div className="max-w-xl">
          <Ordenar piezas={a.piezas} alResolver={resolver} />
        </div>
      )}
      {a.tipo === "clasificar" && (
        <Clasificar grupos={a.grupos} piezas={a.piezas} alResolver={resolver} />
      )}
      {a.tipo === "senalar" && (
        <Senalar figura={a.figura} puntos={a.puntos} tema={tema} alResolver={resolver} />
      )}
      {Simulador && <Simulador tema={tema} alLograr={resolver} />}
      {resuelta && (
        <div className="mt-6">
          {cierre}
          <Boton className="mt-5" onClick={alTerminar}>
            Continuar
          </Boton>
        </div>
      )}
    </div>
  );
}
