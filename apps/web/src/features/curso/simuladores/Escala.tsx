"use client";

import { useState } from "react";
import { disperso, serie, useTintes, Virus } from "@/features/tarjetas/trazos";
import { Escena } from "../Escena";
import { Deslizador, Lectura, Mesa, Metas, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

/** En micrómetros, con el virus en el origen. Se encuentra al llenar buena parte de la vista. */
const COSAS = [
  { nombre: "Cabello", medida: "unos 90 µm de ancho", tamano: 90 },
  { nombre: "Glóbulo rojo", medida: "unos 8 µm", tamano: 8 },
  { nombre: "Bacteria", medida: "unos 2 µm de largo", tamano: 2 },
  { nombre: "Virus", medida: "unos 100 nm, o 0,1 µm", tamano: 0.1 },
] as const;

/** De 220 µm a 0,3 µm de ancho, en pasos iguales a la vista. */
const anchoDe = (zoom: number) => 220 * (0.3 / 220) ** (zoom / 100);
const REGLAS = [50, 20, 10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05];
const escribir = (um: number) => (um >= 1 ? `${um} µm` : `${Math.round(um * 1000)} nm`);

export function Escala({ tema, alLograr }: PropsSimulador) {
  const [zoom, setZoom] = useState(0);
  const [vistas, setVistas] = useState<ReadonlySet<string>>(new Set(["Cabello"]));
  const { t, defs } = useTintes();
  const w = anchoDe(zoom);
  const actual = COSAS.find((c) => c.tamano > w * 0.24 && c.tamano < w * 1.5);
  const regla = REGLAS.find((r) => r <= w * 0.3) ?? 0.05;
  useMeta(vistas.size === COSAS.length, alLograr);

  const mover = (v: number) => {
    setZoom(v);
    const a = anchoDe(v);
    const cosa = COSAS.find((c) => c.tamano > a * 0.24 && c.tamano < a * 1.5);
    if (cosa && !vistas.has(cosa.nombre)) setVistas(new Set(vistas).add(cosa.nombre));
  };
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox={`${-w / 2} ${-w * 0.325} ${w} ${w * 0.65}`}
            className="absolute inset-0 size-full"
            role="img"
            aria-label={actual ? `${actual.nombre}, ${actual.medida}` : "Nada reconocible"}
          >
            {defs}
            <rect x="-96" y="-90" width="90" height="180" fill="#7a4d29" />
            {serie(46).map((i) => (
              <path
                key={i}
                d={`M${-96 + disperso(i, 1) * 88} ${-90 + i * 4}q${3 + disperso(i, 2) * 5} 2 ${8 + disperso(i, 3) * 12} -1`}
                stroke="#4d2d14"
                strokeWidth=".7"
                fill="none"
              />
            ))}
            <path d="M-6-90v180" stroke="#4d2d14" strokeWidth="1.4" />
            <circle cx="-1.2" cy="5.1" r="4" fill={t("rojo")} />
            <circle cx="-1.2" cy="5.1" r="1.9" fill="#7c0b12" opacity=".5" />
            <rect x="-1.2" y=".06" width="2" height="1" rx=".5" fill={t("rosa")} />
            <path
              d="M-.8 .3h1.1"
              stroke="#fff"
              strokeWidth=".09"
              strokeLinecap="round"
              opacity=".5"
            />
            {/* 100 nm con las puntas incluidas. */}
            <g transform="translate(0 -.01) scale(.0032)">
              <Virus x={0} y={0} r={10} f={t("verde")} punta="#5fe3bd" />
            </g>
          </svg>
          <div className="absolute inset-x-0 bottom-3 pl-4 text-sm">
            <span
              className="block h-1.5 border-white border-x-2 border-b-2"
              style={{ width: `${(regla / w) * 100}%` }}
            />
            <span className="dato mt-1 block text-white">{escribir(regla)}</span>
          </div>
        </Escena>
      }
    >
      <Deslizador
        nombre="Acercarse"
        valor={zoom}
        min={0}
        max={100}
        lectura={`Vista de ${w >= 10 ? Math.round(w) : w.toLocaleString("es", { maximumFractionDigits: 1 })} µm`}
        alCambiar={mover}
      />
      <Lectura>
        {actual ? (
          <>
            <strong className="text-texto">{actual.nombre}:</strong> {actual.medida}.
          </>
        ) : (
          "Sigue acercándote: hay algo más pequeño en el centro."
        )}
      </Lectura>
      <Metas metas={COSAS.map((c) => ({ texto: c.nombre, hecha: vistas.has(c.nombre) }))} />
    </Mesa>
  );
}
