"use client";

import type { EstadoEstomago } from "@biofloppy/sim";
import { pilotoEstomago } from "@biofloppy/sim";
import { useEffect, useMemo, useRef, useState } from "react";
import { EscenaEstomago } from "@/render/EscenaEstomago";
import { Lienzo } from "@/render/Lienzo";
import { Boton, Enlace } from "@/ui/Boton";
import { useMovimientoReducido } from "@/ui/useMovimientoReducido";
import { Hud } from "./Hud";
import { Mandos } from "./Mandos";
import { Partida, useHud } from "./partida";

const ETIQUETA = {
  ureasa: "Ureasa",
  cerrado: "UreI cerrado",
  adherir: "Adherirse",
} as const;

function Tecla({ children }: { children: string }) {
  return (
    <kbd className="dato inline-block rounded border border-linea border-b-2 bg-panel-alto px-2 py-0.5 text-sm">
      {children}
    </kbd>
  );
}

function Controles() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-left">
      <dt className="font-semibold">Nadar</dt>
      <dd className="text-suave">
        <span className="pointer-coarse:hidden">
          <Tecla>WASD</Tecla> o flechas. Con ratón, mantén el botón izquierdo.
        </span>
        <span className="hidden pointer-coarse:inline">
          Arrastra el pulgar hacia donde quieras ir.
        </span>
      </dd>
      <dt className="font-semibold">Ureasa y adhesión</dt>
      <dd className="text-suave">
        <span className="pointer-coarse:hidden">
          Mantén <Tecla>Espacio</Tecla> o el botón derecho del ratón.
        </span>
        <span className="hidden pointer-coarse:inline">Mantén pulsado el botón verde.</span>
      </dd>
    </dl>
  );
}

export interface FinRecorrido {
  segundos: number;
  lisis: number;
  jugada: boolean;
}

export default function Recorrido({ alTerminar }: { alTerminar: (f: FinRecorrido) => void }) {
  const reducido = useMovimientoReducido();
  const [intento, setIntento] = useState(0);
  const [estado, setEstado] = useState<"inicio" | "jugando" | "pausa" | "fin">("inicio");
  const accion = useHud((h) => h.accion);
  const panel = useRef<HTMLDivElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: cada intento crea una partida nueva
  const partida = useMemo(() => new Partida(Math.floor(Math.random() * 1e6) + 1), [intento]);

  useEffect(() => partida.reiniciarHud(), [partida]);

  useEffect(() => {
    partida.pausada = estado !== "jugando";
    partida.alTerminar = () => setEstado("fin");
    if (process.env.NEXT_PUBLIC_PRUEBAS === "1") {
      Object.assign(window, {
        __biofloppy: { partida, sugerencia: () => pilotoEstomago(partida.vista.current.estado) },
      });
    }
  }, [partida, estado]);

  useEffect(() => {
    if (estado !== "jugando") {
      panel.current?.focus();
      return;
    }
    const tecla = (e: KeyboardEvent) => {
      if (e.code === "Escape" || e.code === "KeyP") setEstado("pausa");
    };
    const oculta = () => document.hidden && setEstado("pausa");
    window.addEventListener("keydown", tecla);
    document.addEventListener("visibilitychange", oculta);
    return () => {
      window.removeEventListener("keydown", tecla);
      document.removeEventListener("visibilitychange", oculta);
    };
  }, [estado]);

  const jugar = (demostracion: boolean) => {
    partida.demostracion = demostracion;
    (document.activeElement as HTMLElement | null)?.blur();
    setEstado("jugando");
  };
  const cerrar = (e: EstadoEstomago | null) =>
    alTerminar({
      segundos: e ? Math.round(e.tic / 60) : 0,
      lisis: e?.resumen.lisis ?? 0,
      jugada: !!e && !partida.demostracion,
    });
  const saltar = (
    <Boton tono="texto" onClick={() => cerrar(null)}>
      Ir directo al laboratorio
    </Boton>
  );

  return (
    <section
      aria-label="Recorrido por el estómago"
      className="fixed inset-0 overflow-hidden bg-fondo"
    >
      <Mandos
        entradas={partida.entradas}
        posicion={() => partida.vista.current}
        activo={estado === "jugando" && !partida.demostracion}
        accion={ETIQUETA[accion]}
      >
        <Lienzo
          key={intento}
          camara={{ position: [0, -6, 32], fov: 40, far: 120 }}
          brillo={0.7}
          sinWebgl={
            <div className="grid h-full place-items-center p-6 text-center">
              <div className="max-w-md">
                <h2 className="text-2xl font-bold">
                  Tu navegador no puede mostrar el recorrido 3D
                </h2>
                <p className="mt-3 text-suave">
                  Puedes leer el mismo contenido en el modo estudio y hacer el laboratorio completo.
                </p>
                <Enlace href="/estudio/estomago" className="mt-5">
                  Abrir modo estudio
                </Enlace>
              </div>
            </div>
          }
        >
          <EscenaEstomago vista={partida.vista} avanzar={partida.avanzar} reducido={reducido} />
        </Lienzo>
      </Mandos>
      {estado === "jugando" && <Hud alPausar={() => setEstado("pausa")} />}
      {estado !== "jugando" && (
        <div className="absolute inset-0 grid place-items-center overflow-y-auto bg-fondo/70 p-5">
          <div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-recorrido"
            className="lamina aparecer w-full max-w-xl p-6 outline-none sm:p-8"
          >
            {estado === "inicio" && (
              <>
                <h2 id="titulo-recorrido" className="text-3xl font-bold">
                  Eres <em>Helicobacter pylori</em>
                </h2>
                <p className="mt-3 text-suave">
                  Acabas de caer en un lago de ácido. Baja, cruza el moco y ánclate al epitelio. La
                  ureasa te protege, pero gasta urea.
                </p>
                <div className="mt-6">
                  <Controles />
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Boton onClick={() => jugar(false)}>Empezar</Boton>
                  <Boton tono="borde" onClick={() => jugar(true)}>
                    Ver demostración
                  </Boton>
                  {saltar}
                </div>
              </>
            )}
            {estado === "pausa" && (
              <>
                <h2 id="titulo-recorrido" className="text-3xl font-bold">
                  En pausa
                </h2>
                <div className="mt-5">
                  <Controles />
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Boton onClick={() => jugar(partida.demostracion)}>Continuar</Boton>
                  <Boton
                    tono="borde"
                    onClick={() => {
                      setIntento((n) => n + 1);
                      setEstado("inicio");
                    }}
                  >
                    Reiniciar
                  </Boton>
                  {saltar}
                </div>
              </>
            )}
            {estado === "fin" && (
              <>
                <h2 id="titulo-recorrido" className="text-3xl font-bold">
                  Colonizaste el estómago
                </h2>
                <p className="mt-3 text-suave">
                  Estás anclada al epitelio, bajo el moco y lejos del ácido. Meses después, la
                  paciente consulta por ardor. Ahora te toca estar del otro lado del microscopio.
                </p>
                <Boton className="mt-6" onClick={() => cerrar(partida.vista.current.estado)}>
                  Ir al laboratorio
                </Boton>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
