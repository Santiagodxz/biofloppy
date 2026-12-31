"use client";

import type { FiguraId, Tema } from "@biofloppy/content";
import { useState } from "react";
import { Aviso, type Respuesta } from "@/features/laboratorio/partes";
import { Dibujo } from "@/features/tarjetas/Dibujo";
import { Texto } from "@/ui/Texto";
import { Escena } from "./Escena";
import { Metas } from "./simuladores/partes";

interface Punto {
  nombre: string;
  pista: string;
  x: number;
  y: number;
}

/** Tocar en el dibujo lo que describe cada pista. Lo encontrado queda con su nombre. */
export function Senalar({
  figura,
  puntos,
  tema,
  alResolver,
}: {
  figura: FiguraId;
  puntos: readonly Punto[];
  tema: Tema;
  alResolver: () => void;
}) {
  const [turno, setTurno] = useState(0);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const [error, setError] = useState<{ i: number; n: number } | null>(null);
  const pedido = puntos[turno];

  const tocar = (i: number) => {
    const p = puntos[i];
    if (!pedido || !p) return;
    if (i !== turno) {
      setError({ i, n: (error?.n ?? 0) + 1 });
      setAviso({
        tono: "mal",
        titulo: i < turno ? `Ese es: ${p.nombre}.` : "Esa no es.",
        texto: "Lee otra vez la pista y busca en otra parte.",
      });
      return;
    }
    setError(null);
    setAviso({ tono: "bien", titulo: `${p.nombre}.`, texto: p.pista });
    setTurno(turno + 1);
    if (turno + 1 === puntos.length) alResolver();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10">
      <div>
        <Escena tema={tema}>
          <Dibujo id={figura} className="absolute inset-0 size-full" />
          {puntos.map((p, i) => {
            const hallado = i < turno;
            return (
              <button
                key={error?.i === i ? `${p.nombre}-${error.n}` : p.nombre}
                type="button"
                onClick={() => tocar(i)}
                aria-label={hallado ? p.nombre : `Zona ${i + 1} del dibujo`}
                className={`absolute grid size-11 place-items-center rounded-full ${
                  error?.i === i ? "zona-mal" : ""
                }`}
                style={{
                  left: `calc(${(p.x / 200) * 100}% - 1.375rem)`,
                  top: `calc(${(p.y / 130) * 100}% - 1.375rem)`,
                }}
              >
                <span
                  className={`size-7 rounded-full border-[3px] shadow-[0_0_0_2px_#0b0714b0] transition-colors ${
                    hallado
                      ? "border-[#5fe3bd] bg-[#5fe3bd]/35"
                      : error?.i === i
                        ? "border-[#ff8a97] bg-[#ff4d5e]/40"
                        : "border-white bg-[#0b0714]/45"
                  }`}
                />
              </button>
            );
          })}
        </Escena>
      </div>
      <div className="flex min-w-0 flex-col gap-5">
        {pedido && (
          <p
            key={turno}
            className="aparecer rounded-xl border-2 border-violeta bg-violeta/12 px-5 py-4 font-semibold text-lg"
          >
            <Texto>{pedido.pista}</Texto>
          </p>
        )}
        <Aviso respuesta={aviso} />
        <Metas
          metas={puntos.map((p, i) => ({
            texto: i < turno ? p.nombre : `Pista ${i + 1}`,
            hecha: i < turno,
          }))}
        />
      </div>
    </div>
  );
}
