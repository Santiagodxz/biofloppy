"use client";

import type { Tarjeta } from "@biofloppy/content";
import type { Valoracion } from "@biofloppy/learning";
import { Check, Minus, X } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Boton } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";
import type { Resultado } from "./resultado";
import { TarjetaVista } from "./TarjetaVista";

const NOTAS: { id: Valoracion; texto: string; Icono: typeof Check; color: string }[] = [
  { id: "olvido", texto: "No la sabía", Icono: X, color: "text-safranina" },
  { id: "dificil", texto: "Me costó", Icono: Minus, color: "text-lugol" },
  { id: "bien", texto: "La sabía", Icono: Check, color: "text-malaquita" },
];
/** Cuánto hay que arrastrar para que cuente como respuesta. */
const UMBRAL = 90;

/** Recordar, voltear y decir cómo fue. Con botones, teclas 1 a 3 o deslizando. */
export function Voltear({
  tarjeta,
  alTerminar,
}: {
  tarjeta: Tarjeta;
  alTerminar: (r: Resultado) => void;
}) {
  const [volteada, setVolteada] = useState(false);
  const [vista, setVista] = useState(false);
  const [dx, setDx] = useState(0);
  const agarre = useRef<{ x: number; movido: boolean } | null>(null);

  const voltear = () => {
    if (agarre.current?.movido) return;
    setVolteada((v) => !v);
    setVista(true);
  };
  const valorar = (valoracion: Valoracion) =>
    alTerminar({ id: tarjeta.id, acierto: valoracion !== "olvido", valoracion });

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const enControl = (e.target as HTMLElement | null)?.closest?.("button, a");
      if (e.code === "Space" && !enControl) {
        e.preventDefault();
        setVolteada((v) => !v);
        setVista(true);
      }
      const nota = NOTAS[Number(e.key) - 1];
      if (vista && nota)
        alTerminar({ id: tarjeta.id, acierto: nota.id !== "olvido", valoracion: nota.id });
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [vista, tarjeta.id, alTerminar]);

  const mover = (e: PointerEvent) => {
    const a = agarre.current;
    if (!a || !vista) return;
    const d = e.clientX - a.x;
    if (Math.abs(d) > 8) a.movido = true;
    if (a.movido) setDx(d);
  };
  const soltar = () => {
    if (agarre.current?.movido && Math.abs(dx) > UMBRAL) valorar(dx > 0 ? "bien" : "olvido");
    setDx(0);
    // El clic que sigue a un arrastre no debe voltear la tarjeta.
    setTimeout(() => {
      agarre.current = null;
    });
  };

  return (
    <div className="flex flex-col items-center">
      <div
        className="w-full max-w-[19.5rem] touch-pan-y select-none sm:max-w-[21rem]"
        style={{
          transform: dx ? `translateX(${dx}px) rotate(${dx / 26}deg)` : undefined,
          transition: dx ? "none" : "transform .3s var(--ease-sale)",
        }}
        onPointerDown={(e) => {
          agarre.current = { x: e.clientX, movido: false };
        }}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      >
        <TarjetaVista tarjeta={tarjeta} volteada={volteada} alVoltear={voltear} />
      </div>
      <div className="mt-6 flex min-h-36 w-full max-w-lg flex-col items-center">
        {vista ? (
          <fieldset className="aparecer w-full">
            <legend className="mx-auto mb-3 text-center text-suave">¿La recordabas?</legend>
            <div className="grid grid-cols-3 gap-2.5">
              {NOTAS.map(({ id, texto, Icono, color }) => (
                <Boton
                  key={id}
                  tono="borde"
                  className="min-h-16 flex-col gap-1 px-2 text-[0.94rem] leading-tight"
                  onClick={() => valorar(id)}
                >
                  <Icono className={`size-5 ${color}`} aria-hidden="true" />
                  {texto}
                </Boton>
              ))}
            </div>
            <div className="flex justify-center text-center">
              <Fuentes ids={tarjeta.fuentes} />
            </div>
          </fieldset>
        ) : (
          <>
            <p className="mb-3 text-center text-suave">Respóndela en tu mente y luego voltéala.</p>
            <Boton onClick={voltear}>Voltear</Boton>
          </>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {volteada && (
          <>
            {tarjeta.titulo}. <Texto>{tarjeta.reverso}</Texto>
          </>
        )}
      </p>
    </div>
  );
}
