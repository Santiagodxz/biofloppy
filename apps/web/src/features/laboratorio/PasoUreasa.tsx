"use client";

import { CASO_ESTOMAGO } from "@biofloppy/content";
import { useEffect, useState } from "react";
import { Ordenar } from "@/features/tarjetas/Ordenar";
import { Boton } from "@/ui/Boton";
import { CierreActividad, Consigna } from "./partes";

const BURBUJAS = Array.from({ length: 9 }, (_, i) => i);

/** Casete de ureasa rápida: se coloca la biopsia, vira el indicador y se explica por qué. */
export function PasoUreasa({ alTerminar }: { alTerminar: (puntos: number) => void }) {
  const [fase, setFase] = useState<"vacio" | "reaccion" | "listo">("vacio");
  const [primero, setPrimero] = useState<boolean | null>(null);
  useEffect(() => {
    if (fase !== "reaccion") return;
    const t = setTimeout(() => setFase("listo"), 4200);
    return () => clearTimeout(t);
  }, [fase]);
  const puesta = fase !== "vacio";
  const r = CASO_ESTOMAGO.reaccion;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <figure>
        <svg viewBox="0 0 360 250" className="w-full" role="img" aria-labelledby="ureasa-titulo">
          <title id="ureasa-titulo">
            {fase === "vacio"
              ? "Casete de ureasa con el indicador amarillo"
              : fase === "reaccion"
                ? "El indicador está cambiando de color"
                : "Casete de ureasa con el indicador rosado"}
          </title>
          <defs>
            <linearGradient id="plastico" x2=".3" y2="1">
              <stop stopColor="#ffffff" />
              <stop offset="1" stopColor="#ddd3ee" />
            </linearGradient>
            <radialGradient id="gel" cx=".38" cy=".3" r=".8">
              <stop stopColor="#fff" stopOpacity=".6" />
              <stop offset=".4" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#1c1230" stopOpacity=".3" />
            </radialGradient>
            <filter id="sombra" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dy="9" stdDeviation="9" floodColor="#2e1065" floodOpacity=".25" />
            </filter>
          </defs>
          <rect
            x="22"
            y="14"
            width="316"
            height="204"
            rx="20"
            fill="url(#plastico)"
            filter="url(#sombra)"
          />
          <rect
            x="22.8"
            y="14.8"
            width="314.4"
            height="202.4"
            rx="19.4"
            fill="none"
            stroke="#c6b8de"
            strokeWidth="1.6"
          />
          <path d="M22 60V34a20 20 0 0 1 20-20h276a20 20 0 0 1 20 20v26Z" fill="#5b21b6" />
          <text x="44" y="43" className="dato" fontSize="15" fill="#fff">
            UREASA RÁPIDA
          </text>
          <text x="316" y="43" textAnchor="end" className="dato" fontSize="13" fill="#ddd0ff">
            rojo de fenol
          </text>
          <circle cx="180" cy="138" r="64" fill="#cbbde2" />
          <circle cx="180" cy="135" r="62" fill="#f8f4ff" />
          <circle
            cx="180"
            cy="138"
            r="53"
            style={{
              fill: puesta ? "#e0196a" : "#f6c927",
              transition: "fill 3.6s cubic-bezier(.5,0,.4,1) .4s",
            }}
          />
          <circle cx="180" cy="138" r="53" fill="url(#gel)" />
          {fase === "reaccion" &&
            BURBUJAS.map((i) => (
              <circle
                key={i}
                cx={146 + ((i * 37) % 70)}
                cy={150 + ((i * 23) % 24)}
                r={1.8 + (i % 3)}
                fill="#fff"
                opacity=".7"
                className="burbuja"
                style={{ animationDelay: `${i * 0.24}s` }}
              />
            ))}
          <g
            style={{
              opacity: puesta ? 1 : 0,
              transform: puesta ? "none" : "translateY(-60px)",
              transition: "all .6s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            <ellipse cx="184" cy="152" rx="21" ry="8" fill="#5c0b2e" opacity=".35" />
            <path
              d="M160 138c-4-14 12-22 23-17 14-5 26 6 20 18 5 13-7 21-19 17-13 5-25-5-24-18Z"
              fill="#f0a9b2"
              stroke="#a34e60"
              strokeWidth="2"
            />
            <path
              d="M170 134c7-6 12 3 19-3M169 145c8 2 13-4 21 0M176 127c4-2 8-1 11 1"
              stroke="#a34e60"
              strokeWidth="1.7"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </svg>
        <figcaption className="mt-1 text-sm text-suave">
          Ilustración. La reacción está acelerada: el tiempo real de lectura depende del fabricante.
        </figcaption>
      </figure>
      <div>
        {fase !== "listo" ? (
          <>
            <Consigna>
              El casete contiene urea y un indicador de pH. Coloca un fragmento de biopsia en el
              pocillo y espera.
            </Consigna>
            <Boton className="mt-5" disabled={puesta} onClick={() => setFase("reaccion")}>
              {puesta ? "Reaccionando…" : "Colocar la biopsia"}
            </Boton>
          </>
        ) : (
          <div className="aparecer">
            <Consigna>{r.pregunta}</Consigna>
            <div className="mt-5 max-w-md">
              <Ordenar piezas={r.piezas} alResolver={setPrimero} />
            </div>
            {primero !== null && (
              <div className="mt-6">
                <CierreActividad actividad={r} alSeguir={() => alTerminar(primero ? 1 : 0)} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
