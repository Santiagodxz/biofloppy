"use client";

import type { Decision } from "@biofloppy/content";
import { CircleCheck, CircleX } from "lucide-react";
import { useMemo, useState } from "react";
import { Boton } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";
import { barajar } from "./barajar";

/** Una decisión con consecuencias: si fallas, sabes por qué y vuelves a elegir. */
export function PasoDecision({
  decision,
  alTerminar,
}: {
  decision: Decision;
  alTerminar: (aciertoAlPrimero: boolean) => void;
}) {
  const [elegidas, setElegidas] = useState<readonly string[]>([]);
  const opciones = useMemo(() => barajar(decision.opciones, decision.id), [decision]);
  const ultima = decision.opciones.find((o) => o.id === elegidas.at(-1));
  const resuelta = ultima?.acierto ?? false;
  return (
    <div>
      <p className="max-w-prose text-lg">
        <Texto>{decision.pregunta}</Texto>
      </p>
      <ul className="mt-5 flex max-w-3xl flex-col gap-2.5">
        {opciones.map((o) => {
          const usada = elegidas.includes(o.id);
          const marca = usada
            ? o.acierto
              ? "border-malaquita bg-malaquita/8"
              : "border-safranina bg-safranina/6 text-suave"
            : "border-linea bg-panel enabled:hover:border-violeta";
          return (
            <li key={o.id}>
              <button
                type="button"
                disabled={resuelta || usada}
                onClick={() => setElegidas((e) => [...e, o.id])}
                className={`flex min-h-14 w-full items-center gap-3 rounded-md border-2 px-4 py-3 text-left transition-colors ${marca}`}
              >
                <span className="flex-1">
                  <Texto>{o.texto}</Texto>
                </span>
                {usada &&
                  (o.acierto ? (
                    <CircleCheck className="size-5 shrink-0 text-malaquita" aria-label="Correcta" />
                  ) : (
                    <CircleX className="size-5 shrink-0 text-safranina" aria-label="Incorrecta" />
                  ))}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite">
        {ultima && (
          <div key={ultima.id} className="aparecer mt-5 max-w-prose">
            <p>
              <strong className={ultima.acierto ? "text-malaquita" : "text-safranina"}>
                {ultima.acierto ? "Correcto. " : "No es la mejor opción. "}
              </strong>
              <Texto>{ultima.respuesta}</Texto>
            </p>
            {resuelta && <Fuentes ids={decision.fuentes} />}
          </div>
        )}
      </div>
      {resuelta && (
        <Boton className="mt-6" onClick={() => alTerminar(elegidas.length === 1)}>
          Continuar
        </Boton>
      )}
    </div>
  );
}
