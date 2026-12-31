"use client";

import { PISTAS, TARJETAS } from "@biofloppy/content";
import type { Actividad } from "@biofloppy/learning";
import { useMemo, useState } from "react";
import { TOTAL_LABORATORIO } from "@/features/laboratorio/Laboratorio";
import { estaConseguida } from "@/features/niveles/niveles";
import { useProgreso } from "@/features/progreso/progreso";
import { Emparejar } from "@/features/tarjetas/Emparejar";
import { Sesion } from "@/features/tarjetas/Sesion";
import { Boton, Enlace } from "@/ui/Boton";
import { Cabecera } from "@/ui/Cabecera";
import type { FinRecorrido } from "./Recorrido";

/** Las ideas que unen el recorrido con el laboratorio. */
const PRIMERAS = [
  "ureasa-rapida-color",
  "moco-paso",
  "gram-negativa-pierde",
  "baba-lewis",
  "ibp-falso-negativo",
];

export function Cierre({ recorrido, aciertos }: { recorrido: FinRecorrido; aciertos: number }) {
  const { progreso, persistente } = useProgreso();
  const [fase, setFase] = useState<"unir" | "resumen" | "tarjetas" | "fin">("unir");
  const [resultado, setResultado] = useState({ bien: 0, total: 0 });
  // Se fija al empezar: guardar respuestas no debe cambiar la serie.
  const [serie, setSerie] = useState<readonly Actividad[]>([]);
  const parejas = useMemo(
    () => PISTAS.map((p) => ({ id: p.recorrido, a: p.recorrido, b: p.laboratorio })),
    [],
  );
  const datos = [
    ...(recorrido.jugada
      ? [
          { nombre: "Recorrido", valor: `${recorrido.segundos} s` },
          { nombre: "Lisis", valor: String(recorrido.lisis) },
        ]
      : []),
    { nombre: "Laboratorio, al primer intento", valor: `${aciertos} de ${TOTAL_LABORATORIO}` },
  ];
  const mias = PRIMERAS.filter((id) =>
    TARJETAS.some((t) => t.id === id && estaConseguida(progreso, t)),
  );
  return (
    <div className="min-h-dvh">
      <Cabecera />
      <main className="mx-auto max-w-3xl px-5 pt-6 pb-20 sm:px-8">
        {fase === "unir" && (
          <div className="aparecer">
            <h1 className="text-4xl font-bold sm:text-5xl">Tus armas te delataron</h1>
            <p className="mt-4 mb-7 max-w-prose text-lg text-suave">
              Lo que te mantuvo con vida es lo mismo que permitió encontrarte. Une cada cosa que
              hiciste con la pista que dejó.
            </p>
            <Emparejar
              parejas={parejas}
              encabezados={["En el recorrido", "En el laboratorio"]}
              alTerminar={() => setFase("resumen")}
            />
          </div>
        )}
        {fase === "resumen" && (
          <div className="aparecer">
            <h1 className="text-4xl font-bold sm:text-5xl">Caso cerrado</h1>
            <dl className="mt-7 flex flex-wrap gap-x-12 gap-y-4">
              {datos.map((d) => (
                <div key={d.nombre}>
                  <dt className="text-sm text-suave">{d.nombre}</dt>
                  <dd className="dato text-2xl">{d.valor}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-12 text-2xl font-bold">Que no se te olvide</h2>
            <p className="mt-2 max-w-prose text-suave">
              Un repaso corto con {mias.length} de tus tarjetas. Las que no recuerdes volverán
              pronto; las que domines, más tarde.
            </p>
            <Boton
              className="mt-5"
              onClick={() => {
                setSerie(mias.map((id) => ({ tipo: "voltear", id })));
                setFase("tarjetas");
              }}
            >
              Repasar ahora
            </Boton>
          </div>
        )}
        {fase === "tarjetas" && (
          <Sesion
            actividades={serie}
            alTerminar={(r) => {
              setResultado(r);
              setFase("fin");
            }}
          />
        )}
        {fase === "fin" && (
          <div className="aparecer">
            <h1 className="text-4xl font-bold">
              Recordaste {resultado.bien} de {resultado.total}
            </h1>
            <p className="mt-4 max-w-prose text-lg text-suave">
              {resultado.bien === resultado.total
                ? "Lo tienes. El repaso de los próximos días decidirá si se queda."
                : "Las que no recordaste ya están en tu repaso."}
            </p>
            {!persistente && (
              <p className="mt-4 max-w-prose text-safranina">
                Tu navegador no permite guardar datos. Este progreso se perderá al cerrar la
                pestaña.
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <Enlace href="/tarjetas">Ver mis tarjetas</Enlace>
              <Enlace href="/progreso" tono="borde">
                Ver mi progreso
              </Enlace>
              <Enlace href="/mapa" tono="texto">
                Volver al mapa
              </Enlace>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
