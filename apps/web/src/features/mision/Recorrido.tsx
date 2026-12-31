"use client";

import { tarjetasDe } from "@biofloppy/content";
import { pilotoEstomago, type Tramo } from "@biofloppy/sim";
import { CircleCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { enFrase, NIVELES_MISION } from "@/features/niveles/niveles";
import { ComoSePasa } from "@/features/niveles/Ruta";
import { useEstadoProgreso } from "@/features/progreso/progreso";
import { Botin } from "@/features/tarjetas/Botin";
import { EscenaEstomago } from "@/render/EscenaEstomago";
import { Lienzo } from "@/render/Lienzo";
import { Boton, Enlace } from "@/ui/Boton";
import { Texto } from "@/ui/Texto";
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

/** Qué significa haber llegado hasta ahí. */
const LOGRO: Record<Tramo, string> = {
  0: "Saliste del ácido. Desde aquí el peligro cambia: ya no es la acidez sola, es quedarte atascada.",
  1: "Cruzaste el gel. Junto a las células el pH es casi neutro, así que puedes apagar la ureasa.",
  2: "Estás anclada al epitelio, bajo el moco y lejos del ácido. Meses después, la paciente consulta por ardor. Ahora te toca estar del otro lado del microscopio.",
};

const nuevaPartida = (tramo: Tramo) => new Partida(Math.floor(Math.random() * 1e6) + 1, tramo);

export interface FinRecorrido {
  segundos: number;
  lisis: number;
  jugada: boolean;
}

export default function Recorrido({
  inicio,
  alTerminar,
  alSalir,
}: {
  /** Nivel en el que se empieza, de 0 a 2. */
  inicio: Tramo;
  alTerminar: (f: FinRecorrido) => void;
  alSalir: () => void;
}) {
  const reducido = useMovimientoReducido();
  const registrar = useEstadoProgreso((s) => s.registrar);
  const [intento, setIntento] = useState(0);
  const [tramo, setTramo] = useState<Tramo>(inicio);
  const [estado, setEstado] = useState<"nivel" | "jugando" | "pausa" | "superado">("nivel");
  const accion = useHud((h) => h.accion);
  const panel = useRef<HTMLDivElement>(null);
  // Cada intento es una partida nueva, desde el nivel en el que se estaba.
  const [partida, setPartida] = useState(() => nuevaPartida(inicio));
  const nivel = NIVELES_MISION[tramo];
  const tarjetas = useMemo(() => (nivel ? tarjetasDe(nivel.id) : []), [nivel]);

  useEffect(() => partida.reiniciarHud(), [partida]);

  useEffect(() => {
    partida.pausada = estado !== "jugando";
    partida.alSuperar = (t) => {
      setEstado("superado");
      const superado = NIVELES_MISION[t];
      if (superado)
        void registrar([{ tipo: "nivel", nivelId: superado.id, jugada: !partida.demostracion }]);
    };
    if (process.env.NEXT_PUBLIC_PRUEBAS === "1") {
      Object.assign(window, {
        __biofloppy: {
          partida,
          sugerencia: () => pilotoEstomago(partida.vista.current.estado),
        },
      });
    }
  }, [partida, estado, registrar]);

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
  const seguir = () => {
    if (tramo < 2) {
      setTramo((tramo + 1) as Tramo);
      setEstado("nivel");
      return;
    }
    const e = partida.vista.current.estado;
    alTerminar({
      segundos: Math.round(e.tic / 60),
      lisis: e.resumen.lisis,
      jugada: !partida.demostracion,
    });
  };
  const siguiente = NIVELES_MISION[tramo + 1];
  if (!nivel) return null;

  return (
    <section
      aria-label="Recorrido por el estómago"
      data-tema="oscuro"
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
        <div className="absolute inset-0 grid grid-cols-[minmax(0,1fr)] place-items-center overflow-y-auto bg-fondo/70 p-5">
          <div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-recorrido"
            className={`lamina aparecer w-full p-6 outline-none sm:p-8 ${estado === "superado" ? "max-w-3xl" : "max-w-xl"}`}
            key={`${estado}-${tramo}`}
          >
            {estado === "nivel" && (
              <>
                <p className="text-lugol">
                  Nivel {nivel.numero} de {NIVELES_MISION.length}
                </p>
                <h2 id="titulo-recorrido" className="mt-1 text-3xl font-bold sm:text-4xl">
                  {nivel.nombre}
                </h2>
                <p className="mt-2 text-lg">
                  {nivel.meta}
                  {tramo === inicio && (
                    <span className="text-suave">
                      . Eres <em>Helicobacter pylori</em>.
                    </span>
                  )}
                </p>
                <div className="mt-5">
                  <ComoSePasa nivel={nivel} />
                </div>
                {tramo === inicio && (
                  <div className="mt-5 border-linea border-t pt-5">
                    <Controles />
                  </div>
                )}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Boton onClick={() => jugar(false)}>Empezar</Boton>
                  <Boton tono="borde" onClick={() => jugar(true)}>
                    Ver demostración
                  </Boton>
                  <Boton tono="texto" onClick={alSalir}>
                    Salir
                  </Boton>
                </div>
              </>
            )}
            {estado === "pausa" && (
              <>
                <h2 id="titulo-recorrido" className="text-3xl font-bold">
                  En pausa
                </h2>
                <p className="mt-2 text-suave">
                  Nivel {nivel.numero}: {enFrase(nivel.nombre)}. {nivel.meta}.
                </p>
                <div className="mt-5">
                  <ComoSePasa nivel={nivel} />
                </div>
                <div className="mt-5 border-linea border-t pt-5">
                  <Controles />
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Boton onClick={() => jugar(partida.demostracion)}>Continuar</Boton>
                  <Boton
                    tono="borde"
                    onClick={() => {
                      setPartida(nuevaPartida(tramo));
                      setIntento((n) => n + 1);
                      setEstado("nivel");
                    }}
                  >
                    Reiniciar el nivel
                  </Boton>
                  <Boton tono="texto" onClick={alSalir}>
                    Salir
                  </Boton>
                </div>
              </>
            )}
            {estado === "superado" && (
              <>
                <p className="flex items-center gap-2 text-malaquita">
                  <CircleCheck className="size-5" aria-hidden="true" /> Nivel {nivel.numero}{" "}
                  superado
                </p>
                <h2 id="titulo-recorrido" className="mt-1 text-3xl font-bold">
                  Conseguiste {tarjetas.length} tarjetas
                </h2>
                <p className="mt-3 text-suave">
                  <Texto>{LOGRO[tramo]}</Texto>
                </p>
                <div className="mt-5">
                  <Botin tarjetas={tarjetas} />
                </div>
                <Boton className="mt-4" onClick={seguir}>
                  {siguiente ? `Seguir: ${enFrase(siguiente.nombre)}` : "Ir al laboratorio"}
                </Boton>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
