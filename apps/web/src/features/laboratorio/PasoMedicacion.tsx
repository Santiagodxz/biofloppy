"use client";

import { CASO_ESTOMAGO } from "@biofloppy/content";
import { useState } from "react";
import { Boton } from "@/ui/Boton";
import { Texto } from "@/ui/Texto";
import { Aviso, CierreActividad, Consigna, type Respuesta } from "./partes";

const DIAS = Array.from({ length: CASO_ESTOMAGO.medicacion.espera.maximo }, (_, i) => i + 1);

/** Leer la historia, tocar el dato que altera la prueba y calcular la espera. */
export function PasoMedicacion({ alTerminar }: { alTerminar: (puntos: number) => void }) {
  const m = CASO_ESTOMAGO.medicacion;
  const [tocadas, setTocadas] = useState<readonly string[]>([]);
  const [aviso, setAviso] = useState<Respuesta | null>(null);
  const [dias, setDias] = useState(m.espera.hoy);
  const [fallos, setFallos] = useState(0);
  const [hecho, setHecho] = useState(false);
  const clave = m.historia.find((h) => h.clave);
  const hallada = !!clave && tocadas.includes(clave.texto);

  const tocar = (texto: string) => {
    const h = m.historia.find((x) => x.texto === texto);
    if (!h) return;
    setTocadas([...tocadas, texto]);
    if (!h.clave) setFallos(fallos + 1);
    setAviso({
      tono: h.clave ? "bien" : "mal",
      titulo: h.clave ? "Ese es." : "Ese dato no la altera.",
      texto: h.respuesta,
    });
  };
  const comprobar = () => {
    if (dias >= m.espera.minimo) {
      setHecho(true);
      return;
    }
    setFallos(fallos + 1);
    setAviso({ tono: "mal", titulo: `Con ${dias} no basta.`, texto: m.espera.corta });
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      <div className="hoja relative rounded-lg px-5 pt-5 pb-7 sm:px-8">
        <h2 className="mb-4 font-bold text-xl">Historia clínica</h2>
        <ul>
          {m.historia.map((h) => {
            const usada = tocadas.includes(h.texto);
            return (
              <li key={h.texto} className="border-linea border-b">
                <button
                  type="button"
                  disabled={usada || hallada}
                  onClick={() => tocar(h.texto)}
                  className={`min-h-14 w-full px-2 py-3 text-left transition-colors enabled:hover:bg-lugol/12 ${
                    usada && !h.clave ? "text-suave" : ""
                  }`}
                >
                  <span
                    className={
                      usada && h.clave
                        ? "rounded-sm bg-[#ffd873] px-1 py-0.5 font-semibold text-[#1c1230] [box-decoration-break:clone]"
                        : ""
                    }
                  >
                    <Texto>{h.texto}</Texto>
                  </span>
                  {usada && (
                    <span className="sr-only">{h.clave ? " (dato clave)" : " (revisado)"}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        {hecho ? (
          <CierreActividad actividad={m} alSeguir={() => alTerminar(fallos === 0 ? 1 : 0)}>
            <p className="mb-4">
              <strong>Al menos {m.espera.minimo} días.</strong> Es el mínimo recomendado antes de
              una prueba de aliento.
            </p>
          </CierreActividad>
        ) : hallada ? (
          <div>
            <Aviso respuesta={aviso} />
            <div className="aparecer mt-3">
              <label htmlFor="espera" className="block max-w-prose text-lg">
                {m.espera.pregunta}
              </label>
              <div aria-hidden="true" className="mt-5 grid max-w-md grid-cols-7 gap-1.5">
                {DIAS.map((dia) => (
                  <span
                    key={dia}
                    className={`dato grid h-9 place-items-center rounded text-sm transition-colors ${
                      dia <= dias ? "bg-accion text-white" : "bg-panel-alto text-suave"
                    }`}
                  >
                    {dia}
                  </span>
                ))}
              </div>
              <input
                id="espera"
                type="range"
                min={0}
                max={m.espera.maximo}
                value={dias}
                aria-valuetext={`${dias} días`}
                onChange={(e) => setDias(Number(e.target.value))}
                className="deslizador mt-4 w-full max-w-md"
              />
              <p className="dato mt-1 text-2xl">
                {dias} {dias === 1 ? "día" : "días"}
              </p>
              <Boton className="mt-4" onClick={comprobar}>
                Comprobar
              </Boton>
            </div>
          </div>
        ) : (
          <>
            <Consigna>{m.pregunta}</Consigna>
            <div className="mt-5">
              <Aviso respuesta={aviso} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
