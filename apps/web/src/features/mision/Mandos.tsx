"use client";

import type { Entradas } from "@biofloppy/sim";
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";

const TECLAS: Record<string, [x: number, y: number]> = {
  ArrowUp: [0, 1],
  KeyW: [0, 1],
  ArrowDown: [0, -1],
  KeyS: [0, -1],
  ArrowLeft: [-1, 0],
  KeyA: [-1, 0],
  ArrowRight: [1, 0],
  KeyD: [1, 0],
};
const RADIO = 56;

/**
 * Teclado, ratón y dedo escriben en la misma referencia:
 * - Teclado: flechas o WASD, y espacio para la acción.
 * - Ratón: mantener el botón izquierdo nada hacia el cursor; el derecho, acción.
 * - Dedo: palanca donde se apoye el pulgar y botón de acción.
 */
export function Mandos({
  entradas,
  posicion,
  activo,
  accion,
  children,
}: {
  entradas: RefObject<Entradas>;
  /** Dónde está el personaje en pantalla, de -1 a 1. */
  posicion: () => { px: number; py: number };
  activo: boolean;
  /** Contenido del botón de acción, o null si ahora no hay acción. */
  accion: ReactNode;
  children?: ReactNode;
}) {
  const zona = useRef<HTMLDivElement>(null);
  const fuentes = useRef({
    teclas: new Set<string>(),
    puntero: { x: 0, y: 0 },
    accion: new Set<string>(),
  });
  const dedo = useRef<{ id: number; x: number; y: number } | null>(null);
  const [palanca, setPalanca] = useState<{ x: number; y: number; dx: number; dy: number } | null>(
    null,
  );
  const colocar = useRef(() => {});

  colocar.current = () => {
    const f = fuentes.current;
    let { x, y } = f.puntero;
    for (const t of f.teclas) {
      const d = TECLAS[t];
      if (d) {
        x += d[0];
        y += d[1];
      }
    }
    entradas.current = activo ? { x, y, accion: f.accion.size > 0 } : { x: 0, y: 0, accion: false };
  };

  useEffect(() => {
    const f = fuentes.current;
    const soltar = () => {
      f.teclas.clear();
      f.accion.clear();
      f.puntero = { x: 0, y: 0 };
      dedo.current = null;
      setPalanca(null);
      colocar.current();
    };
    if (!activo) {
      soltar();
      return;
    }
    const baja = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === "Space") f.accion.add("tecla");
      else if (TECLAS[e.code]) f.teclas.add(e.code);
      else return;
      e.preventDefault();
      colocar.current();
    };
    const sube = (e: KeyboardEvent) => {
      if (e.code === "Space") f.accion.delete("tecla");
      else f.teclas.delete(e.code);
      colocar.current();
    };
    window.addEventListener("keydown", baja);
    window.addEventListener("keyup", sube);
    window.addEventListener("blur", soltar);
    return () => {
      window.removeEventListener("keydown", baja);
      window.removeEventListener("keyup", sube);
      window.removeEventListener("blur", soltar);
    };
  }, [activo]);

  const apuntar = (e: React.PointerEvent) => {
    const r = zona.current?.getBoundingClientRect();
    if (!r) return;
    const { px, py } = posicion();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1 - px;
    const y = -(((e.clientY - r.top) / r.height) * 2 - 1) - py;
    const dx = x * r.width;
    const dy = y * r.height;
    const l = Math.hypot(dx, dy);
    fuentes.current.puntero = l < 30 ? { x: 0, y: 0 } : { x: dx / l, y: dy / l };
    colocar.current();
  };

  // Con un botón ya pulsado, el segundo llega como movimiento y no como pulsación:
  // por eso se lee siempre el estado de todos los botones.
  const raton = (e: React.PointerEvent) => {
    const f = fuentes.current;
    if (e.buttons & 1) apuntar(e);
    else f.puntero = { x: 0, y: 0 };
    if (e.buttons & 2) f.accion.add("raton");
    else f.accion.delete("raton");
    colocar.current();
  };

  return (
    <div className="absolute inset-0">
      {/* biome-ignore lint/a11y/noStaticElementInteractions: superficie de juego; el teclado hace lo mismo */}
      <div
        ref={zona}
        className="absolute inset-0 touch-none select-none"
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (!activo) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          if (e.pointerType === "mouse") {
            raton(e);
          } else if (!dedo.current) {
            const r = e.currentTarget.getBoundingClientRect();
            dedo.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            setPalanca({ x: e.clientX - r.left, y: e.clientY - r.top, dx: 0, dy: 0 });
          }
        }}
        onPointerMove={(e) => {
          if (!activo) return;
          if (e.pointerType === "mouse") {
            raton(e);
            return;
          }
          const d = dedo.current;
          if (d?.id !== e.pointerId) return;
          let dx = e.clientX - d.x;
          let dy = e.clientY - d.y;
          const l = Math.hypot(dx, dy);
          if (l > RADIO) {
            dx *= RADIO / l;
            dy *= RADIO / l;
          }
          fuentes.current.puntero = { x: dx / RADIO, y: -dy / RADIO };
          setPalanca((p) => p && { ...p, dx, dy });
          colocar.current();
        }}
        onPointerUp={(e) => {
          if (e.pointerType === "mouse") {
            raton(e);
          } else if (dedo.current?.id === e.pointerId) {
            dedo.current = null;
            fuentes.current.puntero = { x: 0, y: 0 };
            setPalanca(null);
          }
          colocar.current();
        }}
        onPointerCancel={() => {
          dedo.current = null;
          fuentes.current.puntero = { x: 0, y: 0 };
          setPalanca(null);
          colocar.current();
        }}
      >
        {children}
      </div>
      {palanca && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/35 bg-white/5"
          style={{ left: palanca.x, top: palanca.y }}
        >
          <div
            className="absolute top-1/2 left-1/2 size-12 rounded-full bg-white/60"
            style={{
              transform: `translate(calc(-50% + ${palanca.dx}px), calc(-50% + ${palanca.dy}px))`,
            }}
          />
        </div>
      )}
      {activo && accion && (
        <button
          type="button"
          tabIndex={-1}
          aria-keyshortcuts="Space"
          className="absolute right-5 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex size-24 touch-none select-none flex-col items-center justify-center rounded-full border-2 border-malaquita bg-[#0b2a26]/90 text-center font-semibold text-sm text-texto leading-tight active:bg-[#125447]"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            fuentes.current.accion.add("boton");
            colocar.current();
          }}
          onPointerUp={() => {
            fuentes.current.accion.delete("boton");
            colocar.current();
          }}
          onPointerCancel={() => {
            fuentes.current.accion.delete("boton");
            colocar.current();
          }}
          onContextMenu={(e) => e.preventDefault()}
        >
          {accion}
        </button>
      )}
    </div>
  );
}
