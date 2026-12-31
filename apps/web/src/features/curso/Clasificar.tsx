"use client";

import { CircleCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { barajar } from "@/features/laboratorio/barajar";
import { Aviso, type Respuesta } from "@/features/laboratorio/partes";
import { Texto } from "@/ui/Texto";

interface Pieza {
  texto: string;
  grupo: number;
  porque: string;
}

/** Una pieza a la vez: se toca el grupo al que pertenece. La que falla vuelve al final. */
export function Clasificar({
  grupos,
  piezas,
  alResolver,
}: {
  grupos: readonly string[];
  piezas: readonly Pieza[];
  alResolver: () => void;
}) {
  const [semilla] = useState(() => String(Math.random()));
  const inicial = useMemo(() => barajar(piezas, semilla), [piezas, semilla]);
  const [cola, setCola] = useState<readonly Pieza[]>(inicial);
  const [puestas, setPuestas] = useState<readonly Pieza[]>([]);
  const [fallos, setFallos] = useState(0);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const actual = cola[0];

  const poner = (g: number) => {
    if (!actual) return;
    if (actual.grupo !== g) {
      setFallos(fallos + 1);
      setCola([...cola.slice(1), actual]);
      setAviso({
        tono: "mal",
        titulo: "Ahí no va.",
        texto: cola.length > 1 ? "Vuelve al final, para otro intento." : "Prueba en otro grupo.",
      });
      return;
    }
    setPuestas([...puestas, actual]);
    setCola(cola.slice(1));
    setAviso({ tono: "bien", titulo: "Bien.", texto: actual.porque });
    if (cola.length === 1) alResolver();
  };

  return (
    <div>
      {actual && (
        <div className="mb-5">
          <p className="dato mb-2 text-sm text-suave">
            {puestas.length + 1} de {piezas.length}
          </p>
          <p
            key={`${actual.texto}-${fallos}`}
            className={`${aviso?.tono === "mal" ? "sacudir" : "aparecer"} flex min-h-20 max-w-xl items-center rounded-xl border-2 border-violeta bg-violeta/12 px-5 py-4 font-semibold text-lg`}
          >
            <span>
              <Texto>{actual.texto}</Texto>
            </span>
          </p>
        </div>
      )}
      <div className={`grid gap-3 ${grupos.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {grupos.map((g, i) => (
          <section key={g} className="flex flex-col rounded-xl border border-linea bg-panel/60 p-3">
            {actual ? (
              <button
                type="button"
                onClick={() => poner(i)}
                className="min-h-14 rounded-lg border-2 border-linea bg-panel-alto px-4 py-2 font-semibold transition-colors hover:border-violeta"
              >
                {g}
              </button>
            ) : (
              <h3 className="px-2 py-3 text-center font-semibold font-texto text-base tracking-normal">
                {g}
              </h3>
            )}
            <ul className="mt-2 flex flex-col gap-1.5" aria-label={`En ${g}`}>
              {puestas
                .filter((p) => p.grupo === i)
                .map((p) => (
                  <li
                    key={p.texto}
                    className="aparecer flex items-start gap-2 rounded-md bg-malaquita/10 px-3 py-2 text-[0.94rem] leading-snug"
                  >
                    <CircleCheck
                      className="mt-0.5 size-4.5 shrink-0 text-malaquita"
                      aria-hidden="true"
                    />
                    <span>
                      <Texto>{p.texto}</Texto>
                    </span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-4">
        <Aviso respuesta={aviso} />
      </div>
    </div>
  );
}
