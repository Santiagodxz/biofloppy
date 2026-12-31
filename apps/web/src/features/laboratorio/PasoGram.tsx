"use client";

import { CASO_ESTOMAGO, PASOS_GRAM } from "@biofloppy/content";
import { Check, Droplets, Timer } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Boton } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { barajar } from "./barajar";
import { CampoMicroscopio, type Etapa } from "./CampoMicroscopio";
import { Aviso, CierreActividad, Consigna, type Respuesta } from "./partes";

const TINTE: Record<string, string> = {
  "cristal-violeta": "#5b21b6",
  lugol: "#b45309",
  "alcohol-acetona": "#cfe3ee",
  safranina: "#d6245f",
};
/** Cómo queda el extendido a simple vista tras cada paso. */
const EXTENDIDO = ["#d8cfe4", "#6b2fb3", "#43206f", "#a58fc4", "#b2477f"] as const;

/** Por qué cada orden equivocado arruina la tinción. */
const FALLO: Record<string, string> = {
  "cristal-violeta": "El colorante primario ya está puesto. Repetirlo no separa los dos grupos.",
  lugol: "El lugol necesita cristal violeta en la célula para formar el complejo.",
  "alcohol-acetona": "Todavía no se ha formado el complejo que el alcohol debe poner a prueba.",
  safranina: "El contraste va al final: solo sirve cuando las gramnegativas ya están incoloras.",
};
/** "60" pasa a "1 minuto". */
const tiempo = (s: number) =>
  s < 60 ? `${s} segundos` : s === 60 ? "1 minuto" : `${s / 60} minutos`;
/** Posición del micrométrico en la que la imagen queda nítida. */
const FOCO = 64;

/** Teñir la lámina, enfocarla y describir lo que se ve. */
export function PasoGram({ alTerminar }: { alTerminar: (puntos: number) => void }) {
  const [etapa, setEtapa] = useState<Etapa>(0);
  const [aplicando, setAplicando] = useState(false);
  const [falta, setFalta] = useState<Respuesta | null>(null);
  const [errores, setErrores] = useState(0);
  const [foco, setFoco] = useState(18);
  const [leida, setLeida] = useState<boolean | null>(null);
  const frascos = useMemo(() => barajar(PASOS_GRAM, "frascos-gram"), []);
  const siguiente = PASOS_GRAM[etapa];
  const ultimo = PASOS_GRAM[etapa - 1];
  const terminada = etapa === 4 && !aplicando;
  const [enfocada, setEnfocada] = useState(false);
  const desenfoque = terminada && !enfocada ? Math.abs(foco - FOCO) / 7 : 0;

  useEffect(() => {
    if (!aplicando || !ultimo) return;
    const t = setTimeout(() => setAplicando(false), Math.max(900, ultimo.segundos * 40));
    return () => clearTimeout(t);
  }, [aplicando, ultimo]);

  const usar = (id: string) => {
    if (id === siguiente?.id) {
      setFalta(null);
      setEtapa((e) => (e + 1) as Etapa);
      setAplicando(true);
    } else {
      setErrores((n) => n + 1);
      setFalta({ tono: "mal", titulo: "Ese paso no toca ahora.", texto: FALLO[id] ?? "" });
    }
  };

  const campos = (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <CampoMicroscopio
          tipo="muestra"
          etapa={etapa}
          desenfoque={desenfoque}
          etiqueta={`Muestra, bacilos curvos. Color: ${ultimo?.efectoNegativo ?? "sin teñir"}`}
        />
        <CampoMicroscopio
          tipo="control"
          etapa={etapa}
          desenfoque={desenfoque}
          etiqueta={`Control grampositivo, cocos en racimo. Color: ${ultimo?.efectoPositivo ?? "sin teñir"}`}
        />
      </div>
      <p className="mt-3 text-sm text-suave">
        Ilustración, no micrografía. En la práctica se observa con objetivo de inmersión de 100×.
      </p>
    </div>
  );

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
      {campos}
      {!terminada ? (
        <div>
          <Consigna>
            Tiñe la lámina. Lee qué hace cada reactivo, decide cuál va primero y viértelos en orden.
            Entre uno y otro se lava con agua.
          </Consigna>
          <Cubeta tinte={aplicando && ultimo ? (TINTE[ultimo.id] ?? null) : null} etapa={etapa} />
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {frascos.map((f) => {
              const usado = PASOS_GRAM.findIndex((p) => p.id === f.id) < etapa;
              return (
                <li key={f.id} className="flex">
                  <button
                    type="button"
                    disabled={aplicando || usado}
                    onClick={() => usar(f.id)}
                    className={`flex w-full items-center gap-3.5 rounded-lg border-2 px-3.5 py-3 text-left transition-colors ${
                      usado
                        ? "border-malaquita bg-malaquita/10"
                        : "border-linea bg-panel enabled:hover:border-violeta"
                    }`}
                  >
                    <Frasco tinte={TINTE[f.id] ?? "#ccc"} />
                    <span className="flex-1">
                      <span className="flex items-center justify-between gap-2 font-semibold">
                        {f.reactivo}
                        {usado && (
                          <Check className="size-5 shrink-0 text-malaquita" aria-label="Aplicado" />
                        )}
                      </span>
                      <span className="block text-[0.92rem]">
                        <span className="mt-0.5 block text-suave leading-snug">
                          {f.descripcion}
                        </span>
                        <span className="mt-1.5 flex items-center gap-1.5 font-semibold text-metileno">
                          <Timer className="size-4" aria-hidden="true" />
                          Dejar {tiempo(f.segundos)}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 min-h-24">
            {falta ? (
              <Aviso respuesta={falta} />
            ) : (
              <div aria-live="polite" className="max-w-prose">
                {ultimo && (
                  <p>
                    <strong>{ultimo.reactivo}. </strong>
                    {ultimo.funcion}.{" "}
                    <span className="dato text-sm text-suave">
                      {aplicando
                        ? `Actúa ${tiempo(ultimo.segundos)}, aquí acelerado`
                        : `Actuó ${tiempo(ultimo.segundos)}`}
                    </span>
                    {!aplicando && (
                      <span className="mt-1 flex items-center gap-2 text-metileno">
                        <Droplets className="size-4" aria-hidden="true" /> Lavado con agua
                      </span>
                    )}
                  </p>
                )}
              </div>
            )}
          </div>
          <Fuentes ids={["reynoso-gram"]} />
        </div>
      ) : !enfocada ? (
        <div className="aparecer">
          <label htmlFor="micrometrico" className="block max-w-prose text-lg">
            Tinción terminada. Mueve el micrométrico hasta que veas las bacterias nítidas.
          </label>
          <input
            id="micrometrico"
            type="range"
            min={0}
            max={100}
            value={foco}
            aria-valuetext={
              desenfoque < 0.6 ? "Nítido" : desenfoque < 2.5 ? "Casi nítido" : "Borroso"
            }
            onChange={(e) => setFoco(Number(e.target.value))}
            className="deslizador mt-6 w-full max-w-md"
          />
          <p aria-hidden="true" className="mt-2 text-suave">
            {desenfoque < 0.6 ? "Nítido" : desenfoque < 2.5 ? "Casi" : "Borroso"}
          </p>
          <Boton className="mt-5" disabled={desenfoque >= 0.6} onClick={() => setEnfocada(true)}>
            Leer la lámina
          </Boton>
        </div>
      ) : leida === null ? (
        <Descripcion alResolver={setLeida} />
      ) : (
        <CierreActividad
          actividad={CASO_ESTOMAGO.lecturaGram}
          alSeguir={() => alTerminar((errores === 0 ? 1 : 0) + (leida ? 1 : 0))}
        />
      )}
    </div>
  );
}

/** Se completa la descripción campo por campo, como en un registro de laboratorio. */
function Descripcion({ alResolver }: { alResolver: (alPrimero: boolean) => void }) {
  const l = CASO_ESTOMAGO.lecturaGram;
  const [elegido, setElegido] = useState<Record<string, string>>({});
  const [revisado, setRevisado] = useState<Record<string, string>>({});
  const [intentos, setIntentos] = useState(0);
  const completo = l.campos.every((c) => elegido[c.id]);
  const comprobar = () => {
    const mal: Record<string, string> = {};
    for (const c of l.campos) {
      const o = c.opciones.find((x) => x.texto === elegido[c.id]);
      if (!o?.correcta) mal[c.id] = o?.porque ?? "";
    }
    setIntentos(intentos + 1);
    setRevisado(mal);
    if (!Object.keys(mal).length) alResolver(intentos === 0);
  };
  return (
    <div className="aparecer">
      <Consigna>{l.pregunta}</Consigna>
      <div className="mt-5 flex flex-col gap-4">
        {l.campos.map((c) => (
          <fieldset key={c.id}>
            <legend className="mb-1.5 font-semibold">{c.nombre}</legend>
            <div className="flex w-fit max-w-full flex-wrap overflow-hidden rounded-lg border-2 border-linea bg-panel">
              {barajar(c.opciones, c.id).map((o) => (
                <label
                  key={o.texto}
                  className="flex min-h-12 cursor-pointer items-center px-5 font-semibold transition-colors has-checked:bg-accion has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-metileno"
                >
                  <input
                    type="radio"
                    name={c.id}
                    className="sr-only"
                    checked={elegido[c.id] === o.texto}
                    onChange={() => {
                      setElegido({ ...elegido, [c.id]: o.texto });
                      const { [c.id]: _, ...resto } = revisado;
                      setRevisado(resto);
                    }}
                  />
                  {o.texto}
                </label>
              ))}
            </div>
            <p aria-live="polite" className="mt-1 max-w-prose text-safranina text-sm">
              {revisado[c.id]}
            </p>
          </fieldset>
        ))}
      </div>
      <Boton className="mt-5" disabled={!completo} onClick={comprobar}>
        Anotar lectura
      </Boton>
    </div>
  );
}

function Frasco({ tinte }: { tinte: string }) {
  return (
    <svg viewBox="0 0 40 62" className="h-16 shrink-0" aria-hidden="true">
      <rect x="13" y="1" width="14" height="13" rx="3" fill="#2b1e47" />
      <path
        d="M12 14h16c8 5 9 10 9 17v23c0 5-2 7-7 7H10c-5 0-7-2-7-7V31c0-7 1-12 9-17Z"
        fill="#fff"
        stroke="#8f80b0"
        strokeWidth="1.6"
      />
      <path d="M5 32h30v22c0 4-1 5-5 5H10c-4 0-5-1-5-5Z" fill={tinte} />
      <rect x="9" y="38" width="22" height="13" rx="1.5" fill="#fff" opacity=".9" />
      <path d="M12 42h16M12 46h10" stroke="#8f80b0" strokeWidth="1.4" />
      <path d="M8 24v31" stroke="#fff" strokeWidth="2.4" opacity=".55" strokeLinecap="round" />
    </svg>
  );
}

/** La lámina sobre la cubeta. El reactivo cae encima y tiñe el extendido. */
function Cubeta({ tinte, etapa }: { tinte: string | null; etapa: Etapa }) {
  return (
    <svg viewBox="0 0 420 104" className="mt-4 w-full max-w-lg" aria-hidden="true">
      <path d="M20 66h380l-16 34H36Z" fill="#d9cfea" />
      <path d="M20 66h380l-3 7H23Z" fill="#b9abd2" />
      {tinte && (
        <g className="gotas" fill={tinte} stroke="#1c1230" strokeOpacity=".15">
          {[176, 212, 248].map((x, i) => (
            <path
              key={x}
              d={`M${x} 0c5 8 7 11 7 15a7 7 0 0 1-14 0c0-4 2-7 7-15Z`}
              style={{ animationDelay: `${i * 0.16}s` }}
            />
          ))}
        </g>
      )}
      <rect x="58" y="50" width="304" height="13" rx="2" fill="#f4faff" stroke="#9db4c9" />
      <rect x="58" y="50" width="58" height="13" rx="2" fill="#c9bde0" />
      <rect
        x="152"
        y="46"
        width="124"
        height="6"
        rx="3"
        style={{ fill: EXTENDIDO[etapa], transition: "fill 1s" }}
      />
      {tinte && <rect x="140" y="42" width="150" height="8" rx="4" fill={tinte} opacity=".7" />}
    </svg>
  );
}
