"use client";

import { TARJETAS } from "@biofloppy/content";
import { estaConseguida } from "@/features/niveles/niveles";
import { useProgreso } from "@/features/progreso/progreso";
import { Boton, Enlace } from "@/ui/Boton";

/** En el modo estudio las tarjetas no se ganan jugando: se añaden al leer. */
export function Anadir() {
  const { listo, progreso, registrar } = useProgreso();
  // Las del curso se ganan en sus lecciones.
  const faltan = TARJETAS.filter((t) => t.nivel && !estaConseguida(progreso, t));
  if (listo && !faltan.length) return <Enlace href="/repaso">Repasar con tarjetas</Enlace>;
  return (
    <Boton
      disabled={!listo}
      onClick={() => void registrar([{ tipo: "tarjetas", ids: faltan.map((t) => t.id) }])}
    >
      Añadir las tarjetas a mi colección
    </Boton>
  );
}
