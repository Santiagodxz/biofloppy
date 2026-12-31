"use client";

import { CircleCheck } from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { barajar } from "@/features/laboratorio/barajar";
import { Boton } from "@/ui/Boton";
import { Texto } from "@/ui/Texto";

export interface Pareja {
  id: string;
  a: string;
  b: string;
}
type Lado = "a" | "b";

/** Unir cada elemento con el suyo: se toca uno y después el otro. */
export function Emparejar({
  parejas,
  encabezados,
  cierre,
  alTerminar,
}: {
  parejas: readonly Pareja[];
  encabezados: readonly [string, string];
  /** Lo que se explica cuando todas están unidas. */
  cierre?: ReactNode;
  alTerminar: (falladas: ReadonlySet<string>) => void;
}) {
  const [semilla] = useState(() => String(Math.random()));
  const lados = useMemo(
    () => ({ a: barajar(parejas, `a${semilla}`), b: barajar(parejas, `b${semilla}`) }),
    [parejas, semilla],
  );
  const [elegida, setElegida] = useState<{ lado: Lado; id: string } | null>(null);
  const [unidas, setUnidas] = useState<readonly string[]>([]);
  const [falladas, setFalladas] = useState<ReadonlySet<string>>(new Set());
  const [error, setError] = useState<{ a: string; b: string; n: number } | null>(null);
  const completa = unidas.length === parejas.length;

  const tocar = (lado: Lado, id: string) => {
    if (!elegida || elegida.lado === lado) {
      setElegida(elegida?.id === id && elegida.lado === lado ? null : { lado, id });
      setError(null);
      return;
    }
    if (elegida.id === id) {
      setUnidas([...unidas, id]);
      setError(null);
    } else {
      const [a, b] = lado === "b" ? [elegida.id, id] : [id, elegida.id];
      setFalladas(new Set(falladas).add(a));
      setError({ a, b, n: (error?.n ?? 0) + 1 });
    }
    setElegida(null);
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-6">
        {(["a", "b"] as const).map((lado, i) => (
          <section key={lado} aria-label={encabezados[i]} className="flex flex-col gap-2.5">
            <h3 className="font-semibold font-texto text-sm text-suave tracking-normal">
              {encabezados[i]}
            </h3>
            {lados[lado].map((p) => {
              const unida = unidas.indexOf(p.id);
              const activa = elegida?.lado === lado && elegida.id === p.id;
              const mal = error?.[lado] === p.id;
              return (
                <button
                  key={mal ? `${p.id}-${error.n}` : p.id}
                  type="button"
                  disabled={unida >= 0}
                  aria-pressed={activa}
                  onClick={() => tocar(lado, p.id)}
                  className={`flex min-h-20 flex-1 items-center gap-2.5 rounded-lg border-2 px-3 py-3 text-left text-[0.94rem] leading-snug transition-[background-color,border-color] sm:px-4 sm:text-base ${
                    unida >= 0
                      ? "border-malaquita bg-malaquita/10"
                      : activa
                        ? "border-violeta bg-violeta/14"
                        : mal
                          ? "sacudir border-safranina bg-safranina/8"
                          : "border-linea bg-panel hover:border-violeta"
                  }`}
                >
                  <span className={`flex-1 ${lado === "a" ? "font-semibold" : ""}`}>
                    <Texto>{p[lado]}</Texto>
                  </span>
                  {unida >= 0 && (
                    <span className="dato flex shrink-0 items-center gap-1 text-malaquita text-sm">
                      <CircleCheck className="size-5" aria-hidden="true" />
                      <span className="sr-only">Pareja </span>
                      {unida + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </section>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-6">
        {error && (
          <span className="text-safranina">Esas dos no van juntas. Prueba otra combinación.</span>
        )}
        {completa && (
          <span className="text-malaquita">
            {falladas.size === 0 ? "Todas a la primera." : "Listo, todas en su sitio."}
          </span>
        )}
      </p>
      {completa && cierre}
      {completa && (
        <Boton className="mt-3" onClick={() => alTerminar(falladas)}>
          Continuar
        </Boton>
      )}
    </div>
  );
}
