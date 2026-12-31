import type { ReactNode } from "react";
import { Boton } from "@/ui/Boton";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";

/** La consigna de una actividad. */
export function Consigna({ children }: { children: string }) {
  return (
    <p className="max-w-prose text-lg">
      <Texto>{children}</Texto>
    </p>
  );
}

export interface Respuesta {
  tono: "bien" | "mal" | "nota";
  titulo: string;
  texto: string;
}

/** Lo que pasó con la última acción. El hueco existe siempre para que nada salte. */
export function Aviso({ respuesta }: { respuesta: Respuesta | null }) {
  return (
    <div aria-live="polite" className="min-h-20 max-w-prose">
      {respuesta && (
        <p key={respuesta.titulo + respuesta.texto} className="aparecer">
          <strong
            className={
              respuesta.tono === "bien"
                ? "text-malaquita"
                : respuesta.tono === "mal"
                  ? "text-safranina"
                  : "text-violeta"
            }
          >
            {respuesta.titulo}{" "}
          </strong>
          <Texto>{respuesta.texto}</Texto>
        </p>
      )}
    </div>
  );
}

/** Final de una actividad: qué significa lo que se hizo, de dónde sale y seguir. */
export function CierreActividad({
  actividad,
  alSeguir,
  children,
}: {
  actividad: { solucion: string; explicacion: string; fuentes: readonly string[] };
  alSeguir: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="aparecer max-w-prose">
      {children}
      <p className="font-semibold text-lg text-malaquita">
        <Texto>{actividad.solucion}</Texto>
      </p>
      <p className="mt-2">
        <Texto>{actividad.explicacion}</Texto>
      </p>
      <Fuentes ids={actividad.fuentes} />
      <Boton className="mt-6" onClick={alSeguir}>
        Continuar
      </Boton>
    </div>
  );
}
