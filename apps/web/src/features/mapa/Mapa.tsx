"use client";

import { PREVIAS_ESTOMAGO, REGIONES } from "@biofloppy/content";
import { ArrowRight, CircleCheck, Lock } from "lucide-react";
import type { Route } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { estaHecha, leccion } from "@/features/curso/curso";
import { nivelPendiente } from "@/features/niveles/niveles";
import { Ruta } from "@/features/niveles/Ruta";
import { useProgreso } from "@/features/progreso/progreso";
import { Boton, Enlace } from "@/ui/Boton";
import { Cabecera } from "@/ui/Cabecera";
import { Texto } from "@/ui/Texto";
import { useMovimientoReducido } from "@/ui/useMovimientoReducido";

const Lienzo3D = dynamic(() => import("./Lienzo3D"), {
  ssr: false,
  loading: () => (
    <p role="status" className="grid h-full place-items-center text-suave">
      Cargando el cuerpo…
    </p>
  ),
});

export function Mapa() {
  const router = useRouter();
  const reducido = useMovimientoReducido();
  const { progreso } = useProgreso();
  const [region, setRegion] = useState("estomago");
  const [zoom, setZoom] = useState(false);
  const aumento = useRef<HTMLParagraphElement>(null);
  const velo = useRef<HTMLDivElement>(null);
  const llegada = useRef(false);
  const ahora = nivelPendiente(progreso);
  const previas = PREVIAS_ESTOMAGO.filter((id) => !estaHecha(progreso, id));
  const actual = REGIONES.find((r) => r.id === region) ?? REGIONES[0];

  useEffect(() => router.prefetch("/mision/estomago"), [router]);
  // Si el 3D no puede animar el viaje, se entra igual.
  useEffect(() => {
    if (!zoom) return;
    const t = setTimeout(() => {
      if (!llegada.current) router.push("/mision/estomago");
    }, 6000);
    return () => clearTimeout(t);
  }, [zoom, router]);

  const alZoom = (p: number) => {
    if (aumento.current) {
      // De tamaño real a la escala de una bacteria.
      const n = Math.round(10 ** (p * 4));
      aumento.current.textContent = `${n.toLocaleString("es-CO")}×`;
    }
    if (velo.current) velo.current.style.opacity = String(Math.max(0, (p - 0.72) / 0.28));
    if (p >= 1 && !llegada.current) {
      llegada.current = true;
      router.push("/mision/estomago");
    }
  };

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <Cabecera actual="/mapa" />
      <main className="mx-auto grid w-full max-w-7xl flex-1 lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <h1 className="sr-only">Mapa del cuerpo</h1>
        <div
          data-tema="oscuro"
          className={
            zoom
              ? "fixed inset-0 z-20 bg-fondo"
              : "relative h-[52dvh] min-h-80 overflow-hidden bg-fondo max-lg:mb-5 lg:mr-6 lg:mb-6 lg:ml-8 lg:h-auto lg:min-h-0 lg:rounded-2xl"
          }
        >
          <Lienzo3D
            region={region}
            alElegir={setRegion}
            zoom={zoom}
            alZoom={alZoom}
            reducido={reducido}
          />
          {zoom && (
            <>
              <div
                ref={velo}
                className="pointer-events-none absolute inset-0 bg-[#2a1204] opacity-0"
              />
              <p
                ref={aumento}
                role="status"
                className="dato pointer-events-none absolute inset-x-0 bottom-[14%] text-center text-5xl sm:text-7xl"
              >
                1×
              </p>
            </>
          )}
        </div>
        <section
          aria-label="Regiones"
          inert={zoom}
          className="flex flex-col gap-5 px-5 pt-2 pb-8 lg:min-h-0 lg:overflow-y-auto lg:pr-8"
        >
          {actual && (
            <div
              key={actual.id}
              aria-live="polite"
              className="lamina border-l-8 border-l-lugol p-5"
            >
              <h2 className="text-3xl font-bold">{actual.nombre}</h2>
              <p className="mt-1 text-lg">
                <Texto>{actual.microbios.join(", ")}</Texto>
              </p>
              <p className="mt-3 text-suave">{actual.mecanica}</p>
              <p className="mt-3 text-sm text-suave">{actual.materias.join(", ")}</p>
              {actual.disponible ? (
                <>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Boton onClick={() => setZoom(true)}>
                      {ahora ? `Ir al nivel ${ahora.numero}` : "Entrar"}{" "}
                      <ArrowRight className="size-5" aria-hidden="true" />
                    </Boton>
                    <Enlace href="/estudio/estomago" tono="texto">
                      Modo estudio
                    </Enlace>
                  </div>
                  {progreso && ahora?.numero === 1 && previas.length > 0 && (
                    <details className="mt-5 rounded-lg border border-linea open:pb-2">
                      <summary className="flex min-h-12 cursor-pointer items-center px-4 font-semibold">
                        ¿Primera vez? {previas.length} lecciones que ayudan
                      </summary>
                      <ul className="px-4">
                        {previas.map((id) => (
                          <li key={id}>
                            <Link
                              href={`/curso/${id}` as Route}
                              className="flex min-h-11 items-center underline decoration-linea underline-offset-4 hover:decoration-violeta"
                            >
                              {leccion(id).titulo}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <h3 className="mt-6 mb-3 text-lg font-bold">Niveles</h3>
                  <div className="-mb-3">
                    <Ruta progreso={progreso} />
                  </div>
                </>
              ) : (
                <p className="mt-5 flex items-center gap-2 font-semibold text-suave">
                  <Lock className="size-4" aria-hidden="true" /> En preparación
                </p>
              )}
            </div>
          )}
          <p className="max-w-prose text-sm text-suave">
            Para avanzar, supera los niveles en orden: cada uno abre el siguiente. Las demás
            regiones están en preparación.
          </p>
          <ul className="flex flex-col">
            {REGIONES.map((r) => (
              <li key={r.id} className="border-linea border-b last:border-0">
                <button
                  type="button"
                  aria-pressed={r.id === region}
                  onClick={() => setRegion(r.id)}
                  className="flex min-h-12 w-full items-center justify-between gap-3 px-2 py-2 text-left transition-colors hover:bg-panel aria-pressed:bg-panel-alto"
                >
                  <span className={r.disponible ? "font-semibold" : "text-suave"}>{r.nombre}</span>
                  {r.disponible && progreso && !ahora ? (
                    <CircleCheck className="size-5 text-malaquita" aria-label="Completa" />
                  ) : r.disponible ? (
                    <span className="text-sm text-lugol">Disponible</span>
                  ) : (
                    <Lock className="size-4 text-suave" aria-label="En preparación" />
                  )}
                </button>
              </li>
            ))}
          </ul>
          {progreso && !progreso.tutorial && (
            <Enlace href="/tutorial" tono="borde">
              Hacer el tutorial en la placa
            </Enlace>
          )}
        </section>
      </main>
    </div>
  );
}
