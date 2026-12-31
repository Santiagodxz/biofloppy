"use client";

import { PISTAS, PREGUNTAS } from "@biofloppy/content";
import { useMemo, useState } from "react";
import { TOTAL_LABORATORIO } from "@/features/laboratorio/Laboratorio";
import { useProgreso } from "@/features/progreso/progreso";
import { Preguntas } from "@/features/repaso/Preguntas";
import { Boton, Enlace } from "@/ui/Boton";
import { Cabecera } from "@/ui/Cabecera";
import type { FinRecorrido } from "./Recorrido";

const PRIMERAS = [
  "moco-paso",
  "ureasa-rapida-color",
  "baba-lewis",
  "gram-negativa-pierde",
  "ibp-falso-negativo",
];

export function Cierre({ recorrido, aciertos }: { recorrido: FinRecorrido; aciertos: number }) {
  const { persistente } = useProgreso();
  const [fase, setFase] = useState<"resumen" | "preguntas" | "fin">("resumen");
  const [bien, setBien] = useState(0);
  const preguntas = useMemo(
    () => PRIMERAS.flatMap((id) => PREGUNTAS.find((p) => p.id === id) ?? []),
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
  return (
    <div data-tema="claro" className="min-h-dvh bg-fondo text-texto">
      <Cabecera />
      <main className="mx-auto max-w-3xl px-5 pt-6 pb-20 sm:px-8">
        {fase === "resumen" && (
          <div className="aparecer">
            <h1 className="text-4xl font-bold sm:text-5xl">Tus armas te delataron</h1>
            <p className="mt-4 max-w-prose text-lg text-suave">
              Lo que te mantuvo con vida en el estómago es lo mismo que permitió encontrarte.
            </p>
            <table className="mt-8 w-full border-collapse text-left">
              <thead>
                <tr className="border-linea border-b-2 text-sm text-suave">
                  <th className="w-1/2 py-2 pr-5 font-semibold">En el recorrido</th>
                  <th className="py-2 font-semibold">En el laboratorio</th>
                </tr>
              </thead>
              <tbody>
                {PISTAS.map((p) => (
                  <tr key={p.recorrido} className="border-linea border-b align-top">
                    <td className="py-3.5 pr-5">{p.recorrido}</td>
                    <td className="py-3.5">{p.laboratorio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
              {datos.map((d) => (
                <div key={d.nombre}>
                  <dt className="text-sm text-suave">{d.nombre}</dt>
                  <dd className="dato text-2xl">{d.valor}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-12 text-2xl font-bold">Que no se te olvide</h2>
            <p className="mt-2 max-w-prose text-suave">
              Cinco preguntas. Lo que falles volverá antes, y lo que domines, más tarde.
            </p>
            <Boton className="mt-5" onClick={() => setFase("preguntas")}>
              Responder ahora
            </Boton>
          </div>
        )}
        {fase === "preguntas" && (
          <Preguntas
            preguntas={preguntas}
            alTerminar={(n) => {
              setBien(n);
              setFase("fin");
            }}
          />
        )}
        {fase === "fin" && (
          <div className="aparecer">
            <h1 className="text-4xl font-bold">
              {bien} de {preguntas.length}
            </h1>
            <p className="mt-4 max-w-prose text-lg text-suave">
              {bien === preguntas.length
                ? "Lo tienes. El repaso de los próximos días decidirá si se queda."
                : "Las que fallaste ya están en tu repaso."}
            </p>
            {!persistente && (
              <p className="mt-4 max-w-prose text-safranina">
                Tu navegador no permite guardar datos. Este progreso se perderá al cerrar la
                pestaña.
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <Enlace href="/progreso">Ver mi progreso</Enlace>
              <Enlace href="/repaso" tono="borde">
                Seguir repasando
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
