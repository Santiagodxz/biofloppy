"use client";

import { CASO_ESTOMAGO } from "@biofloppy/content";
import { useEffect, useState } from "react";
import { Boton } from "@/ui/Boton";
import { PasoDecision } from "./PasoDecision";

/** Casete de ureasa rápida: se coloca la biopsia y el indicador vira. */
export function PasoUreasa({ alTerminar }: { alTerminar: (acierto: boolean) => void }) {
  const [fase, setFase] = useState<"vacio" | "reaccion" | "listo">("vacio");
  useEffect(() => {
    if (fase !== "reaccion") return;
    const t = setTimeout(() => setFase("listo"), 4200);
    return () => clearTimeout(t);
  }, [fase]);
  const puesta = fase !== "vacio";
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <figure>
        <svg viewBox="0 0 360 230" className="w-full" role="img" aria-labelledby="ureasa-titulo">
          <title id="ureasa-titulo">
            {fase === "vacio"
              ? "Casete de ureasa con el indicador amarillo"
              : fase === "reaccion"
                ? "El indicador está cambiando de color"
                : "Casete de ureasa con el indicador rosado"}
          </title>
          <rect
            x="14"
            y="18"
            width="332"
            height="194"
            rx="16"
            fill="#fff"
            stroke="var(--linea)"
            strokeWidth="2.5"
          />
          <path d="M14 66h332" stroke="var(--linea)" strokeWidth="2" />
          <text x="32" y="49" className="dato" fontSize="15" fill="var(--texto)">
            UREASA RÁPIDA
          </text>
          <text x="328" y="49" textAnchor="end" className="dato" fontSize="13" fill="var(--suave)">
            rojo de fenol
          </text>
          <circle cx="180" cy="139" r="58" fill="#f4eefb" stroke="var(--linea)" strokeWidth="2" />
          <circle
            cx="180"
            cy="139"
            r="48"
            style={{
              fill: puesta ? "#e11d6b" : "#f3c62f",
              transition: "fill 3.6s cubic-bezier(.5,0,.4,1) .4s",
            }}
          />
          <circle
            cx="180"
            cy="139"
            r="48"
            fill="none"
            stroke="#1c1230"
            strokeOpacity=".14"
            strokeWidth="6"
          />
          <g
            style={{
              opacity: puesta ? 1 : 0,
              transform: puesta ? "none" : "translateY(-46px)",
              transition: "all .5s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            <path
              d="M165 137c-3-11 9-18 18-14 11-4 20 5 16 14 4 10-6 17-15 14-10 4-20-4-19-14Z"
              fill="#e9a3ad"
              stroke="#b0606f"
              strokeWidth="2"
            />
            <path
              d="M174 135c5-4 9 2 14-2M173 143c6 1 10-3 16 0"
              stroke="#b0606f"
              strokeWidth="1.6"
              fill="none"
            />
          </g>
        </svg>
        <figcaption className="mt-2 text-sm text-suave">
          Ilustración. La reacción está acelerada: el tiempo real de lectura depende del fabricante.
        </figcaption>
      </figure>
      <div>
        {fase !== "listo" ? (
          <>
            <p className="max-w-prose text-lg">
              El casete contiene urea y un indicador de pH. Coloca un fragmento de biopsia en el
              pocillo y espera.
            </p>
            <Boton className="mt-5" disabled={puesta} onClick={() => setFase("reaccion")}>
              {puesta ? "Reaccionando…" : "Colocar la biopsia"}
            </Boton>
          </>
        ) : (
          <PasoDecision decision={CASO_ESTOMAGO.lecturaUreasa} alTerminar={alTerminar} />
        )}
      </div>
    </div>
  );
}
