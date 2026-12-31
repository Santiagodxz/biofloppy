"use client";

import { CircleCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { barajar } from "@/features/laboratorio/barajar";
import { Boton } from "@/ui/Boton";
import { Texto } from "@/ui/Texto";

/** Poner piezas en orden: se tocan y ocupan el siguiente lugar libre. */
export function Ordenar({
  piezas,
  alResolver,
}: {
  /** Ya en el orden correcto. */
  piezas: readonly string[];
  alResolver: (alPrimerIntento: boolean) => void;
}) {
  const [semilla] = useState(() => String(Math.random()));
  const banco = useMemo(() => {
    const b = barajar(piezas, semilla);
    // Que nunca salga ya resuelto.
    return b.every((p, i) => p === piezas[i]) ? [...b].reverse() : b;
  }, [piezas, semilla]);
  const [lugares, setLugares] = useState<readonly (string | null)[]>(() => piezas.map(() => null));
  /** Lugares ya comprobados y correctos: no se mueven más. */
  const [fijas, setFijas] = useState<readonly boolean[]>(() => piezas.map(() => false));
  const [intentos, setIntentos] = useState(0);
  const [aviso, setAviso] = useState("");
  const resuelto = fijas.every(Boolean);
  const libres = banco.filter((p) => !lugares.includes(p));
  const siguiente = lugares.indexOf(null);

  const poner = (p: string) => {
    if (siguiente < 0) return;
    setLugares(lugares.map((x, k) => (k === siguiente ? p : x)));
    setAviso("");
  };
  const quitar = (i: number) => setLugares(lugares.map((x, k) => (k === i ? null : x)));
  const comprobar = () => {
    // Cada pieza cuenta por su lugar: las correctas se quedan y las demás vuelven al banco.
    const bien = lugares.map((p, k) => p === piezas[k]);
    const cuantas = bien.filter(Boolean).length;
    setFijas(bien);
    setIntentos(intentos + 1);
    if (cuantas === piezas.length) {
      setAviso("");
      alResolver(intentos === 0);
      return;
    }
    setLugares(lugares.map((x, k) => (bien[k] ? x : null)));
    setAviso(
      cuantas === 0
        ? "Ninguna está en su lugar todavía. Vuelve a intentarlo."
        : `${cuantas} de ${piezas.length} en su lugar. Coloca las demás en los huecos.`,
    );
  };

  return (
    <div>
      <ol className="flex flex-col gap-2">
        {lugares.map((p, i) => (
          <li key={piezas[i]} className="flex items-center gap-3">
            <span className="dato w-5 text-right text-suave" aria-hidden="true">
              {i + 1}
            </span>
            {p ? (
              <button
                type="button"
                disabled={fijas[i]}
                onClick={() => quitar(i)}
                aria-label={fijas[i] ? undefined : `Quitar ${p}`}
                className={`flex min-h-12 flex-1 items-center justify-between gap-3 rounded-lg border-2 px-4 py-2 text-left font-semibold ${
                  fijas[i]
                    ? "border-malaquita bg-malaquita/10"
                    : "border-violeta bg-violeta/12 hover:border-safranina"
                }`}
              >
                <span>
                  <Texto>{p}</Texto>
                </span>
                {fijas[i] && (
                  <CircleCheck
                    className="size-5 shrink-0 text-malaquita"
                    aria-label="En su sitio"
                  />
                )}
              </button>
            ) : (
              <span
                className={`min-h-12 flex-1 rounded-lg border-2 border-dashed ${
                  i === siguiente ? "border-violeta" : "border-linea"
                }`}
              >
                <span className="sr-only">Lugar vacío</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      {!resuelto && (
        <>
          <ul className="mt-5 flex min-h-12 flex-wrap gap-2" aria-label="Piezas por colocar">
            {libres.map((p) => (
              <li key={p}>
                <button
                  type="button"
                  onClick={() => poner(p)}
                  className="min-h-12 rounded-lg border-2 border-linea bg-panel px-4 py-2 text-left font-semibold transition-colors hover:border-violeta"
                >
                  <Texto>{p}</Texto>
                </button>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="mt-4 min-h-6 text-safranina">
            {aviso}
          </p>
          <Boton className="mt-2" disabled={libres.length > 0} onClick={comprobar}>
            Comprobar
          </Boton>
        </>
      )}
    </div>
  );
}
