"use client";

import { CASO_ESTOMAGO } from "@biofloppy/content";
import { Check } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Boton } from "@/ui/Boton";
import { Aviso, CierreActividad, Consigna, type Respuesta } from "./partes";

const ICONO: Record<string, ReactNode> = {
  pinza: (
    <>
      <path d="M5 43C15 41 20 36 26 29" stroke="#8d86a3" strokeWidth="3.4" />
      <path d="M26 29l5-5" stroke="#5d5175" strokeWidth="5" />
      <path
        d="M31 24c-3-7 0-13 7-16 1 5-1 10-5 14M31 24c7 3 13 0 16-7-5-1-10 1-14 5"
        fill="#c8c2dc"
        stroke="#5d5175"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </>
  ),
  sonda: (
    <>
      <path
        d="M8 9c22-3 4 24 20 25 9 1 12-6 11-14"
        fill="none"
        stroke="#e0a043"
        strokeWidth="4.5"
      />
      <rect
        x="33"
        y="6"
        width="12"
        height="15"
        rx="3"
        fill="#f6e3bf"
        stroke="#8a5200"
        strokeWidth="1.6"
      />
    </>
  ),
  tubo: (
    <>
      <path d="M18 10h13v27a6.5 6.5 0 0 1-13 0Z" fill="#fff" stroke="#5d5175" strokeWidth="1.8" />
      <path d="M19 22h11v15a5.5 5.5 0 0 1-11 0Z" fill="#f0c95c" />
      <path d="M19 31h11v6a5.5 5.5 0 0 1-11 0Z" fill="#a3142f" />
      <rect x="16" y="6" width="17" height="7" rx="2" fill="#b8174f" />
    </>
  ),
};

/** Dónde queda cada sitio sobre el dibujo, en porcentaje. */
const LUGAR: Record<string, [x: number, y: number]> = { cuerpo: [66, 38], antro: [39, 72] };

/** Endoscopia: se elige el instrumento y se toca dónde tomar cada biopsia. */
export function PasoMuestra({ alTerminar }: { alTerminar: (puntos: number) => void }) {
  const m = CASO_ESTOMAGO.muestra;
  const [instrumento, setInstrumento] = useState<string | null>(null);
  const [tomas, setTomas] = useState<readonly string[]>([]);
  const [fallos, setFallos] = useState(0);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const [hecho, setHecho] = useState(false);
  const lista = m.instrumentos.find((i) => i.id === instrumento)?.acierto ?? false;

  const elegir = (id: string) => {
    const i = m.instrumentos.find((x) => x.id === id);
    if (!i) return;
    setInstrumento(id);
    if (!i.acierto) setFallos(fallos + 1);
    setAviso({
      tono: i.acierto ? "bien" : "mal",
      titulo: i.acierto ? "Bien elegida." : "Con eso no.",
      texto: i.respuesta + (i.acierto ? " Toca en el estómago dónde tomarla." : ""),
    });
  };
  const tomar = (id: string) => {
    setTomas([...tomas, id]);
    setAviso({
      tono: "nota",
      titulo: "Biopsia tomada.",
      texto: "Puedes tomar otra o enviar lo que tienes.",
    });
  };
  const enviar = () => {
    if (tomas.length === m.sitios.length) {
      setHecho(true);
      return;
    }
    setFallos(fallos + 1);
    setAviso({ tono: "mal", titulo: "Aún no.", texto: m.incompleta });
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      <div className="lamina relative overflow-hidden bg-[#160b26]">
        <Estomago tomas={tomas} />
        {m.sitios.map((s) => {
          const [x, y] = LUGAR[s.id] ?? [50, 50];
          const tomada = tomas.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              disabled={!lista || tomada || hecho}
              onClick={() => tomar(s.id)}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-white"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span
                className={`grid size-14 place-items-center rounded-full border-3 transition-[transform,background-color,border-color] group-enabled:group-hover:scale-110 ${
                  tomada
                    ? "border-[#34d3a6] bg-[#0b6b52]/85"
                    : lista
                      ? "border-white bg-white/20"
                      : "border-white/45 border-dashed"
                }`}
              >
                {tomada && <Check className="size-6" aria-hidden="true" />}
              </span>
              <span className="rounded bg-[#160b26]/85 px-2 py-0.5 font-semibold text-sm">
                {s.nombre}
                {tomada && <span className="sr-only"> (tomada)</span>}
              </span>
            </button>
          );
        })}
      </div>
      <div>
        {hecho ? (
          <CierreActividad actividad={m} alSeguir={() => alTerminar(fallos === 0 ? 1 : 0)} />
        ) : (
          <>
            <Consigna>{m.pregunta}</Consigna>
            <ul className="mt-5 grid grid-cols-3 gap-2.5">
              {m.instrumentos.map((i) => (
                <li key={i.id} className="flex">
                  <button
                    type="button"
                    aria-pressed={instrumento === i.id}
                    disabled={lista}
                    onClick={() => elegir(i.id)}
                    className="flex min-h-28 w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-linea bg-panel px-2 py-3 text-center font-semibold text-[0.94rem] leading-tight transition-colors enabled:hover:border-violeta disabled:opacity-55 aria-pressed:border-violeta aria-pressed:bg-violeta/8 aria-pressed:opacity-100"
                  >
                    <svg
                      viewBox="0 0 48 48"
                      className="size-12"
                      fill="none"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      {ICONO[i.id]}
                    </svg>
                    {i.nombre}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Aviso respuesta={aviso} />
            </div>
            <Boton className="mt-2" disabled={tomas.length === 0} onClick={enviar}>
              Enviar {tomas.length || ""} {tomas.length === 1 ? "biopsia" : "biopsias"}
            </Boton>
          </>
        )}
      </div>
    </div>
  );
}

const PLIEGUES = Array.from({ length: 11 }, (_, i) => i);
const CONTORNO =
  "M196 6c3 34-6 52-1 74 12-38 48-66 94-58 62 11 82 84 58 148-22 58-84 96-150 96-38 0-62-20-98-14-22 4-34 16-38 36l-42-8c4-40 30-66 72-68 38-2 56 14 88 10 34-4 48-34 44-74-5-50-32-84-37-142Z";

/** El estómago por dentro, con los pliegues, el endoscopio y la úlcera duodenal. */
function Estomago({ tomas }: { tomas: readonly string[] }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className="block w-full"
      role="img"
      aria-labelledby="titulo-estomago"
    >
      <title id="titulo-estomago">
        {`Estómago con el endoscopio dentro. ${tomas.length} biopsias tomadas.`}
      </title>
      <defs>
        <radialGradient id="mucosa" cx=".62" cy=".32" r=".85">
          <stop stopColor="#ffb0a8" />
          <stop offset=".5" stopColor="#e0607a" />
          <stop offset="1" stopColor="#6e1739" />
        </radialGradient>
        <clipPath id="dentro">
          <path d={CONTORNO} />
        </clipPath>
        <filter id="blando">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <path d={CONTORNO} fill="#3a0d28" transform="translate(4 8)" filter="url(#blando)" />
      <path d={CONTORNO} fill="url(#mucosa)" stroke="#ffd0cc" strokeWidth="4" />
      <g clipPath="url(#dentro)" fill="none" strokeLinecap="round">
        {PLIEGUES.map((i) => (
          <g key={i} transform={`translate(${i * 21 - 70} ${i * 3 - 22})`}>
            <path
              d="M205 40c26 44 40 92 12 142s-60 62-104 66"
              stroke="#7d1b41"
              strokeWidth="9"
              opacity=".34"
            />
            <path
              d="M201 40c26 44 40 92 12 142s-60 62-104 66"
              stroke="#ffc9bf"
              strokeWidth="3"
              opacity=".38"
            />
          </g>
        ))}
        <ellipse
          cx="292"
          cy="62"
          rx="36"
          ry="17"
          fill="#fff"
          opacity=".2"
          transform="rotate(28 292 62)"
          filter="url(#blando)"
        />
      </g>
      <g>
        <circle cx="48" cy="250" r="12" fill="#fff1cf" stroke="#a3142f" strokeWidth="5" />
        <path d="M44 249c3-3 6 2 9-1" stroke="#c98a5a" strokeWidth="2" fill="none" />
        <text x="72" y="284" fill="#f3eefb" fontSize="13">
          úlcera duodenal
        </text>
        <path d="M58 260l12 15" stroke="#f3eefb" strokeWidth="1.4" />
      </g>
      <path
        d="M194-6c4 38-4 60 12 82 10 14 22 14 32 22"
        fill="none"
        stroke="#0d0918"
        strokeWidth="19"
        strokeLinecap="round"
      />
      <path
        d="M194-6c4 38-4 60 12 82 10 14 22 14 32 22"
        fill="none"
        stroke="#3d3654"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path d="M192-6c4 38-4 60 12 80" fill="none" stroke="#8d86a3" strokeWidth="2.4" />
      <circle cx="240" cy="99" r="8" fill="#fff6d8" />
      <path d="M244 100l96-22-22 76Z" fill="#fff6d8" opacity=".16" />
    </svg>
  );
}
