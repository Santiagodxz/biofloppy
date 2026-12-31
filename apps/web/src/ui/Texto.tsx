import { Fragment } from "react";

/** Convierte *asteriscos* en cursiva. Es el único formato del contenido. */
export function Texto({ children }: { children: string }) {
  return children.split("*").map((parte, i) =>
    // El orden de las partes no cambia: el índice es una clave estable.
    // biome-ignore lint/suspicious/noArrayIndexKey: lista fija
    i % 2 ? <em key={i}>{parte}</em> : <Fragment key={i}>{parte}</Fragment>,
  );
}
