"use client";

import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Aviso, type Respuesta } from "@/features/laboratorio/partes";
import { disperso, Globulo, PASO, serie, Tubo, useTintes } from "@/features/tarjetas/trazos";
import { Boton } from "@/ui/Boton";
import { useMovimientoReducido } from "@/ui/useMovimientoReducido";
import { Escena } from "../Escena";
import { Deslizador, Mesa, Metas, Opciones, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

/** Porcentaje de glóbulos rojos de cada persona. */
const PERSONAS = [44, 27, 40] as const;
const BASE = 112;
const ALTO = 82;

/** Hematocrito: girar el tubo y medir la columna roja. */
export function Centrifuga({ tema, alLograr }: PropsSimulador) {
  const [turno, setTurno] = useState(0);
  const [fase, setFase] = useState<"mezclada" | "girando" | "separada">("mezclada");
  const [marca, setMarca] = useState(70);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const [anemia, setAnemia] = useState(false);
  const quieto = useMovimientoReducido();
  const { t, u, defs } = useTintes();
  const valor = PERSONAS[turno];
  const visto = valor ?? PERSONAS[PERSONAS.length - 1] ?? 40;
  useMeta(anemia, alLograr);

  useEffect(() => {
    if (fase !== "girando") return;
    const r = setTimeout(() => setFase("separada"), quieto ? 200 : 1800);
    return () => clearTimeout(r);
  }, [fase, quieto]);

  const medir = () => {
    if (valor === undefined) return;
    if (Math.abs(marca - valor) > 2) {
      setAviso({
        tono: "mal",
        titulo: "Casi.",
        texto:
          marca > valor
            ? "La línea quedó por encima de los glóbulos rojos."
            : "La línea quedó por debajo del borde de los glóbulos rojos.",
      });
      return;
    }
    setAviso({
      tono: "bien",
      titulo: `Hematocrito: ${valor} %.`,
      texto: "Es la parte del tubo que ocupan los glóbulos rojos.",
    });
    setTurno(turno + 1);
    if (turno + 1 < PERSONAS.length) {
      setFase("mezclada");
      setMarca(70);
    }
  };
  const separada = fase === "separada";
  const rojo = (ALTO * visto) / 100;
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox="0 0 200 130"
            className="absolute inset-0 size-full"
            role="img"
            aria-label={
              separada
                ? "Tubo con el plasma arriba, una capa fina en medio y los glóbulos rojos abajo"
                : fase === "girando"
                  ? "La centrífuga gira"
                  : "Tubo con la sangre mezclada"
            }
          >
            {defs}
            <g transform="translate(58 65)">
              <circle r="46" fill="#a9b4c6" />
              <circle r="38" fill="#2a1a3d" stroke="#dbe4f0" strokeWidth="3" />
              <g className={fase === "girando" && !quieto ? "girar" : ""}>
                {serie(6).map((i) => (
                  <g key={i} transform={`rotate(${i * 60})`}>
                    <rect x="-4" y="-33" width="8" height="21" rx="4" fill="#5b4a80" />
                    {i % 3 === 0 && fase !== "mezclada" && (
                      <rect x="-2.6" y="-32" width="5.2" height="18" rx="2.6" fill={t("rojo")} />
                    )}
                  </g>
                ))}
                <circle r="9" fill="#d9cdf5" />
                <path d="M-5 0h10M0-5v10" stroke="#5b4a80" strokeWidth="1.6" />
              </g>
            </g>
            <g style={{ ...PASO, opacity: fase === "girando" ? 0.12 : 1 }}>
              <Tubo x={146} y={14} w={34} h={102} u={u}>
                <rect x="128" y={BASE - ALTO} width="36" height={ALTO + 10} fill="#c0141b" />
                <g style={{ ...PASO, opacity: separada ? 1 : 0 }}>
                  <rect x="128" y={BASE - ALTO} width="36" height={ALTO - rojo} fill="#f3c74f" />
                  <rect x="128" y={BASE - rojo - 2.4} width="36" height="2.4" fill="#fbf6ea" />
                  <rect x="128" y={BASE - rojo} width="36" height={rojo + 10} fill="#a3101a" />
                </g>
                {!separada &&
                  serie(24).map((i) => (
                    <Globulo
                      key={i}
                      x={131 + disperso(i, 1) * 30}
                      y={36 + disperso(i, 2) * 74}
                      r={3.6}
                      f={t("rojo")}
                    />
                  ))}
              </Tubo>
              {separada &&
                [0, 25, 50, 75, 100].map((k) => (
                  <g key={k}>
                    <path
                      d={`M164 ${BASE - (ALTO * k) / 100}h5`}
                      stroke="#d9cdf5"
                      strokeWidth="1.2"
                    />
                    <text x="172" y={BASE - (ALTO * k) / 100 + 2.4} fontSize="7" fill="#fff">
                      {k}
                    </text>
                  </g>
                ))}
              {separada && valor !== undefined && (
                <path
                  d={`M118 ${BASE - (ALTO * marca) / 100}h48`}
                  stroke="#5fe3bd"
                  strokeWidth="1.8"
                />
              )}
            </g>
          </svg>
        </Escena>
      }
    >
      {valor === undefined ? (
        !anemia && (
          <Opciones
            nombre="¿Quién podría tener anemia?"
            opciones={PERSONAS.map((_, i) => ({ valor: i, texto: `Persona ${i + 1}` }))}
            valor={null}
            alElegir={(i) => {
              const bien = PERSONAS[i] === Math.min(...PERSONAS);
              setAnemia(bien);
              setAviso(
                bien
                  ? {
                      tono: "bien",
                      titulo: "Sí.",
                      texto: "Tiene la columna roja más corta: menos glóbulos para llevar oxígeno.",
                    }
                  : {
                      tono: "mal",
                      titulo: "Compara las tres.",
                      texto: "En la anemia faltan glóbulos rojos. Busca la columna más corta.",
                    },
              );
            }}
          />
        )
      ) : separada ? (
        <>
          <Deslizador
            nombre="Lleva la línea al borde rojo"
            valor={marca}
            min={0}
            max={100}
            lectura={`${marca} %`}
            alCambiar={setMarca}
          />
          <Boton className="self-start" onClick={medir}>
            Anotar la medida
          </Boton>
        </>
      ) : (
        <>
          <p className="font-semibold">Tubo de la persona {turno + 1}</p>
          <Boton
            className="self-start"
            disabled={fase === "girando"}
            onClick={() => {
              setAviso(null);
              setFase("girando");
            }}
          >
            <RotateCw className="size-5" aria-hidden="true" />
            {fase === "girando" ? "Girando…" : "Centrifugar"}
          </Boton>
        </>
      )}
      <Aviso respuesta={aviso} />
      <Metas
        metas={PERSONAS.map((p, i) => ({
          texto: i < turno ? `Persona ${i + 1}: ${p} %` : `Persona ${i + 1}`,
          hecha: i < turno,
        }))}
      />
    </Mesa>
  );
}
