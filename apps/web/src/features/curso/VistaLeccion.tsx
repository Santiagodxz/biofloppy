"use client";

import { LECCIONES, leccionesDe, MODULOS } from "@biofloppy/content";
import type { Actividad } from "@biofloppy/learning";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useProgreso } from "@/features/progreso/progreso";
import { Botin } from "@/features/tarjetas/Botin";
import { Sesion } from "@/features/tarjetas/Sesion";
import { Boton, Enlace } from "@/ui/Boton";
import { BotonTema } from "@/ui/BotonTema";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";
import { leccion as buscar, cuantasHechas, moduloCompleto, tarjetaDe } from "./curso";
import { Ilustracion } from "./Escena";
import { Practica } from "./Practica";

const RELACION = {
  emparejar: "Une las parejas",
  ordenar: "Ponlo en orden",
  clasificar: "Clasifica",
  senalar: "Encuéntralo en el dibujo",
  simulador: "Pruébalo",
} as const;

/** Una lección: ideas de una en una, una práctica y la tarjeta que queda. */
export function VistaLeccion({ id }: { id: string }) {
  const l = buscar(id);
  const { progreso, registrar } = useProgreso();
  const [paso, setPaso] = useState(0);
  const [serie, setSerie] = useState<readonly Actividad[] | null>(null);
  const [repaso, setRepaso] = useState<{ bien: number; total: number } | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const carta = tarjetaDe(l);
  const modulo = MODULOS.find((m) => m.id === l.modulo);
  const suyas = leccionesDe(l.modulo);
  const siguiente = LECCIONES[LECCIONES.indexOf(l) + 1];
  const cierraModulo = suyas.at(-1)?.id === l.id;
  const total = l.ideas.length + 2;
  const idea = l.ideas[paso];
  const enPractica = paso === l.ideas.length;

  useEffect(() => {
    if (paso === 0) return;
    window.scrollTo({ top: 0 });
    titulo.current?.focus({ preventScroll: true });
  }, [paso]);

  const terminarPractica = () => {
    void registrar([{ tipo: "leccion", leccionId: l.id }]);
    setPaso(paso + 1);
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center gap-3 px-3 py-3 sm:gap-5 sm:px-8">
        <Link
          href="/curso"
          aria-label="Salir de la lección"
          className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-panel-alto"
        >
          <X className="size-6" aria-hidden="true" />
        </Link>
        <div
          role="progressbar"
          aria-label="Avance de la lección"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={paso + 1}
          aria-valuetext={`Paso ${paso + 1} de ${total}`}
          className="flex h-2 flex-1 gap-1.5"
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: lista fija
              key={i}
              className={`flex-1 rounded-full transition-colors duration-300 ${
                i < paso ? "bg-malaquita" : i === paso ? "bg-violeta" : "bg-linea"
              }`}
            />
          ))}
        </div>
        <BotonTema />
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-3 pb-16 sm:px-8 sm:pt-6">
        <p className="mb-5 text-suave">
          {modulo && `Módulo ${modulo.numero}: `}
          <span className="text-texto">{l.titulo}</span>
        </p>
        {idea && (
          <div
            key={paso}
            className="aparecer grid items-center gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
          >
            <Ilustracion figura={idea.figura} tema={carta.tema} resuelto={idea.resuelto} />
            <div>
              <h1
                ref={titulo}
                tabIndex={-1}
                className="text-balance font-bold text-3xl outline-none sm:text-[2.6rem] sm:leading-[1.08]"
              >
                <Texto>{idea.titulo}</Texto>
              </h1>
              <p className="mt-4 max-w-prose text-lg leading-relaxed">
                <Texto>{idea.texto}</Texto>
              </p>
              {idea.terminos.length > 0 && (
                <dl className="mt-6 flex flex-col gap-3 border-violeta border-l-4 pl-5">
                  {idea.terminos.map((t) => (
                    <div key={t.termino}>
                      <dt className="font-semibold text-violeta">{t.termino}</dt>
                      <dd className="text-suave">
                        <Texto>{t.definicion}</Texto>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <Boton onClick={() => setPaso(paso + 1)}>
                  {paso + 1 === l.ideas.length ? "Ir a la práctica" : "Continuar"}
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Boton>
                {paso > 0 && (
                  <Boton tono="texto" onClick={() => setPaso(paso - 1)}>
                    <ArrowLeft className="size-4.5" aria-hidden="true" />
                    Anterior
                  </Boton>
                )}
              </div>
            </div>
          </div>
        )}
        {enPractica && (
          <div className="aparecer">
            <h1
              ref={titulo}
              tabIndex={-1}
              className="font-bold text-3xl outline-none sm:text-[2.6rem] sm:leading-[1.08]"
            >
              {RELACION[l.actividad.tipo]}
            </h1>
            <p className="mt-3 mb-7 max-w-prose text-lg text-suave">
              <Texto>{l.actividad.consigna}</Texto>
            </p>
            <Practica leccion={l} tema={carta.tema} alTerminar={terminarPractica} />
            <Boton tono="texto" className="mt-6 -ml-3" onClick={() => setPaso(paso - 1)}>
              <ArrowLeft className="size-4.5" aria-hidden="true" />
              Volver a las ideas
            </Boton>
          </div>
        )}
        {paso > l.ideas.length && !serie && (
          <div className="aparecer grid items-start gap-x-14 gap-y-8 md:grid-cols-[17rem_minmax(0,1fr)]">
            <div className="max-md:mx-auto">
              <Botin tarjetas={[carta]} grande />
            </div>
            <div>
              <h1
                ref={titulo}
                tabIndex={-1}
                className="font-bold text-3xl outline-none sm:text-[2.6rem] sm:leading-[1.08]"
              >
                {siguiente ? "Lección completa" : "Terminaste el curso"}
              </h1>
              <p className="mt-3 max-w-prose text-lg text-suave">
                {siguiente
                  ? "Esta tarjeta ya es tuya. Vuelve a ella en unos días para que no se te olvide."
                  : "Ya tienes las bases. Ahora toca usarlas: conviértete en bacteria y entra en el estómago."}
              </p>
              <p className="dato mt-4">
                {cuantasHechas(progreso)} de {LECCIONES.length} lecciones
              </p>
              {cierraModulo && moduloCompleto(progreso, l.modulo) && (
                <p className="mt-4 max-w-prose font-semibold text-malaquita">
                  Completaste el módulo {modulo?.numero}: {modulo?.titulo}.
                </p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                {siguiente ? (
                  <Enlace href={`/curso/${siguiente.id}` as Route}>
                    Siguiente: {siguiente.titulo}
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </Enlace>
                ) : (
                  <Enlace href="/mapa">
                    Abrir el mapa
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </Enlace>
                )}
                {cierraModulo && (
                  <Boton
                    tono="borde"
                    onClick={() => {
                      setRepaso(null);
                      setSerie([
                        ...(suyas.length > 2
                          ? [
                              {
                                tipo: "emparejar" as const,
                                ids: suyas.map((s) => tarjetaDe(s).id),
                              },
                            ]
                          : []),
                        ...suyas.map((s) => ({ tipo: "voltear" as const, id: tarjetaDe(s).id })),
                      ]);
                    }}
                  >
                    Repasar el módulo
                  </Boton>
                )}
                <Enlace href="/curso" tono="texto">
                  Ver el curso
                </Enlace>
              </div>
              {repaso && (
                <p role="status" className="mt-5">
                  En el repaso recordaste {repaso.bien} de {repaso.total}.
                </p>
              )}
              <div className="mt-8 border-linea border-t pt-4">
                <p className="text-sm text-suave">De dónde sale esta lección</p>
                <Fuentes ids={l.fuentes} />
              </div>
            </div>
          </div>
        )}
        {serie && (
          <div className="aparecer max-w-3xl">
            <h1 className="sr-only">Repaso del módulo {modulo?.numero}</h1>
            <Sesion
              actividades={serie}
              alTerminar={(r) => {
                setRepaso(r);
                setSerie(null);
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}
