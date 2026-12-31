"use client";

import { GLOSARIO, LECCIONES, leccionesDe, MODULOS } from "@biofloppy/content";
import { ArrowRight, Check } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useProgreso } from "@/features/progreso/progreso";
import { Enlace } from "@/ui/Boton";
import { cuantasHechas, estaHecha, leccionPendiente, moduloCompleto, tarjetaDe } from "./curso";
import { Ilustracion } from "./Escena";

const MINUTOS = LECCIONES.reduce((s, l) => s + l.minutos, 0);

/** Los ocho módulos y sus lecciones, con lo que ya está hecho. */
export function Indice() {
  const { progreso } = useProgreso();
  const hechas = cuantasHechas(progreso);
  const toca = leccionPendiente(progreso);
  const modulo = MODULOS.find((m) => m.id === toca?.modulo);
  // La última idea resume lo que viene.
  const idea = toca?.ideas.at(-1);
  return (
    <>
      <section className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <h1 className="max-w-[12ch] font-extrabold text-[clamp(2.7rem,6.4vw,4.8rem)] leading-[0.95] tracking-[-0.04em]">
            Empieza desde cero
          </h1>
          <p className="mt-5 max-w-[48ch] text-lg text-suave sm:text-xl">
            Microbiología y bioanálisis sin saber nada antes. Cada lección trae pocas ideas, una
            práctica con las manos y una tarjeta para tu colección.
          </p>
          <div className="mt-7 max-w-md">
            <div className="flex items-baseline justify-between gap-4">
              <p className="dato">
                {hechas} de {LECCIONES.length} lecciones
              </p>
              <p className="text-sm text-suave">
                Unas {(Math.round(MINUTOS / 30) / 2).toLocaleString("es")} horas en total
              </p>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-panel-alto" aria-hidden="true">
              <div
                className="h-full rounded-full bg-malaquita transition-[width] duration-500"
                style={{ width: `${(hechas / LECCIONES.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {toca ? (
              <Enlace href={`/curso/${toca.id}` as Route}>
                {hechas ? `Seguir: ${toca.titulo}` : "Empezar la primera lección"}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Enlace>
            ) : (
              <Enlace href="/mapa">
                Abrir el mapa
                <ArrowRight className="size-5" aria-hidden="true" />
              </Enlace>
            )}
            <Enlace href="/curso/glosario" tono="borde">
              Glosario de {GLOSARIO.length} términos
            </Enlace>
          </div>
        </div>
        <figure>
          <Ilustracion
            figura={idea?.figura ?? "grupos"}
            tema={toca ? tarjetaDe(toca).tema : "fundamentos"}
            resuelto={idea?.resuelto}
          />
          {toca && (
            <figcaption className="mt-3 text-sm text-suave">
              {hechas ? "Vas por" : "Empiezas por"} el módulo {modulo?.numero}: {modulo?.titulo}
            </figcaption>
          )}
        </figure>
      </section>

      <ol className="mt-20 flex flex-col gap-16 sm:mt-24 sm:gap-20">
        {MODULOS.map((m) => {
          const suyas = leccionesDe(m.id);
          const primera = suyas[0];
          const completo = moduloCompleto(progreso, m.id);
          return (
            <li
              key={m.id}
              className="grid items-start gap-x-12 gap-y-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
            >
              {primera && (
                <Ilustracion
                  figura={m.figura}
                  tema={tarjetaDe(primera).tema}
                  nombres={false}
                  className="md:sticky md:top-6"
                />
              )}
              <section aria-labelledby={`modulo-${m.id}`}>
                <p className={`dato ${completo ? "text-malaquita" : "text-suave"}`}>
                  Módulo {m.numero}
                  {completo && ", completo"}
                </p>
                <h2 id={`modulo-${m.id}`} className="mt-1 font-bold text-3xl sm:text-4xl">
                  {m.titulo}
                </h2>
                <p className="mt-3 max-w-prose text-suave">{m.resumen}</p>
                <ol className="mt-5 border-linea border-t">
                  {suyas.map((l) => {
                    const hecha = estaHecha(progreso, l.id);
                    const actual = toca?.id === l.id;
                    return (
                      <li key={l.id} className="border-linea border-b">
                        <Link
                          href={`/curso/${l.id}`}
                          aria-current={actual ? "step" : undefined}
                          className="group flex min-h-18 items-center gap-4 rounded-md px-2 py-3 transition-colors hover:bg-panel"
                        >
                          <span
                            className={`grid size-9 shrink-0 place-items-center rounded-full border-2 ${
                              hecha
                                ? "border-malaquita bg-malaquita/16 text-malaquita"
                                : actual
                                  ? "border-violeta bg-violeta/20"
                                  : "border-linea"
                            }`}
                          >
                            {hecha && <Check className="size-5" aria-label="Hecha" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold text-lg leading-snug">
                              {l.titulo}
                            </span>
                            <span className="block text-[0.94rem] text-suave leading-snug">
                              {l.meta}
                            </span>
                          </span>
                          <span className="dato shrink-0 text-sm text-suave">{l.minutos} min</span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            </li>
          );
        })}
      </ol>

      <section
        aria-labelledby="titulo-despues"
        className="mt-20 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-linea border-t pt-12"
      >
        <div>
          <h2 id="titulo-despues" className="max-w-[20ch] font-bold text-3xl sm:text-4xl">
            Después, el cuerpo humano
          </h2>
          <p className="mt-3 max-w-prose text-suave">
            Con estas bases, el mapa se entiende. Si ya las tienes, puedes entrar cuando quieras: no
            hace falta terminar el curso.
          </p>
        </div>
        <Enlace href="/mapa" tono="borde">
          Abrir el mapa
        </Enlace>
      </section>
    </>
  );
}
