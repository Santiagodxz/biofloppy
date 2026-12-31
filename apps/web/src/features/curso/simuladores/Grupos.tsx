"use client";

import { CircleCheck, Droplet } from "lucide-react";
import { useState } from "react";
import { Aviso, type Respuesta } from "@/features/laboratorio/partes";
import { coseno, Globulo, PASO, seno, serie, useTintes } from "@/features/tarjetas/trazos";
import { Boton } from "@/ui/Boton";
import { Escena } from "../Escena";
import { Mesa, Metas, Opciones, useMeta } from "./partes";
import type { PropsSimulador } from "./tipo";

type Suero = "A" | "B" | "Rh";
const SUEROS: readonly { id: Suero; color: string }[] = [
  { id: "A", color: "#4aa8ee" },
  { id: "B", color: "#ffd400" },
  { id: "Rh", color: "#c3b6d9" },
];
const PERSONAS: readonly (readonly Suero[])[] = [["A", "Rh"], [], ["A", "B", "Rh"]];
const BOLSAS: readonly (readonly Suero[])[] = [[], ["Rh"], ["A", "Rh"], ["B"], ["A", "B", "Rh"]];
const GRUPOS = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];

const nombre = (b: readonly Suero[]) =>
  `${b.filter((x) => x !== "Rh").join("") || "O"}${b.includes("Rh") ? "+" : "−"}`;
/** Solo se puede recibir lo que no traiga antígenos ajenos. */
const compatible = (bolsa: readonly Suero[], persona: readonly Suero[]) =>
  bolsa.every((x) => persona.includes(x));

/** Averiguar el grupo mezclando con sueros y elegir las bolsas. */
export function Grupos({ tema, alLograr }: PropsSimulador) {
  const [turno, setTurno] = useState(0);
  const [puestos, setPuestos] = useState<readonly Suero[]>([]);
  const [sabido, setSabido] = useState(false);
  const [bolsas, setBolsas] = useState<readonly string[]>([]);
  const [fijas, setFijas] = useState<readonly string[]>([]);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const { t, defs } = useTintes();
  const persona = PERSONAS[turno];
  useMeta(turno === PERSONAS.length, alLograr);

  const decirGrupo = (g: string) => {
    if (!persona) return;
    const bien = g === nombre(persona);
    setSabido(bien);
    setAviso(
      bien
        ? {
            tono: "bien",
            titulo: `Es ${g}.`,
            texto: "Ahora elige todas las bolsas que puede recibir.",
          }
        : {
            tono: "mal",
            titulo: `No es ${g}.`,
            texto:
              "Donde hay grumos, está ese antígeno. Sin grumos con anti-A ni anti-B, el grupo es O. El signo + lo da el anti-Rh.",
          },
    );
  };
  const comprobar = () => {
    if (!persona) return;
    const buenas = BOLSAS.filter((b) => compatible(b, persona)).map(nombre);
    const bien = bolsas.filter((b) => buenas.includes(b));
    const malas = bolsas.filter((b) => !buenas.includes(b));
    setFijas(bien);
    setBolsas(bien);
    if (malas.length) {
      setAviso({
        tono: "mal",
        titulo: `${malas.join(" y ")}: no.`,
        texto: `Trae un antígeno que esta persona no tiene, y sus defensas la atacarían. Las demás se quedan.`,
      });
      return;
    }
    if (bien.length < buenas.length) {
      setAviso({
        tono: "nota",
        titulo: "Faltan bolsas.",
        texto: "Las que elegiste sirven, pero hay más sin antígenos ajenos.",
      });
      return;
    }
    setAviso({
      tono: "bien",
      titulo: "Compatibles.",
      texto:
        buenas.length === 1
          ? "O− solo puede recibir O−. A cambio, su sangre no trae ninguno de estos antígenos."
          : buenas.length === BOLSAS.length
            ? "AB+ tiene los tres antígenos, así que ninguno le resulta ajeno."
            : "Ninguna de esas bolsas trae un antígeno ajeno.",
    });
    setTurno(turno + 1);
    setPuestos([]);
    setSabido(false);
    setBolsas([]);
    setFijas([]);
  };
  return (
    <Mesa
      escena={
        <Escena tema={tema}>
          <svg
            viewBox="0 0 200 130"
            className="absolute inset-0 size-full"
            role="img"
            aria-label={SUEROS.map((s) =>
              puestos.includes(s.id)
                ? `Con anti-${s.id}: ${persona?.includes(s.id) ? "hay grumos" : "sin grumos"}`
                : `Pozo de anti-${s.id} sin mezclar`,
            ).join(". ")}
          >
            {defs}
            <rect x="6" y="22" width="188" height="80" rx="9" fill="#f6f1ff" />
            {SUEROS.map((s, k) => {
              const x = 39 + k * 61;
              const mezclado = puestos.includes(s.id);
              const grumos = mezclado && (persona?.includes(s.id) ?? false);
              return (
                <g key={s.id}>
                  <circle cx={x} cy="60" r="27" fill="#fff" stroke="#c9bbe6" strokeWidth="1.6" />
                  <circle
                    cx={x}
                    cy="60"
                    r="23"
                    fill={mezclado ? (grumos ? s.color : "#d8303f") : "#d8303f"}
                    fillOpacity={mezclado ? (grumos ? 0.35 : 0.42) : 0.28}
                    style={PASO}
                  />
                  {serie(19).map((i) => {
                    const a = i * 2.39996;
                    const q = Math.sqrt(i + 0.4) * 4.9;
                    // Los grumos: tres montones apretados.
                    const m = i % 3;
                    const [cx, cy] = grumos
                      ? [
                          x + coseno(m * 2.1 + 0.6) * 11 + coseno(a) * 3.8,
                          60 + seno(m * 2.1 + 0.6) * 11 + seno(a) * 3.8,
                        ]
                      : [x + coseno(a) * q, 60 + seno(a) * q];
                    return (
                      <g
                        key={i}
                        style={{
                          ...PASO,
                          transform: `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`,
                        }}
                      >
                        <Globulo x={0} y={0} r={grumos ? 3.6 : 2.4} f={t("rojo")} />
                      </g>
                    );
                  })}
                  <text
                    x={x}
                    y="97"
                    textAnchor="middle"
                    fontSize="7.6"
                    fontWeight="700"
                    fill="#1c1230"
                  >
                    Anti-{s.id}
                  </text>
                  <text
                    x={x}
                    y="116"
                    textAnchor="middle"
                    fontSize="7.8"
                    fontWeight="700"
                    fill={grumos ? "#ffe066" : "#d9cdf5"}
                  >
                    {mezclado ? (grumos ? "Grumos" : "Sin grumos") : ""}
                  </text>
                </g>
              );
            })}
          </svg>
        </Escena>
      }
    >
      {persona && (
        <>
          <div>
            <p className="mb-2 font-semibold">
              Persona {turno + 1}: mezcla su sangre con cada suero
            </p>
            <div className="flex flex-wrap gap-2">
              {SUEROS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  disabled={puestos.includes(s.id)}
                  onClick={() => {
                    setPuestos([...puestos, s.id]);
                    setAviso(null);
                  }}
                  className="flex min-h-12 items-center gap-2 rounded-lg border-2 border-linea bg-panel px-4 font-semibold transition-colors enabled:hover:border-violeta disabled:opacity-55"
                >
                  <Droplet
                    className="size-5"
                    style={{ color: s.color, fill: s.color }}
                    aria-hidden="true"
                  />
                  Anti-{s.id}
                </button>
              ))}
            </div>
          </div>
          {puestos.length === SUEROS.length && !sabido && (
            <Opciones
              nombre="Su grupo es"
              opciones={GRUPOS.map((g) => ({ valor: g, texto: g }))}
              valor={null}
              alElegir={decirGrupo}
            />
          )}
          {sabido && (
            <fieldset>
              <legend className="mb-2 font-semibold">Bolsas que puede recibir</legend>
              <div className="flex flex-wrap gap-2">
                {BOLSAS.map(nombre).map((b) => {
                  const puesta = bolsas.includes(b);
                  const fija = fijas.includes(b);
                  return (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={puesta}
                      disabled={fija}
                      onClick={() =>
                        setBolsas(puesta ? bolsas.filter((x) => x !== b) : [...bolsas, b])
                      }
                      className={`flex min-h-12 items-center gap-2 rounded-lg border-2 px-4 font-semibold transition-colors ${
                        fija
                          ? "border-malaquita bg-malaquita/10"
                          : puesta
                            ? "border-violeta bg-violeta/14"
                            : "border-linea bg-panel hover:border-violeta"
                      }`}
                    >
                      {fija && (
                        <CircleCheck className="size-5 text-malaquita" aria-label="Correcta" />
                      )}
                      {b}
                    </button>
                  );
                })}
              </div>
              <Boton className="mt-4" disabled={bolsas.length === 0} onClick={comprobar}>
                Comprobar
              </Boton>
            </fieldset>
          )}
        </>
      )}
      <Aviso respuesta={aviso} />
      <Metas
        metas={PERSONAS.map((p, i) => ({
          texto: i < turno ? `Persona ${i + 1}: ${nombre(p)}` : `Persona ${i + 1}`,
          hecha: i < turno,
        }))}
      />
    </Mesa>
  );
}
