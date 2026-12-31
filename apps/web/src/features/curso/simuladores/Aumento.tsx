"use client";

import { Droplet } from "lucide-react";
import { useState } from "react";
import {
  Bacilo,
  Coco,
  coseno,
  disperso,
  Globulo,
  seno,
  serie,
  useTintes,
} from "@/features/tarjetas/trazos";
import { Escena } from "../Escena";
import { Lectura, Mesa, Metas, Opciones, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

const OBJETIVOS = [10, 40, 100] as const;
type Objetivo = (typeof OBJETIVOS)[number];

const PEDIDOS = [
  { objetivo: 10, texto: "Ubica dónde hay muestra en la lámina" },
  { objetivo: 40, texto: "Cuenta glóbulos blancos y rojos" },
  { objetivo: 100, texto: "Di qué forma tienen las bacterias" },
] as const;

/** Ancho del trozo de campo que se dibuja, en micrómetros. */
const ANCHO: Record<Objetivo, number> = { 10: 420, 40: 105, 100: 42 };

export function Aumento({ tema, alLograr }: PropsSimulador) {
  const [objetivo, setObjetivo] = useState<Objetivo | null>(null);
  const [aceite, setAceite] = useState(false);
  const [hechos, setHechos] = useState(0);
  const { t, u, defs } = useTintes();
  const pedido = PEDIDOS[hechos];
  const borroso = objetivo === 100 && !aceite;
  useMeta(hechos === PEDIDOS.length, alLograr);

  const mirar = (o: Objetivo, conAceite: boolean) => {
    setObjetivo(o);
    setAceite(conAceite);
    if (pedido?.objetivo === o && (o !== 100 || conAceite)) setHechos(hechos + 1);
  };
  const w = ANCHO[objetivo ?? 10];
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox={`${(-w * 100) / 116} ${(-w * 65) / 116} ${(w * 200) / 116} ${(w * 130) / 116}`}
            className="absolute inset-0 size-full"
            role="img"
            aria-label={
              objetivo
                ? `Campo a ${objetivo * 10} aumentos${borroso ? ", borroso" : ""}`
                : "Sin objetivo puesto"
            }
          >
            {defs}
            <clipPath id={u("campo")}>
              <circle r={w / 2} />
            </clipPath>
            <circle r={w / 2} fill={objetivo ? "#f6f1ea" : "#1a1130"} />
            {objetivo && (
              <g
                clipPath={`url(#${u("campo")})`}
                style={borroso ? { filter: "blur(9px)" } : undefined}
              >
                <ellipse rx="190" ry="120" cx="24" cy="12" fill="#e7bcd0" opacity=".45" />
                {serie(objetivo === 10 ? 260 : 60).map((i) => {
                  const q = Math.sqrt((i + 1.4) / 260) * 205;
                  const a = i * 2.39996;
                  return (
                    <Globulo
                      key={i}
                      x={coseno(a) * q + disperso(i, 1) * 9 + 8}
                      y={seno(a) * q * 0.74 + disperso(i, 2) * 9}
                      r={4}
                      f={t("rojo")}
                    />
                  );
                })}
                {[
                  [-4, -5],
                  [34, 22],
                  [-39, 26],
                  [90, -40],
                  [-110, -34],
                  [60, 80],
                ].map(([x = 0, y = 0]) => (
                  <g key={x}>
                    <circle
                      cx={x}
                      cy={y}
                      r="6.5"
                      fill="#dfe9f7"
                      stroke="#8fa8cc"
                      strokeWidth=".3"
                    />
                    <circle cx={x - 1.8} cy={y - 1} r="2.7" fill={t("violeta")} />
                    <circle cx={x + 1.8} cy={y + 1.2} r="2.5" fill={t("violeta")} />
                  </g>
                ))}
                {serie(26).map((i) => {
                  const x = -20 + disperso(i, 4) * 40;
                  const y = -17 + disperso(i, 5) * 34;
                  return i % 4 ? (
                    <Bacilo
                      key={i}
                      x={x}
                      y={y}
                      giro={disperso(i, 6) * 180}
                      l={2.4}
                      g={0.95}
                      f={t("rosa")}
                    />
                  ) : (
                    <Coco key={i} x={x} y={y} r={0.6} f={t("violeta")} />
                  );
                })}
              </g>
            )}
            <circle r={w / 2} fill="none" stroke="#d9cdf5" strokeWidth={w / 60} />
          </svg>
        </Escena>
      }
    >
      <Opciones
        nombre="Objetivo del revólver"
        opciones={OBJETIVOS.map((o) => ({ valor: o, texto: `${o}×` }))}
        valor={objetivo}
        alElegir={(o) => mirar(o, false)}
      />
      <button
        type="button"
        disabled={objetivo !== 100 || aceite}
        onClick={() => mirar(100, true)}
        className="flex min-h-12 items-center gap-2.5 self-start rounded-lg border-2 border-linea bg-panel px-4 font-semibold transition-colors enabled:hover:border-violeta disabled:opacity-50"
      >
        <Droplet className="size-5 text-lugol" aria-hidden="true" />
        {aceite ? "Aceite puesto" : "Poner una gota de aceite"}
      </button>
      <Lectura>
        {objetivo === null ? (
          "El ocular ya aumenta 10 veces. Elige un objetivo."
        ) : (
          <>
            <strong className="dato text-texto">
              10 × {objetivo} = {objetivo * 10} aumentos.
            </strong>{" "}
            {borroso
              ? "Se ve borroso: entre la lámina y la lente falta algo."
              : objetivo === 10
                ? "Se ve mucho terreno y poco detalle."
                : objetivo === 40
                  ? "Las células se distinguen; las bacterias son puntitos."
                  : "Ya se ven varillas y bolitas."}
          </>
        )}
      </Lectura>
      <Metas metas={PEDIDOS.map((p, i) => ({ texto: p.texto, hecha: i < hechos }))} />
    </Mesa>
  );
}
