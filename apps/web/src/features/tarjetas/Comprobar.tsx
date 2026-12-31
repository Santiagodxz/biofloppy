"use client";

import type { Pregunta } from "@biofloppy/content";
import { CircleCheck, CircleX } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { barajar } from "@/features/laboratorio/barajar";
import { Boton } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";
import { type Resultado, segunAcierto } from "./resultado";

/** Una pregunta con opciones. Aparece de vez en cuando, para confirmar lo que ya se sabe. */
export function Comprobar({
  pregunta: p,
  alTerminar,
}: {
  pregunta: Pregunta;
  alTerminar: (r: Resultado) => void;
}) {
  const [semilla] = useState(() => String(Math.random()));
  const [elegida, setElegida] = useState<string | null>(null);
  const opciones = useMemo(() => barajar(p.opciones, p.id + semilla), [p, semilla]);

  useEffect(() => {
    if (elegida) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const o = opciones[Number(e.key) - 1];
      if (o) setElegida(o.texto);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [opciones, elegida]);

  const respuesta = opciones.find((o) => o.texto === elegida);
  const correcta = opciones.find((o) => o.correcta);
  return (
    <div>
      <ol className="flex flex-col gap-2.5">
        {opciones.map((o, i) => {
          const marca = !respuesta
            ? "border-linea bg-panel hover:border-violeta"
            : o.correcta
              ? "border-malaquita bg-malaquita/8"
              : o === respuesta
                ? "border-safranina bg-safranina/6"
                : "border-linea bg-panel opacity-65";
          return (
            <li key={o.texto}>
              <button
                type="button"
                disabled={!!respuesta}
                onClick={() => setElegida(o.texto)}
                className={`flex min-h-14 w-full items-center gap-3.5 rounded-lg border-2 px-4 py-3 text-left transition-colors ${marca}`}
              >
                <span className="dato text-sm text-suave" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="flex-1">
                  <Texto>{o.texto}</Texto>
                </span>
                {respuesta && o.correcta && (
                  <CircleCheck className="size-5 shrink-0 text-malaquita" aria-label="Correcta" />
                )}
                {respuesta === o && !o.correcta && (
                  <CircleX
                    className="size-5 shrink-0 text-safranina"
                    aria-label="Tu respuesta, incorrecta"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <div aria-live="polite">
        {respuesta && (
          <div className="aparecer mt-6 max-w-prose">
            {!respuesta.correcta && (
              <p className="mb-3">
                <strong className="text-safranina">Por qué no. </strong>
                <Texto>{respuesta.porque}</Texto>
              </p>
            )}
            <p>
              <strong className="text-malaquita">La correcta. </strong>
              <Texto>{correcta?.porque ?? ""}</Texto>
            </p>
            <Fuentes ids={p.fuentes} />
          </div>
        )}
      </div>
      {respuesta && (
        <Boton className="mt-6" onClick={() => alTerminar(segunAcierto(p.id, respuesta.correcta))}>
          Continuar
        </Boton>
      )}
    </div>
  );
}
