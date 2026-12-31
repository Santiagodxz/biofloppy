"use client";

import { TARJETAS, type Tarjeta } from "@biofloppy/content";
import type { Actividad } from "@biofloppy/learning";
import { useEffect, useState } from "react";
import { barajar } from "@/features/laboratorio/barajar";
import { estaConseguida } from "@/features/niveles/niveles";
import { useProgreso } from "@/features/progreso/progreso";
import { Sesion } from "@/features/tarjetas/Sesion";
import { Boton, Enlace } from "@/ui/Boton";

const FECHA = new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long" });

const minimo = (t: Tarjeta) => ({ id: t.id, secuencia: !!t.orden });

export function Repaso() {
  const { listo, plan, progreso } = useProgreso();
  const [sesion, setSesion] = useState<readonly Actividad[] | null>(null);
  const [proximo, setProximo] = useState<number | null>(null);
  const [fin, setFin] = useState<{ bien: number; total: number } | null>(null);
  const tengo = TARJETAS.filter((t) => estaConseguida(progreso, t));

  // Se arma una vez: responder no debe cambiarla a mitad de la serie.
  useEffect(() => {
    if (!listo || !plan || !progreso || sesion) return;
    void import("@biofloppy/learning").then((l) => {
      const ahora = Date.now();
      const mias = TARJETAS.filter((t) => estaConseguida(progreso, t));
      const cola = l.colaDeRepaso(plan, progreso, mias, ahora);
      setSesion(l.armarSesion(cola.map(minimo), progreso));
      setProximo(l.proximoRepaso(progreso, ahora));
    });
  }, [listo, plan, progreso, sesion]);

  const practicar = (de: readonly Tarjeta[]) => {
    if (!progreso) return;
    void import("@biofloppy/learning").then((l) => {
      const elegidas = barajar(de, String(Date.now())).slice(0, 8);
      setFin(null);
      setSesion(l.armarSesion(elegidas.map(minimo), progreso));
    });
  };

  if (!sesion)
    return (
      <p role="status" className="text-suave">
        Preparando tu repaso…
      </p>
    );
  if (fin)
    return (
      <div className="aparecer">
        <h1 className="font-bold text-4xl">
          {fin.bien} de {fin.total}
        </h1>
        <p className="mt-3 max-w-prose text-lg text-suave">
          Listo por ahora. Repasar un poco cada pocos días funciona mejor que hacerlo todo de una
          vez.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Enlace href="/progreso">Ver mi progreso</Enlace>
          <Boton
            tono="borde"
            onClick={() => {
              setSesion(null);
              setFin(null);
            }}
          >
            Buscar más
          </Boton>
        </div>
      </div>
    );
  if (sesion.length === 0)
    return (
      <div className="aparecer">
        <h1 className="font-bold text-4xl">
          {tengo.length ? "No tienes nada pendiente" : "Aún no tienes tarjetas"}
        </h1>
        <p className="mt-3 max-w-prose text-lg text-suave">
          {!tengo.length
            ? "Cada lección del curso te da una, y los niveles del mapa, varias. También puedes practicar con todas desde ya."
            : proximo
              ? `Tu próximo repaso es el ${FECHA.format(proximo)}.`
              : "Ya repasaste todas las que tienes."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {!tengo.length && <Enlace href="/curso">Empezar el curso</Enlace>}
          <Boton tono="borde" onClick={() => practicar(tengo.length ? tengo : TARJETAS)}>
            {tengo.length ? "Practicar de todas formas" : "Practicar con todas"}
          </Boton>
        </div>
      </div>
    );
  return (
    <>
      <h1 className="sr-only">Repaso</h1>
      <Sesion actividades={sesion} alTerminar={setFin} />
    </>
  );
}
