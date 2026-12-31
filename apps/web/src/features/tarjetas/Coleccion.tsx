"use client";

import {
  LECCIONES,
  leccionesDe,
  MODULOS,
  NIVELES,
  TARJETAS,
  type Tarjeta,
  tarjetasDe,
} from "@biofloppy/content";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { tarjetaDe } from "@/features/curso/curso";
import { enFrase, estaConseguida } from "@/features/niveles/niveles";
import { useProgreso } from "@/features/progreso/progreso";
import { Enlace } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { TarjetaCerrada, TarjetaVista } from "./TarjetaVista";

const GRUPOS: readonly { id: string; titulo: string; tarjetas: readonly Tarjeta[] }[] = [
  ...MODULOS.map((m) => ({
    id: m.id,
    titulo: `Curso, módulo ${m.numero}: ${enFrase(m.titulo)}`,
    tarjetas: leccionesDe(m.id).map(tarjetaDe),
  })),
  ...NIVELES.map((n) => ({
    id: n.id,
    titulo: `Nivel ${n.numero}: ${enFrase(n.nombre)}`,
    tarjetas: tarjetasDe(n.id),
  })),
];
const LUGAR = (t: Tarjeta): string => {
  if (t.leccion) return `Lección: ${LECCIONES.find((l) => l.id === t.leccion)?.titulo ?? ""}`;
  return `Supera el nivel ${NIVELES.find((n) => n.id === t.nivel)?.numero ?? ""}`;
};

/** Todas las tarjetas por módulo y por nivel. Las que faltan dicen dónde se consiguen. */
export function Coleccion() {
  const { listo, plan, progreso } = useProgreso();
  const [abierta, setAbierta] = useState<Tarjeta | null>(null);
  const [volteada, setVolteada] = useState(false);
  const [pendientes, setPendientes] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!plan || !progreso) return;
    void import("@biofloppy/learning").then((l) =>
      setPendientes(
        l.colaDeRepaso(
          plan,
          progreso,
          TARJETAS.filter((t) => estaConseguida(progreso, t)),
          Date.now(),
        ).length,
      ),
    );
  }, [plan, progreso]);
  useEffect(() => {
    if (abierta) dialogo.current?.showModal();
  }, [abierta]);

  if (!listo)
    return (
      <p role="status" className="text-suave">
        Abriendo tu colección…
      </p>
    );
  const total = TARJETAS.filter((t) => estaConseguida(progreso, t)).length;
  return (
    <div className="aparecer">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h1 className="font-bold text-4xl sm:text-5xl">Tus tarjetas</h1>
          <p className="mt-3 max-w-prose text-lg text-suave">
            Se consiguen con las lecciones del curso y los niveles del mapa. Repasarlas es lo que
            sube tu dominio.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <p className="dato text-3xl">
            {total}
            <span className="text-lg text-suave"> de {TARJETAS.length}</span>
          </p>
          <Enlace href="/repaso">{pendientes ? `Repasar ${pendientes}` : "Repasar"}</Enlace>
        </div>
      </div>
      {GRUPOS.map((g) => (
        <section key={g.id} aria-labelledby={`grupo-${g.id}`} className="mt-12">
          <h2 id={`grupo-${g.id}`} className="font-bold text-2xl">
            {g.titulo}
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 text-[0.68rem] sm:grid-cols-3 sm:text-[0.8rem] md:grid-cols-4 lg:grid-cols-5">
            {g.tarjetas.map((t) => (
              <li key={t.id}>
                {estaConseguida(progreso, t) ? (
                  <TarjetaVista
                    tarjeta={t}
                    volteada={false}
                    alVoltear={() => {
                      setVolteada(false);
                      setAbierta(t);
                    }}
                  />
                ) : (
                  <TarjetaCerrada tarjeta={t} donde={LUGAR(t)} />
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <dialog
        ref={dialogo}
        aria-label={abierta?.titulo}
        onClose={() => setAbierta(null)}
        className="m-auto w-[min(23rem,calc(100%-2rem))] overflow-visible bg-transparent text-texto backdrop:bg-black/75"
      >
        {abierta && (
          <div className="aparecer">
            <TarjetaVista
              tarjeta={abierta}
              volteada={volteada}
              alVoltear={() => setVolteada(!volteada)}
            />
            <div className="lamina mt-3 flex items-start justify-between gap-3 px-4 pb-3">
              <Fuentes ids={abierta.fuentes} />
              <button
                type="button"
                aria-label="Cerrar"
                onClick={() => dialogo.current?.close()}
                className="mt-1.5 grid size-11 shrink-0 place-items-center rounded-md hover:bg-panel-alto"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
