import type { Route } from "next";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tono = "principal" | "borde" | "texto";

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 text-base font-semibold transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px disabled:opacity-45 disabled:active:translate-y-0";
const TONOS: Record<Tono, string> = {
  principal: "bg-accion text-white hover:bg-accion-alta",
  borde: "border border-linea bg-panel/60 text-texto hover:border-violeta",
  texto:
    "px-3 text-texto underline decoration-linea decoration-2 underline-offset-4 hover:decoration-violeta",
};

export function Boton({
  tono = "principal",
  className = "",
  ...resto
}: ComponentProps<"button"> & { tono?: Tono }) {
  return <button type="button" className={`${BASE} ${TONOS[tono]} ${className}`} {...resto} />;
}

export function Enlace({
  tono = "principal",
  className = "",
  href,
  children,
}: {
  tono?: Tono;
  className?: string;
  href: Route;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${BASE} ${TONOS[tono]} ${className}`}>
      {children}
    </Link>
  );
}
