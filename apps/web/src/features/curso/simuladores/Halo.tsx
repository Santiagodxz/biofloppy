"use client";

import { useState } from "react";
import { Aviso, type Respuesta } from "@/features/laboratorio/partes";
import { Caja } from "@/features/tarjetas/trazos";
import { Boton } from "@/ui/Boton";
import { Escena } from "../Escena";
import { Deslizador, Mesa, Metas, Opciones, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

type Lectura = "Sensible" | "Intermedia" | "Resistente";
const LECTURAS: readonly Lectura[] = ["Sensible", "Intermedia", "Resistente"];

/** Diámetros en milímetros. Los cortes son inventados: no sirven para informar. */
const DISCOS = [
  { letra: "A", mm: 26, sensible: 30, resistente: 26, x: -24, y: -15 },
  { letra: "B", mm: 18, sensible: 15, resistente: 11, x: 25, y: -11 },
  { letra: "C", mm: 14, sensible: 17, resistente: 13, x: -1, y: 29 },
] as const;
const ESCALA = 1.24;
const leer = (d: (typeof DISCOS)[number]): Lectura =>
  d.mm >= d.sensible ? "Sensible" : d.mm <= d.resistente ? "Resistente" : "Intermedia";

/** Antibiograma por discos: medir y comparar con la tabla de cada antibiótico. */
export function Halo({ tema, alLograr }: PropsSimulador) {
  const [turno, setTurno] = useState(0);
  const [regla, setRegla] = useState(8);
  const [medido, setMedido] = useState(false);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const d = DISCOS[turno];
  useMeta(turno === DISCOS.length, alLograr);

  const medir = () => {
    if (!d) return;
    const cerca = Math.abs(regla - d.mm) <= 1;
    setMedido(cerca);
    if (cerca) setRegla(d.mm);
    setAviso(
      cerca
        ? { tono: "nota", titulo: `${d.mm} mm.`, texto: "Ahora compáralo con su tabla." }
        : {
            tono: "mal",
            titulo: "Todavía no.",
            texto:
              regla > d.mm
                ? "La regla se sale del halo. Ciérrala un poco."
                : "La regla no llega al borde del halo. Ábrela un poco.",
          },
    );
  };
  const elegir = (l: Lectura) => {
    if (!d) return;
    const buena = leer(d);
    if (l !== buena) {
      setAviso({
        tono: "mal",
        titulo: "Vuelve a la tabla.",
        texto: `El halo mide ${d.mm} mm. Es sensible desde ${d.sensible} y resistente hasta ${d.resistente}.`,
      });
      return;
    }
    setAviso({
      tono: "bien",
      titulo: `${d.letra}: ${buena.toLowerCase()}.`,
      texto:
        d.letra === "A"
          ? "Era el halo más grande, y aun así no llega a su corte."
          : d.letra === "B"
            ? "Es más pequeño que el de A, pero supera su propio corte."
            : "Cae entre los dos cortes.",
    });
    setTurno(turno + 1);
    setMedido(false);
    setRegla(8);
  };
  const medio = d ? (regla * ESCALA) / 2 : 0;
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox="0 0 200 130"
            className="absolute inset-0 size-full"
            role="img"
            aria-label="Placa con tres discos de antibiótico y un halo sin bacterias alrededor de cada uno"
          >
            <g transform="translate(100 65)">
              <Caja x={0} y={0} r={61} agar="#c9b98a">
                {DISCOS.map((k, i) => (
                  <g key={k.letra}>
                    <circle cx={k.x} cy={k.y} r={(k.mm * ESCALA) / 2} fill="#4a3420" />
                    <circle cx={k.x} cy={k.y} r={3 * ESCALA} fill="#fff" />
                    <text
                      x={k.x}
                      y={k.y + 1.9}
                      textAnchor="middle"
                      fontSize="5.4"
                      fontWeight="800"
                      fill="#1c1230"
                    >
                      {k.letra}
                    </text>
                    {i < turno && (
                      <circle
                        cx={k.x}
                        cy={k.y}
                        r={(k.mm * ESCALA) / 2 + 1.6}
                        fill="none"
                        stroke="#5fe3bd"
                        strokeWidth="1.4"
                      />
                    )}
                  </g>
                ))}
              </Caja>
              {d && (
                <g
                  transform={`translate(${d.x} ${d.y})`}
                  stroke="#ffe066"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                >
                  <path d={`M${-medio}-14v28M${medio}-14v28`} />
                  <path d={`M${-medio} 11h${medio * 2}`} />
                </g>
              )}
            </g>
          </svg>
        </Escena>
      }
    >
      {d && (
        <>
          <Deslizador
            nombre={`Regla sobre el disco ${d.letra}`}
            valor={regla}
            min={6}
            max={36}
            lectura={`${regla} mm`}
            alCambiar={(v) => {
              setRegla(v);
              setMedido(false);
            }}
          />
          {medido ? (
            <>
              <table className="w-full border-collapse text-left">
                <caption className="mb-2 text-left font-semibold">
                  Tabla del antibiótico {d.letra}
                </caption>
                <tbody>
                  {[
                    ["Sensible", `${d.sensible} mm o más`],
                    ["Intermedia", `de ${d.resistente + 1} a ${d.sensible - 1} mm`],
                    ["Resistente", `${d.resistente} mm o menos`],
                  ].map(([a, b]) => (
                    <tr key={a} className="border-linea border-t">
                      <th scope="row" className="py-2 font-normal">
                        {a}
                      </th>
                      <td className="dato py-2 text-right">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Opciones
                nombre="La bacteria es"
                opciones={LECTURAS.map((l) => ({ valor: l, texto: l }))}
                valor={null}
                alElegir={elegir}
              />
            </>
          ) : (
            <Boton className="self-start" onClick={medir}>
              Medir
            </Boton>
          )}
        </>
      )}
      <Aviso respuesta={aviso} />
      <Metas
        metas={DISCOS.map((k, i) => ({
          texto:
            i < turno ? `${k.letra}: ${k.mm} mm, ${leer(k).toLowerCase()}` : `Disco ${k.letra}`,
          hecha: i < turno,
        }))}
      />
    </Mesa>
  );
}
