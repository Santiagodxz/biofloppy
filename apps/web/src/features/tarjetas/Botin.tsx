"use client";

import type { Tarjeta } from "@biofloppy/content";
import { useEffect, useRef, useState } from "react";
import { useProgreso } from "@/features/progreso/progreso";
import { TarjetaVista } from "./TarjetaVista";

/** Las tarjetas que se consiguen al superar algo. Se guardan solas en la colección. */
export function Botin({
  tarjetas,
  grande = false,
}: {
  tarjetas: readonly Tarjeta[];
  /** Para mostrar una sola, del tamaño de una carta en la mano. */
  grande?: boolean;
}) {
  const { listo, registrar } = useProgreso();
  const [abiertas, setAbiertas] = useState<ReadonlySet<string>>(new Set());
  const guardadas = useRef(false);
  useEffect(() => {
    if (!listo || guardadas.current) return;
    guardadas.current = true;
    void registrar([{ tipo: "tarjetas", ids: tarjetas.map((t) => t.id) }]);
  }, [listo, registrar, tarjetas]);

  const alternar = (id: string) =>
    setAbiertas((s) => {
      const n = new Set(s);
      if (!n.delete(id)) n.add(id);
      return n;
    });
  return (
    <ul className="-mx-2 flex snap-x gap-3.5 overflow-x-auto px-2 pt-1 pb-4">
      {tarjetas.map((t, i) => (
        <li
          key={t.id}
          className={`aparecer shrink-0 snap-start ${
            grande ? "w-[16.4rem] text-[0.96rem]" : "w-[13.2rem] text-[0.78rem]"
          }`}
          style={{ animationDelay: `${i * 90}ms` }}
        >
          <TarjetaVista
            tarjeta={t}
            volteada={abiertas.has(t.id)}
            alVoltear={() => alternar(t.id)}
          />
        </li>
      ))}
    </ul>
  );
}
