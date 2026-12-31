"use client";

import { CASO_ESTOMAGO, PASOS_GRAM } from "@biofloppy/content";
import { Droplets } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Fuentes } from "@/ui/Fuentes";
import { barajar } from "./barajar";
import { CampoMicroscopio } from "./CampoMicroscopio";
import { PasoDecision } from "./PasoDecision";

type Etapa = 0 | 1 | 2 | 3 | 4;

const FRASCO: Record<string, string> = {
  "cristal-violeta": "#5b21b6",
  lugol: "#b45309",
  "alcohol-acetona": "#cfe3ee",
  safranina: "#d6336c",
};

/** Por qué cada orden equivocado arruina la tinción. */
const FALLO: Record<string, string> = {
  "cristal-violeta": "El colorante primario ya está puesto. Repetirlo no separa los dos grupos.",
  lugol: "El lugol necesita cristal violeta en la célula para formar el complejo.",
  "alcohol-acetona": "Todavía no se ha formado el complejo que el alcohol debe poner a prueba.",
  safranina: "El contraste va al final: solo sirve cuando las gramnegativas ya están incoloras.",
};

export function PasoGram({ alTerminar }: { alTerminar: (aciertos: number) => void }) {
  const [etapa, setEtapa] = useState<Etapa>(0);
  const [aplicando, setAplicando] = useState(false);
  const [falta, setFalta] = useState<string | null>(null);
  const [errores, setErrores] = useState(0);
  const frascos = useMemo(() => barajar(PASOS_GRAM, "frascos-gram"), []);
  const siguiente = PASOS_GRAM[etapa];
  const ultimo = PASOS_GRAM[etapa - 1];

  useEffect(() => {
    if (!aplicando || !ultimo) return;
    const t = setTimeout(() => setAplicando(false), Math.max(900, ultimo.segundos * 40));
    return () => clearTimeout(t);
  }, [aplicando, ultimo]);

  const usar = (id: string) => {
    if (id === siguiente?.id) {
      setFalta(null);
      setEtapa((e) => (e + 1) as Etapa);
      setAplicando(true);
    } else {
      setErrores((n) => n + 1);
      setFalta(FALLO[id] ?? null);
    }
  };
  const terminada = etapa === 4 && !aplicando;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
      <div>
        <div className="grid grid-cols-2 gap-4">
          <CampoMicroscopio
            tipo="muestra"
            etapa={etapa}
            etiqueta={`Muestra, bacilos curvos. Color: ${ultimo?.efectoNegativo ?? "sin teñir"}`}
          />
          <CampoMicroscopio
            tipo="control"
            etapa={etapa}
            etiqueta={`Control grampositivo, cocos en racimo. Color: ${ultimo?.efectoPositivo ?? "sin teñir"}`}
          />
        </div>
        <p className="mt-3 text-sm text-suave">
          Ilustración, no micrografía. En la práctica se observa con objetivo de inmersión de 100×.
        </p>
      </div>
      {terminada ? (
        <PasoDecision
          decision={CASO_ESTOMAGO.lecturaGram}
          alTerminar={(ok) => alTerminar((errores === 0 ? 1 : 0) + (ok ? 1 : 0))}
        />
      ) : (
        <div>
          <p className="max-w-prose text-lg">
            Tiñe la lámina. Elige los reactivos en orden; entre uno y otro se lava con agua.
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-2.5">
            {frascos.map((f) => {
              const usado = PASOS_GRAM.findIndex((p) => p.id === f.id) < etapa;
              return (
                <li key={f.id}>
                  <button
                    type="button"
                    disabled={aplicando || usado}
                    onClick={() => usar(f.id)}
                    className="flex min-h-16 w-full items-center gap-3 rounded-md border-2 border-linea bg-panel px-3.5 py-3 text-left font-semibold leading-tight transition-colors enabled:hover:border-violeta disabled:opacity-55"
                  >
                    <span
                      aria-hidden="true"
                      className="h-9 w-5 shrink-0 rounded-[3px_3px_6px_6px] border border-black/20"
                      style={{ background: FRASCO[f.id] }}
                    />
                    {f.reactivo}
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite" className="mt-5 min-h-24 max-w-prose">
            {falta ? (
              <p>
                <strong className="text-safranina">Ese paso no toca ahora. </strong>
                {falta}
              </p>
            ) : (
              ultimo && (
                <p>
                  <strong>{ultimo.reactivo}. </strong>
                  {ultimo.funcion}.{" "}
                  <span className="dato text-sm text-suave">
                    {ultimo.segundos} s{aplicando ? ", tiempo acelerado" : ""}
                  </span>
                  {!aplicando && (
                    <span className="mt-1 flex items-center gap-2 text-metileno">
                      <Droplets className="size-4" aria-hidden="true" /> Lavado con agua
                    </span>
                  )}
                </p>
              )
            )}
          </div>
          <Fuentes ids={["reynoso-gram"]} />
        </div>
      )}
      {/* Mantiene el foco en la zona al cambiar de paso. */}
      <span className="sr-only" aria-live="polite">
        {terminada ? "Tinción terminada. Lee el resultado." : ""}
      </span>
    </div>
  );
}
