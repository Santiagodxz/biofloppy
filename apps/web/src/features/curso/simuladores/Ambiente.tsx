"use client";

import { useState } from "react";
import { Bacilo, disperso, serie, Tubo, useTintes } from "@/features/tarjetas/trazos";
import { Escena } from "../Escena";
import { Deslizador, Lectura, Mesa, Metas, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

/** Los óptimos salen del manual citado; mínimos y máximos son valores para practicar. */
const CULTIVOS = [
  { letra: "A", nombre: "psicrófila", min: -4, opt: 15, max: 22, tinte: "azul" },
  { letra: "B", nombre: "mesófila", min: 9, opt: 37, max: 46, tinte: "verde" },
  { letra: "C", nombre: "termófila", min: 44, opt: 56, max: 70, tinte: "lugol" },
] as const;
type Cultivo = (typeof CULTIVOS)[number];

function ritmo(c: Cultivo, grados: number): number {
  if (grados <= c.min || grados >= c.max) return 0;
  return grados <= c.opt
    ? ((grados - c.min) / (c.opt - c.min)) ** 1.7
    : 1 - ((grados - c.opt) / (c.max - c.opt)) ** 2;
}
const estado = (c: Cultivo, g: number) => {
  if (g >= c.max) return "Se daña";
  if (g <= c.min) return "No crece";
  const r = ritmo(c, g);
  return r > 0.97 ? "Óptimo" : r > 0.5 ? "Crece bien" : "Crece lento";
};

export function Ambiente({ tema, alLograr }: PropsSimulador) {
  const [grados, setGrados] = useState(4);
  const [halladas, setHalladas] = useState<ReadonlySet<string>>(new Set());
  const { t, u, defs } = useTintes();
  useMeta(halladas.size === CULTIVOS.length, alLograr);
  const mover = (g: number) => {
    setGrados(g);
    const nuevas = CULTIVOS.filter((c) => ritmo(c, g) > 0.97 && !halladas.has(c.letra));
    if (nuevas.length) setHalladas(new Set([...halladas, ...nuevas.map((c) => c.letra)]));
  };
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox="0 0 200 130"
            className="absolute inset-0 size-full"
            role="img"
            aria-label={CULTIVOS.map((c) => `Cultivo ${c.letra}: ${estado(c, grados)}`).join(". ")}
          >
            {defs}
            <rect
              width="200"
              height="130"
              fill={grados > 37 ? "#ff5a2c" : "#4aa8ee"}
              opacity={Math.abs(grados - 37) / 130}
            />
            {CULTIVOS.map((c, k) => {
              const r = ritmo(c, grados);
              const x = 40 + k * 60;
              return (
                <g key={c.letra}>
                  <Tubo x={x} y={12} w={32} h={82} u={u}>
                    <path d={`M${x - 18} 26h36v80h-36z`} fill="#e9d9b0" opacity={0.22 + r * 0.6} />
                    {serie(4 + Math.round(r * 40)).map((i) => (
                      <Bacilo
                        key={i}
                        x={x - 13 + disperso(i, k + 1) * 26}
                        y={32 + disperso(i, k + 5) * 56}
                        giro={disperso(i, k + 9) * 180}
                        l={8}
                        g={3.8}
                        f={t(grados >= c.max ? "gris" : c.tinte)}
                      />
                    ))}
                  </Tubo>
                  <text
                    x={x}
                    y="109"
                    textAnchor="middle"
                    fontSize="8.4"
                    fontWeight="700"
                    fill="#fff"
                  >
                    Cultivo {c.letra}
                  </text>
                  <text
                    x={x}
                    y="121"
                    textAnchor="middle"
                    fontSize="7.4"
                    fontWeight="600"
                    fill={r > 0.97 ? "#8ff0d0" : grados >= c.max ? "#ffb3b3" : "#d9cdf5"}
                  >
                    {estado(c, grados)}
                  </text>
                </g>
              );
            })}
          </svg>
        </Escena>
      }
    >
      <Deslizador
        nombre="Temperatura de la incubadora"
        valor={grados}
        min={0}
        max={80}
        lectura={`${grados} °C`}
        alCambiar={mover}
      />
      <Lectura>
        {grados < 8
          ? "Es la temperatura de una nevera."
          : grados >= 35 && grados <= 39
            ? "Es la temperatura de tu cuerpo."
            : grados > 70
              ? "A esta temperatura las tres se dañan."
              : ""}
      </Lectura>
      <Metas
        metas={CULTIVOS.map((c) => ({
          texto: halladas.has(c.letra)
            ? `Cultivo ${c.letra}: es ${c.nombre}, óptimo cerca de ${c.opt} °C`
            : `Cultivo ${c.letra}: encuentra su óptimo`,
          hecha: halladas.has(c.letra),
        }))}
      />
    </Mesa>
  );
}
