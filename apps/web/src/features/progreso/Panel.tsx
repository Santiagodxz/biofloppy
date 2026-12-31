"use client";

import { LECCIONES, NOMBRE_TEMA, PREGUNTAS, TARJETAS, type Tema } from "@biofloppy/content";
import type { Dominio } from "@biofloppy/learning";
import { useEffect, useRef, useState } from "react";
import { cuantasHechas } from "@/features/curso/curso";
import { estaConseguida, estaSuperado, NIVELES_MISION } from "@/features/niveles/niveles";
import { Boton, Enlace } from "@/ui/Boton";
import { useProgreso } from "./progreso";

const porcentaje = (v: number) => `${Math.round(v * 100)} %`;

export function Panel() {
  const { listo, plan, progreso, eventos, persistente, borrar } = useProgreso();
  const [dominio, setDominio] = useState<readonly Dominio[]>([]);
  const dialogo = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!plan || !progreso) return;
    void import("@biofloppy/learning").then((l) =>
      setDominio(l.calcularDominio(plan, progreso, PREGUNTAS, Date.now())),
    );
  }, [plan, progreso]);

  if (!listo || !progreso)
    return (
      <p role="status" className="text-suave">
        Cargando tu progreso…
      </p>
    );

  const exportar = () => {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify({ version: 1, eventos }, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "biofloppy-progreso.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="aparecer">
      <h1 className="text-4xl font-bold sm:text-5xl">Tu progreso</h1>
      {!persistente && (
        <p className="mt-4 max-w-prose text-safranina">
          Tu navegador no permite guardar datos. Lo que ves se perderá al cerrar la pestaña.
        </p>
      )}
      <h2 className="mt-10 text-2xl font-bold">Dominio</h2>
      <p className="mt-2 max-w-prose text-suave">
        Estima qué parte de cada tema recordarías hoy. Solo sube al responder bien, y baja si dejas
        de repasar.
      </p>
      <table className="mt-6 w-full border-collapse text-left">
        <thead className="sr-only">
          <tr>
            <th>Tema</th>
            <th>Dominio</th>
            <th>Conceptos repasados</th>
          </tr>
        </thead>
        <tbody>
          {dominio.map((d) => (
            <tr key={d.tema} className="border-linea border-b">
              <th scope="row" className="py-3.5 pr-4 font-semibold sm:w-64">
                {NOMBRE_TEMA[d.tema as Tema]}
                <span className="block font-normal text-sm text-suave sm:hidden">
                  {d.vistas} de {d.total} repasados
                </span>
              </th>
              <td className="py-3.5">
                <div className="flex items-center gap-4">
                  <div
                    className="h-3 min-w-16 flex-1 overflow-hidden rounded-full bg-panel-alto"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-malaquita"
                      style={{ width: `${d.valor * 100}%` }}
                    />
                  </div>
                  <span className="dato w-14 text-right">{porcentaje(d.valor)}</span>
                </div>
              </td>
              <td className="hidden w-40 py-3.5 text-right text-sm text-suave sm:table-cell">
                {d.vistas} de {d.total} repasados
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mt-12 text-2xl font-bold">Avance</h2>
      <dl className="mt-4 flex flex-wrap gap-x-14 gap-y-5">
        <div>
          <dt className="text-suave">Lecciones del curso</dt>
          <dd className="dato text-3xl">
            {cuantasHechas(progreso)} de {LECCIONES.length}
          </dd>
        </div>
        <div>
          <dt className="text-suave">Niveles del estómago</dt>
          <dd className="dato text-3xl">
            {NIVELES_MISION.filter((n) => estaSuperado(progreso, n.id)).length} de{" "}
            {NIVELES_MISION.length}
          </dd>
        </div>
        <div>
          <dt className="text-suave">Tarjetas</dt>
          <dd className="dato text-3xl">
            {TARJETAS.filter((t) => estaConseguida(progreso, t)).length} de {TARJETAS.length}
          </dd>
        </div>
      </dl>
      <h2 className="mt-12 text-2xl font-bold">Experiencia</h2>
      <p className="mt-2 max-w-prose text-suave">
        <span className="dato text-3xl text-texto">{progreso.experiencia}</span> puntos por jugar y
        participar. No miden cuánto sabes.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Enlace href="/repaso">Repasar ahora</Enlace>
        <Enlace href="/curso" tono="borde">
          Seguir el curso
        </Enlace>
      </div>
      <h2 className="mt-14 text-2xl font-bold">Tus datos</h2>
      <p className="mt-2 max-w-prose text-suave">
        Todo está en este navegador. No se envía a ningún servidor.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Boton tono="borde" onClick={exportar} disabled={eventos.length === 0}>
          Descargar mis datos
        </Boton>
        <Boton
          tono="texto"
          onClick={() => dialogo.current?.showModal()}
          disabled={eventos.length === 0}
        >
          Borrar mi progreso
        </Boton>
      </div>
      <dialog
        ref={dialogo}
        aria-labelledby="titulo-borrar"
        className="lamina m-auto w-[min(28rem,calc(100%-2.5rem))] p-6 text-texto backdrop:bg-black/60"
      >
        <h2 id="titulo-borrar" className="text-2xl font-bold">
          ¿Borrar todo tu progreso?
        </h2>
        <p className="mt-3 text-suave">
          Se pierden tus respuestas, tu dominio y tu experiencia. No se puede deshacer.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Boton
            className="bg-[#b8174f] hover:bg-[#9d1243]"
            onClick={() => {
              void borrar();
              dialogo.current?.close();
            }}
          >
            Borrar progreso
          </Boton>
          <Boton tono="borde" onClick={() => dialogo.current?.close()}>
            Conservarlo
          </Boton>
        </div>
      </dialog>
    </div>
  );
}
