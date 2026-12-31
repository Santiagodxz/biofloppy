"use client";

import { PREGUNTAS, TARJETAS, type Tarjeta } from "@biofloppy/content";
import type { Actividad } from "@biofloppy/learning";
import { useCallback, useEffect, useRef, useState } from "react";
import { useEstadoProgreso } from "@/features/progreso/progreso";
import { Boton } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";
import { Comprobar } from "./Comprobar";
import { Emparejar } from "./Emparejar";
import { Ordenar } from "./Ordenar";
import { type Resultado, segunAcierto } from "./resultado";
import { Voltear } from "./Voltear";

const TITULO: Record<Actividad["tipo"], string> = {
  voltear: "Recuérdalo",
  emparejar: "Une cada concepto con su idea",
  ordenar: "Ponlos en orden",
  comprobar: "Comprueba que lo sabes",
};

const tarjeta = (id: string): Tarjeta | undefined => TARJETAS.find((t) => t.id === id);

/**
 * Una serie de actividades. Cada resultado se guarda y programa el siguiente
 * repaso. Las tarjetas que no se sabían vuelven una vez al final.
 */
export function Sesion({
  actividades,
  alTerminar,
}: {
  actividades: readonly Actividad[];
  alTerminar: (r: { bien: number; total: number }) => void;
}) {
  const registrar = useEstadoProgreso((s) => s.registrar);
  const [cola, setCola] = useState(actividades);
  const [indice, setIndice] = useState(0);
  const primeros = useRef(new Map<string, boolean>());
  const titulo = useRef<HTMLHeadingElement>(null);
  const actual = cola[indice];
  const repetida = indice >= actividades.length;

  useEffect(() => {
    if (indice > 0) titulo.current?.focus({ preventScroll: true });
  }, [indice]);

  const seguir = useCallback(
    (resultados: readonly Resultado[]) => {
      void registrar(
        resultados.flatMap((r) => {
          const t = tarjeta(r.id);
          const canal = PREGUNTAS.find((p) => p.id === r.id)?.canal;
          if (!t || !canal) return [];
          if (!primeros.current.has(r.id)) primeros.current.set(r.id, r.acierto);
          return [
            {
              tipo: "respuesta" as const,
              preguntaId: r.id,
              tema: t.tema,
              canal,
              acierto: r.acierto,
              valoracion: r.valoracion,
            },
          ];
        }),
      );
      const olvidadas = repetida ? [] : resultados.filter((r) => !r.acierto);
      const nueva = [...cola, ...olvidadas.map((r): Actividad => ({ tipo: "voltear", id: r.id }))];
      setCola(nueva);
      if (indice + 1 < nueva.length) setIndice(indice + 1);
      else {
        const notas = [...primeros.current.values()];
        alTerminar({ bien: notas.filter(Boolean).length, total: notas.length });
      }
    },
    [registrar, repetida, cola, indice, alTerminar],
  );
  const una = useCallback((r: Resultado) => seguir([r]), [seguir]);

  if (!actual) return null;
  const t = actual.tipo === "emparejar" ? undefined : tarjeta(actual.id);
  const pregunta =
    actual.tipo === "comprobar" ? PREGUNTAS.find((p) => p.id === actual.id) : undefined;
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex h-1.5 flex-1 gap-1" aria-hidden="true">
          {cola.map((a, i) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: la cola solo crece por el final
              key={i}
              className={`flex-1 rounded-full transition-colors ${
                i < indice ? "bg-malaquita" : i === indice ? "bg-violeta" : "bg-linea"
              } ${a.tipo === "emparejar" ? "grow-[2]" : ""}`}
            />
          ))}
        </div>
        <span className="dato text-sm text-suave">
          {indice + 1} de {cola.length}
        </span>
      </div>
      <h2
        ref={titulo}
        tabIndex={-1}
        className={`mt-5 mb-5 font-bold outline-none ${
          actual.tipo === "voltear" ? "text-center text-xl" : "text-2xl sm:text-[1.7rem]"
        }`}
      >
        {repetida && actual.tipo === "voltear" ? (
          "Otra vez, para que se quede"
        ) : (
          <Texto>
            {pregunta?.enunciado ??
              (actual.tipo === "ordenar" && t ? t.frente : TITULO[actual.tipo])}
          </Texto>
        )}
      </h2>
      <div key={indice} className="aparecer">
        {actual.tipo === "voltear" && t && <Voltear tarjeta={t} alTerminar={una} />}
        {actual.tipo === "emparejar" && <Pares ids={actual.ids} alTerminar={seguir} />}
        {actual.tipo === "ordenar" && t && <EnOrden tarjeta={t} alTerminar={una} />}
        {pregunta && <Comprobar pregunta={pregunta} alTerminar={una} />}
      </div>
    </div>
  );
}

function Pares({
  ids,
  alTerminar,
}: {
  ids: readonly string[];
  alTerminar: (r: readonly Resultado[]) => void;
}) {
  const [parejas] = useState(() =>
    ids.flatMap((id) => {
      const t = tarjeta(id);
      return t ? [{ id, a: t.titulo, b: t.pista }] : [];
    }),
  );
  return (
    <Emparejar
      parejas={parejas}
      encabezados={["Concepto", "Idea"]}
      alTerminar={(falladas) => alTerminar(ids.map((id) => segunAcierto(id, !falladas.has(id))))}
    />
  );
}

function EnOrden({
  tarjeta: t,
  alTerminar,
}: {
  tarjeta: Tarjeta;
  alTerminar: (r: Resultado) => void;
}) {
  const [bien, setBien] = useState<boolean | null>(null);
  return (
    <div className="max-w-lg">
      <Ordenar piezas={t.orden ?? []} alResolver={setBien} />
      {bien !== null && (
        <div className="aparecer mt-5">
          <p>
            <Texto>{t.reverso}</Texto>
          </p>
          <Fuentes ids={t.fuentes} />
          <Boton className="mt-5" onClick={() => alTerminar(segunAcierto(t.id, bien))}>
            Continuar
          </Boton>
        </div>
      )}
    </div>
  );
}
