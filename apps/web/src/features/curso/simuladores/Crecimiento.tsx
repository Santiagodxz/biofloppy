"use client";

import { RotateCcw, Timer } from "lucide-react";
import { useState } from "react";
import { coseno, disperso, seno, serie } from "@/features/tarjetas/trazos";
import { Boton } from "@/ui/Boton";
import { Escena } from "../Escena";
import { Lectura, Mesa, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

const MAX = 11;
const COLORES = ["#ff5f93", "#ff8db3", "#ff4d86"];
const reloj = (min: number) =>
  min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`;

/** Una bacteria que se duplica cada 20 minutos. */
export function Crecimiento({ tema, alLograr }: PropsSimulador) {
  const [pasos, setPasos] = useState(0);
  const cuantas = 2 ** pasos;
  useMeta(cuantas > 1000, alLograr);
  const radio = Math.max(1.05, 6 / Math.sqrt(1 + pasos * 0.9) - pasos * 0.12);
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox="0 0 200 130"
            className="absolute inset-0 size-full"
            role="img"
            aria-label={`${cuantas} bacterias`}
          >
            <circle cx="66" cy="65" r="58" fill="#efe3bf" />
            <circle cx="66" cy="65" r="58" fill="none" stroke="#fff" strokeWidth="2.4" />
            {serie(cuantas).map((i) => {
              const q = Math.sqrt((i + 0.5) / 2048) * 78 + (pasos < 3 ? i * 5 : 0);
              const a = i * 2.39996;
              return (
                <ellipse
                  key={i}
                  cx={66 + coseno(a) * Math.min(q, 55)}
                  cy={65 + seno(a) * Math.min(q, 55)}
                  rx={radio}
                  ry={radio * 0.62}
                  transform={`rotate(${disperso(i, 1) * 180} ${66 + coseno(a) * Math.min(q, 55)} ${65 + seno(a) * Math.min(q, 55)})`}
                  fill={COLORES[i % 3]}
                />
              );
            })}
            <path d="M136 14v98h58" stroke="#8f80ad" strokeWidth="1.4" fill="none" />
            {serie(pasos + 1).map((i) => (
              <rect
                key={i}
                x={138 + i * 4.8}
                y={112 - Math.max(0.7, (2 ** i / 2 ** MAX) * 96)}
                width="3.8"
                height={Math.max(0.7, (2 ** i / 2 ** MAX) * 96)}
                fill="#c4f07a"
              />
            ))}
            <text x="165" y="124" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#fff">
              Tiempo
            </text>
          </svg>
        </Escena>
      }
    >
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-linea px-4 py-3">
          <dt className="text-sm text-suave">Tiempo</dt>
          <dd className="dato text-2xl">{reloj(pasos * 20)}</dd>
        </div>
        <div className="rounded-lg border border-linea px-4 py-3">
          <dt className="text-sm text-suave">Bacterias</dt>
          <dd className="dato text-2xl">{cuantas.toLocaleString("es")}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-3">
        <Boton disabled={pasos >= MAX} onClick={() => setPasos(pasos + 1)}>
          <Timer className="size-5" aria-hidden="true" />
          Pasar 20 minutos
        </Boton>
        {pasos > 0 && (
          <Boton tono="texto" onClick={() => setPasos(0)}>
            <RotateCcw className="size-4.5" aria-hidden="true" />
            Empezar de nuevo
          </Boton>
        )}
      </div>
      <Lectura>
        {pasos === 0
          ? "Una sola célula en el centro de la caja."
          : pasos < 5
            ? `Cada una se partió en dos: de ${cuantas / 2} a ${cuantas}.`
            : cuantas > 1000
              ? `De ${(cuantas / 2).toLocaleString("es")} a ${cuantas.toLocaleString("es")} en los últimos 20 minutos.`
              : `Mira la gráfica: cada barra mide el doble que la anterior.`}
      </Lectura>
    </Mesa>
  );
}
