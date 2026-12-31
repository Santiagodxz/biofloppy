import { FUENTES } from "@biofloppy/content";

/** Una institución o una sola persona va entera; un grupo, con "y cols.". */
const quien = (autores: string) =>
  autores.includes(",") ? `${autores.split(",")[0]} y cols.` : autores;

/** Citas al pie de una explicación. */
export function Fuentes({ ids }: { ids: readonly string[] }) {
  const fuentes = FUENTES.filter((f) => ids.includes(f.id)).map((f) => ({
    ...f,
    cita: `${quien(f.autores)}, ${f.publicacion}, ${f.anio}`,
  }));
  // Dos capítulos de la misma obra se distinguen por su título.
  const repetida = (cita: string) => fuentes.filter((f) => f.cita === cita).length > 1;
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
            {f.cita}
            {repetida(f.cita) && `: ${f.titulo}`}
          </a>
        </li>
      ))}
    </ul>
  );
}
