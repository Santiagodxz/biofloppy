import { FUENTES, RECURSOS } from "@biofloppy/content";
import type { Metadata } from "next";
import { Cabecera } from "@/ui/Cabecera";

export const metadata: Metadata = { title: "Fuentes y créditos" };

const LICENCIA: Record<string, string> = {
  "CC-BY-4.0": "CC BY 4.0",
  "CC-BY-2.5": "CC BY 2.5",
  "CC0-1.0": "CC0",
  "dominio-publico": "dominio público",
  propia: "obra propia",
};
const enlace = "underline decoration-linea underline-offset-4 hover:decoration-metileno";

export default function Pagina() {
  const fuentes = [...FUENTES].sort((a, b) => a.autores.localeCompare(b.autores, "es"));
  return (
    <div className="min-h-dvh">
      <Cabecera />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-20 sm:px-8">
        <h1 className="text-4xl font-bold sm:text-5xl">Fuentes y créditos</h1>
        <h2 className="mt-10 text-2xl font-bold">Recursos incorporados</h2>
        <ul className="mt-4">
          {RECURSOS.map((r) => (
            <li key={r.id} className="border-linea border-b py-4">
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className={`font-semibold ${enlace}`}
              >
                {r.titulo}
              </a>
              <p>
                {r.autor}, {LICENCIA[r.licencia]}
              </p>
              <p className="text-suave">{r.cambios}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-12 text-2xl font-bold">Fuentes científicas</h2>
        <p className="mt-2 max-w-prose text-suave">
          El texto de BioFloppy es propio. Estas publicaciones respaldan los datos. De las marcadas
          con «resumen» solo se consultó el resumen publicado.
        </p>
        <ul className="mt-4">
          {fuentes.map((f) => (
            <li key={f.id} className="border-linea border-b py-4">
              <a
                href={f.url}
                target="_blank"
                rel="noreferrer"
                className={`font-semibold ${enlace}`}
                lang="en"
              >
                {f.titulo}
              </a>
              <p className="text-suave">
                {f.autores} {f.publicacion}, {f.anio}
                {f.lectura === "completa"
                  ? ""
                  : ` (${f.lectura === "resumen" ? "resumen" : "solo las secciones usadas"})`}
              </p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
