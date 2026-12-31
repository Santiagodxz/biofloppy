"use client";

import { PASOS_GRAM } from "@biofloppy/content";
import { useState } from "react";
import { Aviso, type Respuesta } from "@/features/laboratorio/partes";
import { Frasco, PASO, serie } from "@/features/tarjetas/trazos";
import { Boton } from "@/ui/Boton";
import { Escena } from "../Escena";
import { Mesa, Opciones, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

type Color = "violeta" | "nada" | "rosa";
const COLORES: readonly { valor: Color; texto: string; muestra: string }[] = [
  { valor: "violeta", texto: "Violeta", muestra: "#5b21b6" },
  { valor: "nada", texto: "Sin color", muestra: "#f3efe8" },
  { valor: "rosa", texto: "Rosada", muestra: "#e0447f" },
];
const PINTURA: Record<Color, string> = { violeta: "#5b21b6", nada: "#efeae2", rosa: "#e0447f" };

/** Cómo queda cada bacteria tras cada reactivo, y por qué. */
const ESTADOS: readonly { gruesa: Color; delgada: Color; porque: string; frasco: string }[] = [
  {
    gruesa: "violeta",
    delgada: "violeta",
    porque: "El cristal violeta entra en las dos y las pinta por igual.",
    frasco: "#6d28d9",
  },
  {
    gruesa: "violeta",
    delgada: "violeta",
    porque: "El lugol se une al colorante dentro de las dos. Fija el color, no lo cambia.",
    frasco: "#b45309",
  },
  {
    gruesa: "violeta",
    delgada: "nada",
    porque:
      "El alcohol cierra la pared gruesa con el color dentro. En la delgada, abre la membrana externa y el color se escapa.",
    frasco: "#cfe3ee",
  },
  {
    gruesa: "violeta",
    delgada: "rosa",
    porque: "La safranina pinta de rosado a la que quedó sin color. La violeta sigue violeta.",
    frasco: "#e11d6b",
  },
];

const tiempo = (s: number) => (s === 60 ? "1 minuto" : `${s} segundos`);

export function Tincion({ tema, alLograr }: PropsSimulador) {
  const [paso, setPaso] = useState(0);
  const [gruesa, setGruesa] = useState<Color | null>(null);
  const [delgada, setDelgada] = useState<Color | null>(null);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const estado = ESTADOS[paso];
  const reactivo = PASOS_GRAM[paso];
  const antes = ESTADOS[paso - 1];
  useMeta(paso === ESTADOS.length, alLograr);

  const aplicar = () => {
    if (!estado || !gruesa || !delgada) return;
    const bienG = gruesa === estado.gruesa;
    const bienD = delgada === estado.delgada;
    if (bienG && bienD) {
      setAviso({ tono: "bien", titulo: "Así quedan.", texto: estado.porque });
      setPaso(paso + 1);
      setGruesa(null);
      setDelgada(null);
      return;
    }
    // La que estaba bien se queda; la otra se vuelve a elegir.
    if (!bienG) setGruesa(null);
    if (!bienD) setDelgada(null);
    setAviso({
      tono: "mal",
      titulo: bienG || bienD ? "Una está bien." : "Ninguna queda así.",
      texto: `Piensa en lo que hace este reactivo: ${(reactivo?.descripcion ?? "").replace(/^./, (c) => c.toLowerCase())}`,
    });
  };
  const color = (k: "gruesa" | "delgada") => (antes ? PINTURA[antes[k]] : "#efeae2");
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox="0 0 200 130"
            className="absolute inset-0 size-full"
            role="img"
            aria-label={
              antes
                ? `La de pared gruesa se ve ${antes.gruesa === "nada" ? "sin color" : antes.gruesa}; la de pared delgada, ${antes.delgada === "nada" ? "sin color" : antes.delgada}`
                : "Dos bacterias sin teñir"
            }
          >
            <circle cx="78" cy="65" r="57" fill="#f8f5ef" stroke="#e8f1fb" strokeWidth="3" />
            {[
              [50, 44],
              [60, 40],
              [55, 52],
              [66, 49],
              [47, 55],
              [62, 59],
            ].map(([x = 0, y = 0]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="6"
                fill={color("gruesa")}
                stroke="#4a3b66"
                strokeWidth="1.6"
                style={PASO}
              />
            ))}
            {[
              [96, 74, 20],
              [84, 92, -28],
              [110, 92, 70],
            ].map(([x = 0, y = 0, giro = 0]) => (
              <rect
                key={x}
                x={x - 11}
                y={y - 4.4}
                width="22"
                height="8.8"
                rx="4.4"
                transform={`rotate(${giro} ${x} ${y})`}
                fill={color("delgada")}
                stroke="#4a3b66"
                strokeWidth=".7"
                style={PASO}
              />
            ))}
            <g fontSize="7" fontWeight="700" fill="#33264d" textAnchor="middle">
              <text x="66" y="30">
                Pared gruesa
              </text>
              <text x="76" y="112">
                Pared delgada
              </text>
            </g>
            {serie(4).map((i) => (
              <g key={i} style={{ ...PASO, opacity: i === paso ? 1 : i < paso ? 0.28 : 0.55 }}>
                <Frasco
                  x={159 + (i % 2) * 24}
                  y={33 + Math.floor(i / 2) * 56}
                  color={ESTADOS[i]?.frasco ?? "#fff"}
                  e={0.7}
                />
                {i === paso && (
                  <path
                    d={`M${151 + (i % 2) * 24} ${53 + Math.floor(i / 2) * 56}h16`}
                    stroke="#ffd400"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                )}
              </g>
            ))}
          </svg>
        </Escena>
      }
    >
      {reactivo && (
        <>
          <div>
            <p className="dato text-sm text-suave">
              Reactivo {paso + 1} de {ESTADOS.length}
            </p>
            <h3 className="mt-1 font-bold text-xl">{reactivo.reactivo}</h3>
            <p className="mt-1">{reactivo.descripcion}</p>
            <p className="mt-1 text-sm text-suave">Se deja {tiempo(reactivo.segundos)}.</p>
          </div>
          <Opciones
            nombre="La de pared gruesa quedará"
            opciones={COLORES}
            valor={gruesa}
            alElegir={setGruesa}
          />
          <Opciones
            nombre="La de pared delgada quedará"
            opciones={COLORES}
            valor={delgada}
            alElegir={setDelgada}
          />
          <Boton className="self-start" disabled={!gruesa || !delgada} onClick={aplicar}>
            Aplicar {reactivo.reactivo.toLowerCase()}
          </Boton>
        </>
      )}
      <Aviso respuesta={aviso} />
    </Mesa>
  );
}
