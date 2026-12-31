"use client";

import type { Pregunta } from "@biofloppy/content";
import { NOMBRE_TEMA } from "@biofloppy/content";
import type { NuevoEvento, Valoracion } from "@biofloppy/learning";
import { CircleCheck, CircleX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { barajar } from "@/features/laboratorio/barajar";
import { useEstadoProgreso } from "@/features/progreso/progreso";
import { Boton } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";

const VALORES: { id: Valoracion; texto: string }[] = [
  { id: "dificil", texto: "Me costó" },
  { id: "bien", texto: "Bien" },
  { id: "facil", texto: "Muy fácil" },
];

/** Serie de preguntas. Cada respuesta se guarda y programa su siguiente repaso. */
export function Preguntas({
  preguntas,
  alTerminar,
}: {
  preguntas: readonly Pregunta[];
  alTerminar: (aciertos: number) => void;
}) {
  const registrar = useEstadoProgreso((s) => s.registrar);
  const [indice, setIndice] = useState(0);
  const [elegida, setElegida] = useState<string | null>(null);
  const aciertos = useRef(0);
  const enunciado = useRef<HTMLHeadingElement>(null);
  const [serie] = useState(() => String(Math.random()));
  const p = preguntas[indice];
  const opciones = useMemo(() => (p ? barajar(p.opciones, p.id + serie) : []), [p, serie]);

  // El foco pasa a cada pregunta nueva.
  useEffect(() => {
    if (indice > 0) enunciado.current?.focus();
  }, [indice]);

  useEffect(() => {
    if (elegida) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const o = opciones[Number(e.key) - 1];
      if (o) setElegida(o.texto);
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [opciones, elegida]);

  if (!p) return null;
  const respuesta = opciones.find((o) => o.texto === elegida);
  const correcta = opciones.find((o) => o.correcta);

  const seguir = (valoracion: Valoracion) => {
    const acierto = respuesta?.correcta ?? false;
    if (acierto) aciertos.current++;
    const evento: NuevoEvento = {
      tipo: "respuesta",
      preguntaId: p.id,
      tema: p.tema,
      canal: p.canal,
      acierto,
      valoracion,
    };
    void registrar([evento]);
    setElegida(null);
    if (indice + 1 < preguntas.length) setIndice(indice + 1);
    else alTerminar(aciertos.current);
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm text-suave">
        <span>{NOMBRE_TEMA[p.tema]}</span>
        <span className="dato">
          {indice + 1} de {preguntas.length}
        </span>
      </div>
      <h2
        ref={enunciado}
        tabIndex={-1}
        className="mt-3 text-2xl font-bold outline-none sm:text-[1.7rem]"
      >
        <Texto>{p.enunciado}</Texto>
      </h2>
      <ol className="mt-6 flex flex-col gap-2.5">
        {opciones.map((o, i) => {
          const marca = !respuesta
            ? "border-linea bg-panel hover:border-violeta"
            : o.correcta
              ? "border-malaquita bg-malaquita/8"
              : o === respuesta
                ? "border-safranina bg-safranina/6"
                : "border-linea bg-panel opacity-65";
          return (
            <li key={o.texto}>
              <button
                type="button"
                disabled={!!respuesta}
                onClick={() => setElegida(o.texto)}
                className={`flex min-h-14 w-full items-center gap-3.5 rounded-md border-2 px-4 py-3 text-left transition-colors ${marca}`}
              >
                <span className="dato text-sm text-suave" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="flex-1">
                  <Texto>{o.texto}</Texto>
                </span>
                {respuesta && o.correcta && (
                  <CircleCheck className="size-5 shrink-0 text-malaquita" aria-label="Correcta" />
                )}
                {respuesta === o && !o.correcta && (
                  <CircleX
                    className="size-5 shrink-0 text-safranina"
                    aria-label="Tu respuesta, incorrecta"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <div aria-live="polite">
        {respuesta && (
          <div className="aparecer mt-6 max-w-prose">
            {!respuesta.correcta && (
              <p className="mb-3">
                <strong className="text-safranina">Por qué no. </strong>
                <Texto>{respuesta.porque}</Texto>
              </p>
            )}
            <p>
              <strong className="text-malaquita">La correcta. </strong>
              <Texto>{correcta?.porque ?? ""}</Texto>
            </p>
            <Fuentes ids={p.fuentes} />
          </div>
        )}
      </div>
      {respuesta &&
        (respuesta.correcta ? (
          <fieldset className="mt-7">
            <legend className="mb-2.5 text-sm text-suave">
              ¿Cómo te resultó? Decide cuándo vuelve.
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {VALORES.map((v) => (
                <Boton
                  key={v.id}
                  tono={v.id === "bien" ? "principal" : "borde"}
                  onClick={() => seguir(v.id)}
                >
                  {v.texto}
                </Boton>
              ))}
            </div>
          </fieldset>
        ) : (
          <Boton className="mt-7" onClick={() => seguir("olvido")}>
            Continuar
          </Boton>
        ))}
    </div>
  );
}
