"use client";

import { NOMBRE_TEMA, type Tarjeta } from "@biofloppy/content";
import { Lock, RotateCw } from "lucide-react";
import { type PointerEvent, useRef } from "react";
import { Texto } from "@/ui/Texto";
import { COLOR_TEMA } from "./colores";
import { Dibujo } from "./Dibujo";

/**
 * Una tarjeta que se voltea. Por delante es oscura, como la muestra al
 * microscopio; por detrás sigue el tema elegido.
 */
export function TarjetaVista({
  tarjeta,
  volteada,
  alVoltear,
  className = "",
}: {
  tarjeta: Tarjeta;
  volteada: boolean;
  alVoltear: () => void;
  className?: string;
}) {
  const cuerpo = useRef<HTMLButtonElement>(null);
  const [luz, fondo] = COLOR_TEMA[tarjeta.tema];
  const dibujo = tarjeta.figura ?? tarjeta.id;
  const inclinar = (e: PointerEvent<HTMLButtonElement>) => {
    const c = cuerpo.current;
    if (!c || e.pointerType !== "mouse") return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--ix", `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`);
    c.style.setProperty("--iy", `${((e.clientX - r.left) / r.width - 0.5) * 11}deg`);
  };
  const soltar = () => {
    cuerpo.current?.style.setProperty("--ix", "0deg");
    cuerpo.current?.style.setProperty("--iy", "0deg");
  };
  return (
    <button
      ref={cuerpo}
      type="button"
      aria-pressed={volteada}
      onClick={alVoltear}
      onPointerMove={inclinar}
      onPointerLeave={soltar}
      className={`tarjeta group block aspect-[5/7] w-full text-left ${className}`}
      style={{ "--luz": luz, "--hondo": fondo } as React.CSSProperties}
    >
      <span className="tarjeta-giro" data-volteada={volteada}>
        <span className="tarjeta-cara tarjeta-frente" aria-hidden={volteada}>
          <span className="flex items-center justify-between px-[1.1em] pt-[0.9em] text-[0.82em]">
            <span className="font-semibold text-[var(--luz)]">{NOMBRE_TEMA[tarjeta.tema]}</span>
            <RotateCw className="size-[1.15em] text-white/70" aria-hidden="true" />
          </span>
          <span className="tarjeta-ventana">
            <Dibujo id={dibujo} className="absolute inset-0 size-full" />
          </span>
          <span className="flex flex-1 items-center px-[1.1em] pb-[1em] font-semibold text-[1.08em] text-white leading-snug">
            <span>
              <Texto>{tarjeta.frente}</Texto>
            </span>
          </span>
        </span>
        <span className="tarjeta-cara tarjeta-dorso" aria-hidden={!volteada}>
          <span className="tarjeta-ventana tarjeta-ventana-dorso">
            <Dibujo id={dibujo} resuelto={volteada} className="absolute inset-0 size-full" />
          </span>
          <span className="flex flex-1 flex-col px-[1.1em] pt-[0.8em] pb-[1em]">
            <span className="font-titulo font-bold text-[1.32em] leading-tight">
              {tarjeta.titulo}
            </span>
            <span className="mt-[0.55em] text-[1.08em] leading-snug">
              <Texto>{tarjeta.reverso}</Texto>
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

/** Una tarjeta que aún no se consigue: se adivina la forma y dice dónde está. */
export function TarjetaCerrada({ tarjeta, donde }: { tarjeta: Tarjeta; donde: string }) {
  return (
    <div className="tarjeta-cerrada relative grid aspect-[5/7] w-full place-items-center overflow-hidden rounded-[0.9em] p-[1em] text-center">
      <Dibujo
        id={tarjeta.figura ?? tarjeta.id}
        className="absolute inset-0 size-full scale-125 opacity-35 blur-[5px] grayscale"
      />
      <span className="relative flex flex-col items-center gap-[0.5em] rounded-md bg-fondo/85 px-[0.9em] py-[0.7em] text-[0.92em]">
        <Lock className="size-[1.3em] text-suave" aria-hidden="true" />
        {donde}
      </span>
    </div>
  );
}
