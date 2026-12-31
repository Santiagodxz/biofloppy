"use client";

import { useState } from "react";
import { serie } from "@/features/tarjetas/trazos";
import { Escena } from "../Escena";
import { Deslizador, Lectura, Mesa, Metas, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

const ACIERTO = 0.9;

/** Cien personas y una prueba que acierta en 9 de cada 10, enfermas o sanas. */
export function Cien({ tema, alLograr }: PropsSimulador) {
  const [enfermos, setEnfermos] = useState(30);
  const [vistas, setVistas] = useState<ReadonlySet<number>>(new Set());
  const contar = (e: number) => {
    const ciertos = Math.round(e * ACIERTO);
    const falsos = Math.round((100 - e) * (1 - ACIERTO));
    return { ciertos, falsos, parte: ciertos / (ciertos + falsos) };
  };
  const { ciertos, falsos, parte } = contar(enfermos);
  const metas = [
    { texto: "Haz que 9 de cada 10 positivos sean ciertos", si: (p: number) => p >= 0.895 },
    {
      texto: "Haz que la mitad de los positivos sean falsos",
      si: (p: number) => p > 0.47 && p < 0.53,
    },
    { texto: "Haz que haya más falsos que ciertos", si: (p: number) => p < 0.45 },
  ];
  useMeta(vistas.size === metas.length, alLograr);
  const mover = (e: number) => {
    setEnfermos(e);
    const p = contar(e).parte;
    const nuevas = metas.flatMap((m, i) => (m.si(p) && !vistas.has(i) ? [i] : []));
    if (nuevas.length) setVistas(new Set([...vistas, ...nuevas]));
  };
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox="0 0 200 130"
            className="absolute inset-0 size-full"
            role="img"
            aria-label={`${enfermos} personas enfermas y ${100 - enfermos} sanas. Positivos ciertos: ${ciertos}. Positivos falsos: ${falsos}.`}
          >
            {serie(100).map((i) => {
              const x = 14.5 + (i % 20) * 9;
              const y = 19 + Math.floor(i / 20) * 19;
              const enfermo = i < enfermos;
              const positivo = enfermo ? i < ciertos : i >= 100 - falsos;
              const color = enfermo ? "#ff6b9a" : "#7cc8f7";
              return (
                <g key={i}>
                  {positivo && (
                    <rect
                      x={x - 4.2}
                      y={y - 8.6}
                      width="8.4"
                      height="16.4"
                      rx="2"
                      fill="#ffd400"
                      fillOpacity=".2"
                      stroke="#ffd400"
                      strokeWidth="1"
                    />
                  )}
                  <circle cx={x} cy={y - 4.4} r="2.5" fill={color} />
                  <path d={`M${x - 3} ${y + 5.6}v-2.6a3 3.6 0 0 1 6 0v2.6Z`} fill={color} />
                </g>
              );
            })}
            <g fontSize="7.4" fontWeight="600" fill="#fff">
              <circle cx="17" cy="117" r="3" fill="#ff6b9a" />
              <text x="23" y="119.6">
                Enferma
              </text>
              <circle cx="72" cy="117" r="3" fill="#7cc8f7" />
              <text x="78" y="119.6">
                Sana
              </text>
              <rect x="112" y="112.4" width="8" height="9" rx="2" fill="none" stroke="#ffd400" />
              <text x="124" y="119.6">
                Prueba positiva
              </text>
            </g>
          </svg>
        </Escena>
      }
    >
      <Deslizador
        nombre="Personas enfermas"
        valor={enfermos}
        min={2}
        max={60}
        lectura={`${enfermos} de 100`}
        alCambiar={mover}
      />
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-linea px-4 py-3">
          <dt className="text-sm text-suave">Positivos ciertos</dt>
          <dd className="dato text-2xl">{ciertos}</dd>
        </div>
        <div className="rounded-lg border border-linea px-4 py-3">
          <dt className="text-sm text-suave">Positivos falsos</dt>
          <dd className="dato text-2xl">{falsos}</dd>
        </div>
      </dl>
      <Lectura>
        Si la prueba da positiva, la probabilidad de estar enferma es{" "}
        <strong className="dato text-texto">{Math.round(parte * 100)} %</strong>.
      </Lectura>
      <Metas metas={metas.map((m, i) => ({ texto: m.texto, hecha: vistas.has(i) }))} />
    </Mesa>
  );
}
