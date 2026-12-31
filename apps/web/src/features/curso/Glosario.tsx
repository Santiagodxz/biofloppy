"use client";

import { GLOSARIO, LECCIONES } from "@biofloppy/content";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Texto } from "@/ui/Texto";

const plano = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
const TITULO = new Map(LECCIONES.map((l) => [l.id, l.titulo]));

/** Todas las palabras nuevas del curso, con la lección que las explica. */
export function Glosario() {
  const [busca, setBusca] = useState("");
  const q = plano(busca.trim());
  const lista = q
    ? GLOSARIO.filter((g) => plano(g.termino).includes(q) || plano(g.definicion).includes(q))
    : GLOSARIO;
  return (
    <>
      <div className="relative mt-7 max-w-md">
        <label htmlFor="busca" className="mb-2 block font-semibold">
          Buscar una palabra
        </label>
        <Search
          className="pointer-events-none absolute bottom-3.5 left-4 size-5 text-suave"
          aria-hidden="true"
        />
        <input
          id="busca"
          type="search"
          value={busca}
          autoComplete="off"
          onChange={(e) => setBusca(e.target.value)}
          className="min-h-12 w-full rounded-lg border-2 border-linea bg-panel pr-4 pl-12 text-base"
        />
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-suave">
        {lista.length === 0
          ? "Ninguna palabra coincide. Prueba con menos letras."
          : `${lista.length} ${lista.length === 1 ? "término" : "términos"}`}
      </p>
      <dl className="mt-4">
        {lista.map((g) => (
          <div
            key={g.termino}
            className="border-linea border-b py-4 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6"
          >
            <dt className="font-semibold text-lg">
              <Texto>{g.termino}</Texto>
            </dt>
            <dd>
              <Texto>{g.definicion}</Texto>
              <Link
                href={`/curso/${g.leccion}`}
                className="mt-1 flex min-h-11 w-fit items-center text-sm text-suave underline decoration-linea underline-offset-4 hover:text-texto hover:decoration-violeta sm:min-h-8"
              >
                Lección: {TITULO.get(g.leccion)}
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
