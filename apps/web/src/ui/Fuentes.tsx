import { FUENTES } from "@biofloppy/content";

/** Citas al pie de una explicación. */
export function Fuentes({ ids }: { ids: readonly string[] }) {
  const fuentes = FUENTES.filter((f) => ids.includes(f.id));
  return (
    <ul className="mt-3 flex flex-col gap-1 text-sm text-suave">
      {fuentes.map((f) => (
        <li key={f.id}>
          <a
            href={f.url}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-linea underline-offset-4 hover:decoration-metileno"
          >
            {f.autores.split(",")[0]} y cols., {f.publicacion}, {f.anio}
          </a>
        </li>
      ))}
    </ul>
  );
}
